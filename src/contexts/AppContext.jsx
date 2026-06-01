import { createContext, useCallback, useContext, useState } from "react";
import {
  getTransactions,
  getCategories,
  getBudgets,
  getSources,
} from "../services/googleSheets";
import { createSpreadsheet } from "../services/driveService";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [sources, setSources] = useState([]);
  const [categories, setCategories] = useState([]);
  const [accessToken, setAccessToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [spreadsheetId, setSpreadsheetId] = useState(null);
  const [sheetIds, setSheetIds] = useState(null);
  const [activeSheetName, setActiveSheetName] = useState(null);
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(false);

  const getStorageKey = (email) => `duit_manager_${email}`;

  const initSpreadsheet = useCallback(async (token, email) => {
    const storageKey = getStorageKey(email);
    const saved = localStorage.getItem(storageKey);

    if (saved) {
      const parsed = JSON.parse(saved);

      // support format lama
      if (parsed.spreadsheetId) {
        const migrated = {
          activeSheetIndex: 0,
          sheets: [
            {
              id: parsed.spreadsheetId,
              name: "Keuangan Pribadi",
              sheetIds: parsed.sheetIds,
            },
          ],
        };
        localStorage.setItem(storageKey, JSON.stringify(migrated));
        const active = migrated.sheets[0];
        setSheets(migrated.sheets);
        setSpreadsheetId(active.id);
        setSheetIds(active.sheetIds);
        setActiveSheetName(active.name);
        return { spreadsheetId: active.id, sheetIds: active.sheetIds };
      }

      const active = parsed.sheets[parsed.activeSheetIndex];
      setSheets(parsed.sheets);
      setSpreadsheetId(active.id);
      setSheetIds(active.sheetIds);
      setActiveSheetName(active.name);
      return { spreadsheetId: active.id, sheetIds: active.sheetIds };
    }

    // buat baru
    const result = await createSpreadsheet(token);
    const newSheet = {
      id: result.spreadsheetId,
      name: "Keuangan Pribadi",
      sheetIds: result.sheetIds,
    };
    const data = { activeSheetIndex: 0, sheets: [newSheet] };
    localStorage.setItem(storageKey, JSON.stringify(data));
    setSheets([newSheet]);
    setSpreadsheetId(result.spreadsheetId);
    setSheetIds(result.sheetIds);
    setActiveSheetName(newSheet.name);
    return { spreadsheetId: result.spreadsheetId, sheetIds: result.sheetIds };
  }, []);

  const switchSheet = useCallback((email, index) => {
    const storageKey = getStorageKey(email);
    const saved = JSON.parse(localStorage.getItem(storageKey));
    saved.activeSheetIndex = index;
    localStorage.setItem(storageKey, JSON.stringify(saved));
    const active = saved.sheets[index];
    setSpreadsheetId(active.id);
    setSheetIds(active.sheetIds);
    setActiveSheetName(active.name);
    setSheets(saved.sheets);
    return { spreadsheetId: active.id, sheetIds: active.sheetIds };
  }, []);

  const addSheet = useCallback(async (token, email, name) => {
    const storageKey = getStorageKey(email);
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const result = await createSpreadsheet(token);
    const newSheet = {
      id: result.spreadsheetId,
      name,
      sheetIds: result.sheetIds,
    };
    saved.sheets.push(newSheet);
    saved.activeSheetIndex = saved.sheets.length - 1;
    localStorage.setItem(storageKey, JSON.stringify(saved));
    setSheets(saved.sheets);
    setSpreadsheetId(result.spreadsheetId);
    setSheetIds(result.sheetIds);
    setActiveSheetName(name);
    return { spreadsheetId: result.spreadsheetId, sheetIds: result.sheetIds };
  }, []);

  const deleteSheet = useCallback((email, index) => {
    const storageKey = getStorageKey(email);
    const saved = JSON.parse(localStorage.getItem(storageKey));
    saved.sheets.splice(index, 1);
    if (saved.sheets.length === 0) {
      localStorage.removeItem(storageKey);
      setSheets([]);
      setSpreadsheetId(null);
      setSheetIds(null);
      setActiveSheetName(null);
      return null;
    }
    saved.activeSheetIndex = 0;
    localStorage.setItem(storageKey, JSON.stringify(saved));
    const active = saved.sheets[0];
    setSheets(saved.sheets);
    setSpreadsheetId(active.id);
    setSheetIds(active.sheetIds);
    setActiveSheetName(active.name);
    return { spreadsheetId: active.id, sheetIds: active.sheetIds };
  }, []);

  const fetchAll = useCallback(async (token, sid) => {
    if (!token || !sid) return;
    setLoading(true);
    const [txData, catData, budgetData, sourceData] = await Promise.all([
      getTransactions(sid, token),
      getCategories(sid, token),
      getBudgets(sid, token),
      getSources(sid, token),
    ]);
    setTransactions(txData);
    setCategories(catData.map((row, i) => ({ ...row, _rowIndex: i })));
    setBudgets(budgetData.map((row, i) => ({ ...row, _rowIndex: i })));
    setSources(sourceData.map((row, i) => ({ ...row, _rowIndex: i })));
    setLoading(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        categories,
        setCategories,
        budgets,
        setBudgets,
        sources,
        setSources,
        accessToken,
        setAccessToken,
        userInfo,
        setUserInfo,
        spreadsheetId,
        sheetIds,
        activeSheetName,
        sheets,
        loading,
        setLoading,
        initSpreadsheet,
        fetchAll,
        switchSheet,
        addSheet,
        deleteSheet,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
