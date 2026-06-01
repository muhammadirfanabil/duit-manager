import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { filterTransactions } from "../utils/filterTransactions";
import { formatCurrency, formatDate } from "../utils/formatters";
import { deleteTransaction } from "../services/googleSheets";
import EditTransactionModal from "../components/EditTransactionModal";
import FilterBar from "../components/FilterBar";
import { Trash2, Pencil } from "lucide-react";

export default function Riwayat() {
  const { transactions, accessToken, fetchAll, spreadsheetId, sheetIds } =
    useApp();
  const [filters, setFilters] = useState({
    search: "",
    source: "Semua",
    tglFrom: "",
    tglTo: "",
    jumlahMin: "",
    jumlahMax: "",
    kategori: "",
  });
  const [editTarget, setEditTarget] = useState(null);

  const filtered = filterTransactions(transactions, filters);

  const handleDelete = async (rowIndex) => {
    if (!confirm("Hapus transaksi ini?")) return;
    await deleteTransaction(
      spreadsheetId,
      sheetIds.transactions,
      rowIndex,
      accessToken,
    );
    fetchAll(accessToken, spreadsheetId);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="flex justify-between bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-6">
        <h1 className="text-white text-2xl font-bold">Riwayat</h1>
        <p className="text-[#A4DACC] text-md mt-1">
          {filtered.length} transaksi
        </p>
      </div>

      <div className="px-4 -mt-2 flex flex-col gap-3 pb-6">
        {/* Filter */}
        <FilterBar onFilter={setFilters} />

        {/* List */}
        <div className="bg-white border border-gray-300 rounded-2xl shadow-sm overflow-hidden">
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8">
              Tidak ada transaksi
            </p>
          )}
          {filtered.map((t, i) => (
            <div
              key={i}
              className="flex justify-between items-center px-4 py-3 border-b border-gray-50 last:border-0"
            >
              <div className="flex-1 min-w-0 mr-3">
                <p className="font-semibold text-gray-800 text-sm truncate">
                  {t[8]}
                </p>
                <p className="text-xs text-gray-400">
                  {formatDate(t[1])} · {t[4]}
                  {t[2] === "pengeluaran" && t[3] ? ` · ${t[3]}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`font-bold text-sm ${t[2] === "pemasukan" ? "text-[#146650]" : "text-[#D14E59]"}`}
                >
                  {t[2] === "pemasukan" ? "+" : "-"}
                  {formatCurrency(
                    Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
                  )}
                </span>
                <button
                  onClick={() => setEditTarget(t)}
                  className="text-[#A4DACC] hover:text-[#EBC549] transition"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => handleDelete(t._rowIndex)}
                  className="text-[#A4DACC] hover:text-[#D14E59] transition"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editTarget && (
        <EditTransactionModal
          transaction={editTarget}
          onClose={() => setEditTarget(null)}
          onSuccess={fetchAll}
        />
      )}
    </div>
  );
}
