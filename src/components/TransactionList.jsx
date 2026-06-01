import { useState } from "react";
import { formatCurrency, formatDate } from "../utils/formatters";
import { useApp } from "../contexts/AppContext";
import { deleteTransaction } from "../services/googleSheets";
import EditTransactionModal from "./EditTransactionModal";

export default function TransactionList({ transactions, onRefresh }) {
  const { accessToken } = useApp();
  const [editTarget, setEditTarget] = useState(null);

  const handleDelete = async (index) => {
    if (!confirm("Hapus transaksi ini?")) return;
    await deleteTransaction(index, accessToken);
    onRefresh();
  };
  if (!transactions.length)
    return (
      <p className="text-center text-gray-400 mt-8">Belum ada transaksi.</p>
    );

  return (
    <>
      <div className="flex flex-col gap-2">
        {transactions.map((t, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl px-4 py-3 shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold text-gray-800">{t[8]}</p>
              <p className="text-xs text-gray-400">
                {formatDate(t[1])} · {t[4]}
                {t[2] === "pengeluaran" && t[3] ? ` · ${t[3]}` : ""}
              </p>
            </div>
            <span
              className={`font-bold ${t[2] === "pemasukan" ? "text-green-500" : "text-red-500"}`}
            >
              {t[2] === "pemasukan" ? "+" : "-"}
              {formatCurrency(
                Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
              )}
            </span>
            <button
              onClick={() => setEditTarget(t)}
              className="text-gray-300 hover:text-amber-400 transition text-lg"
            >
              ✎
            </button>
            <button
              onClick={() => handleDelete(t._rowIndex)}
              className="text-gray-300 hover:text-red-400 transition text-lg"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {editTarget && (
        <EditTransactionModal
          transaction={editTarget}
          onClose={() => setEditTarget(null)}
          onSuccess={onRefresh}
        />
      )}
    </>
  );
}
