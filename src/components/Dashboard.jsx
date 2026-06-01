import { useEffect, useCallback, useState } from "react";
import { useApp } from "../contexts/AppContext";
import { getTransactions, getCategories } from "../services/googleSheets";
import { filterTransactions } from "../utils/filterTransactions";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import FilterBar from "./FilterBar";
import SummaryCard from "./SummaryCard";

export default function Dashboard() {
  const { transactions, setTransactions, setCategories, setLoading } = useApp();
  const [filters, setFilters] = useState({
    search: "",
    source: "Semua",
    tglFrom: "",
    tglTo: "",
    jumlahMin: "",
    jumlahMax: "",
    kategori: "",
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [txData, catData] = await Promise.all([
      getTransactions(),
      getCategories(),
    ]);
    setTransactions(txData);
    setCategories(catData);
    setLoading(false);
  }, [setLoading, setTransactions, setCategories]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filtered = filterTransactions(transactions, filters);

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-bold md-4">Duit Manager</h1>
      <SummaryCard transactions={transactions} />
      <TransactionForm onSuccess={fetchData} />
      <FilterBar onFilter={setFilters} />
      <TransactionList transactions={filtered} onRefresh={fetchData} />
    </div>
  );
}
