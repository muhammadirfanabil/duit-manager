import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { updateTransaction } from "../services/googleSheets";

const SOURCES = ["Cash", "GoPay", "ShopeePay", "SeaBank", "OVO", "BSI"];

export default function EditTransactionModal({
  transaction,
  onClose,
  onSuccess,
}) {
  const { accessToken, categories, spreadsheetId } = useApp();
  const [form, setForm] = useState({
    tipe: transaction[2],
    tgl: transaction[1],
    kategori: transaction[3] || "",
    source: transaction[4],
    jumlah: transaction[5],
    admin: transaction[6] || "",
    pajak: transaction[7] || "",
    ket: transaction[8],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.jumlah || !form.ket)
      return alert("Jumlah dan Keterangan wajib diisi!");
    if (form.tipe === "pengeluaran" && !form.kategori)
      return alert("Kategori wajib dipilih untuk pengeluaran!");
    setLoading(true);
    const row = [
      transaction[0],
      form.tgl,
      form.tipe,
      form.tipe === "pengeluaran" ? form.kategori : "",
      form.source,
      Number(form.jumlah),
      form.tipe === "pengeluaran" ? Number(form.admin) || 0 : "",
      form.tipe === "pengeluaran" ? Number(form.pajak) || 0 : "",
      form.ket,
      transaction[9],
    ];
    await updateTransaction(
      spreadsheetId,
      transaction._rowIndex,
      row,
      accessToken,
    );
    setLoading(false);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justifycenter z-50 p-4">
      <div className="bg-white rounded-2xl p-4 w-full max-w md flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-lg text-gray-800">
            Edit Transaksi
          </h2>
          <button
            className="text-gray-400 hover:text-gray-600 text-xl"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="flex gap-2">
          {["pemasukan", "pengeluaran"].map((t) => (
            <button
              key={t}
              onClick={() => setForm({ ...form, tipe: t, kategori: "" })}
              className={`flex-1 py-2 rounedd-xl font-semibold transition ${form.tipe === t ? (t === "pemasukan" ? "bg-green-500 text-white" : "bg-red-500 text-white") : "bg-gray-200 text-gray-800"}`}
            >
              {t === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
        </div>

        <input
          type="date"
          value={form.tgl}
          onChange={(e) => setForm({ ...form, tgl: e.target.value })}
          className="border rounded-xl px-3 py-2 text-sm"
        />

        <input
          type="number"
          placeholder="Jumlah (Rp)"
          value={form.jumlah}
          onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
          className="border rounded-xl px-3 py-2 text-sm"
        />

        {form.tipe === "pengeluaran" && (
          <>
            <input
              type="number"
              placeholder="Biaya Admin (Rp)"
              value={form.admin}
              onChange={(e) => setForm({ ...form, admin: e.target.value })}
              className="border rounded-xl px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Pajak (Rp)"
              value={form.pajak}
              onChange={(e) => setForm({ ...form, pajak: e.target.value })}
              className="border rounded-xl px-3 py-2 text-sm"
            />
          </>
        )}

        <select
          value={form.source}
          onChange={(e) => setForm({ ...form, source: e.target.value })}
          className="border rounded-xl px-3 py-2 text-sm"
        >
          {SOURCES.map((s, i) => (
            <option key={i} value={s[1]}>
              {s[1]}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Keterangan"
          value={form.ket}
          onChange={(e) => setForm({ ...form, ket: e.target.value })}
          className="border rounded-xl px-3 py-2 text-sm"
        />

        {form.tipe === "pengeluaran" && (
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
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-emerald-600 text-white py-2 rounded-xl font-semibold hover:bg-emerald-700 transition diasbled:opacity-50"
        >
          {loading ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>
    </div>
  );
}
