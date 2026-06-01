import { useApp } from "./contexts/AppContext";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import LoginScreen from "./components/LoginScreen";
import BottomNav from "./components/BottomNav";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Riwayat from "./pages/Riwayat";
import Tambah from "./pages/Tambah";
import Budget from "./pages/Budget";
import Akun from "./pages/Akun";
import Sources from "./pages/Sources";
import Sheets from "./pages/Sheets";

function App() {
  const { accessToken, userInfo, initSpreadsheet, fetchAll, spreadsheetId } =
    useApp();

  useEffect(() => {
    if (accessToken && userInfo) {
      console.log("calling initSpreadsheet...");
      initSpreadsheet(accessToken, userInfo.email).then((result) => {
        console.log(
          "initSpreadsheet done, calling fetchAll with:",
          result?.spreadsheetId,
        );
        fetchAll(accessToken, result?.spreadsheetId);
      });
    }
  }, [accessToken, userInfo]);

  console.log("render - spreadsheetId:", spreadsheetId);

  if (!accessToken) return <LoginScreen />;

  if (accessToken && !spreadsheetId)
    return (
      <div className="min-h-screen bg-[#EBF9F5] flex items-centerj ustify-center">
        <p className="text-[#0F5845] font-semibold">Menyiapkan data...</p>
      </div>
    );

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-linear-to-b from-white to-[#EBF9F5] max-w-md mx-auto pb-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/riwayat" element={<Riwayat />} />
          <Route path="/tambah" element={<Tambah />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/akun" element={<Akun />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/sheets" element={<Sheets />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
