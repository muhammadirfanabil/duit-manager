import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import {
  addBudget,
  updateBudget,
  deleteBudget,
} from "../services/googleSheets";
import { formatCurrency } from "../utils/formatters";
// import { getTotalByType } from "../utils/transactionHelpers";
import { Trash2, Pencil, Plus } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function Budget() {
  const {
    budgets,
    categories,
    transactions,
    accessToken,
    fetchAll,
    spreadsheetId,
    sheetIds,
  } = useApp();
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState({ kategori: "", limit: "" });
  const [loading, setLoading] = useState(false);

  const filteredBudgets = budgets.filter(
    (b) => Number(b[2]) === selectedMonth && Number(b[3]) === selectedYear,
  );

  const getRealisasi = (kategori) =>
    transactions
      .filter((t) => {
        const d = new Date(t[1]);
        return (
          t[2] === "pengeluaran" &&
          t[3] === kategori &&
          d.getMonth() + 1 === selectedMonth &&
          d.getFullYear() === selectedYear
        );
      })
      .reduce(
        (acc, t) => acc + Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
        0,
      );

  const handleSubmit = async () => {
    if (!form.kategori || !form.limit)
      return alert("Kategori dan limit wajib diisi!");
    setLoading(true);
    if (editTarget) {
      const row = [
        editTarget[0],
        form.kategori,
        selectedMonth,
        selectedYear,
        Number(form.limit),
      ];
      await updateBudget(spreadsheetId, editTarget._rowIndex, row, accessToken);
    } else {
      const row = [
        uuidv4(),
        form.kategori,
        selectedMonth,
        selectedYear,
        Number(form.limit),
      ];
      await addBudget(spreadsheetId, row, accessToken);
    }
    await fetchAll(accessToken, spreadsheetId);
    setLoading(false);
    setShowForm(false);
    setEditTarget(null);
    setForm({ kategori: "", limit: "" });
  };

  const handleEdit = (b) => {
    setEditTarget(b);
    setForm({ kategori: b[1], limit: b[4] });
    setShowForm(true);
  };

  const handleDelete = async (rowIndex) => {
    if (!confirm("Hapus budget ini?")) return;
    await deleteBudget(spreadsheetId, sheetIds.budgets, rowIndex, accessToken);
    fetchAll(accessToken, spreadsheetId);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-6">
        <h1 className="text-white text-2xl font-bold">Budget</h1>
        <p className="text-[#A4DACC] text-sm mt-1">
          Kelola anggaran pengeluaran
        </p>

        {/* Month Selector */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {MONTHS.map((m, i) => (
            <button
              key={i}
              onClick={() => setSelectedMonth(i + 1)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition ${selectedMonth === i + 1 ? "bg-white text-[#0F5845]" : "bg-white/20 text-white"}`}
            >
              {m.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-2 flex flex-col gap-3 pb-6">
        {/* Form Tambah/Edit */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-3">
            <h2 className="font-bold text-[#0F5845]">
              {editTarget ? "Edit Budget" : "Tambah Budget"}
            </h2>
            <select
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              className="border rounded-xl px-3 py-2 text-sm"
            >
              <option value="">Pilih Kategori</option>
              {categories.map((c, i) => (
                <option key={i} value={c[1]}>
                  {c[1]}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Limit (Rp)"
              value={form.limit}
              onChange={(e) => setForm({ ...form, limit: e.target.value })}
              className="border rounded-xl px-3 py-2 text-sm"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-[#0F5845] text-white py-2 rounded-xl font-semibold text-sm disabled:opacity-50"
              >
                {loading ? "Menyimpan..." : "Simpan"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditTarget(null);
                  setForm({ kategori: "", limit: "" });
                }}
                className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-xl font-semibold text-sm"
              >
                Batal
              </button>
            </div>
          </div>
        )}

        {/* Budget List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-50">
            <p className="font-bold text-[#0F5845] text-sm">
              {MONTHS[selectedMonth - 1]} {selectedYear}
            </p>
            <button
              onClick={() => {
                setShowForm(true);
                setEditTarget(null);
                setForm({ kategori: "", limit: "" });
              }}
              className="flex items-center gap-1 text-xs text-[#228369] font-semibold"
            >
              <Plus size={14} /> Tambah
            </button>
          </div>

          {filteredBudgets.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8">
              Belum ada budget bulan ini
            </p>
          )}

          {filteredBudgets.map((b, i) => {
            const realisasi = getRealisasi(b[1]);
            const limit = Number(b[4]);
            const pct = Math.min((realisasi / limit) * 100, 100);
            const isWarning = pct >= 80;
            const isOver = realisasi > limit;

            return (
              <div
                key={i}
                className="px-4 py-3 border-b border-gray-50 last:border-0"
              >
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">
                      {b[1]}
                    </p>
                    <p className="text-xs text-gray-400">
                      {formatCurrency(realisasi)} / {formatCurrency(limit)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold ${isOver ? "text-[#D14E59]" : isWarning ? "text-[#EBC549]" : "text-[#146650]"}`}
                    >
                      {pct.toFixed(0)}%
                    </span>
                    <button
                      onClick={() => handleEdit(b)}
                      className="text-[#A4DACC] hover:text-[#EBC549] transition"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(b._rowIndex)}
                      className="text-[#A4DACC] hover:text-[#D14E59] transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${isOver ? "bg-[#D14E59]" : isWarning ? "bg-[#EBC549]" : "bg-[#146650]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {isOver && (
                  <p className="text-xs text-[#D14E59] font-semibold mt-1">
                    Melebihi batas!
                  </p>
                )}
                {isWarning && !isOver && (
                  <p className="text-xs text-[#EBC549] font-semibold mt-1">
                    Hampir mencapai batas
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
