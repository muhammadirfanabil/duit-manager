import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { addTransaction, addCategory } from "../services/googleSheets";
import { v4 as uuidv4 } from "uuid";
import { Plus, X } from "lucide-react";

export default function TransactionForm({ onSuccess }) {
  const { accessToken, categories, setCategories, sources, spreadsheetId } =
    useApp();
  const [form, setForm] = useState({
    tipe: "pengeluaran",
    kategori: "",
    source: "Cash",
    jumlah: "",
    admin: "",
    pajak: "",
    ket: "",
    tgl: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    const id = categories.length + 1;
    const row = [id, newCategory.trim()];
    await addCategory(spreadsheetId, [id, newCategory.trim()], accessToken);
    setCategories([...categories, row]);
    setForm({ ...form, kategori: newCategory.trim() });
    setNewCategory("");
    setShowAddCategory(false);
  };

  const handleSubmit = async () => {
    if (!form.jumlah || !form.ket)
      return alert("Jumlah dan Keterangan wajib diisi!");
    if (form.tipe === "pengeluaran" && !form.kategori)
      return alert("Kategori wajib dipilih untuk pengeluaran!");
    setLoading(true);
    const row = [
      uuidv4(),
      form.tgl,
      form.tipe,
      form.tipe === "pengeluaran" ? form.kategori : "",
      form.source,
      Number(form.jumlah),
      form.tipe === "pengeluaran" ? Number(form.admin) : "",
      form.tipe === "pengeluaran" ? Number(form.pajak) : "",
      form.ket,
      new Date().toISOString(),
    ];
    await addTransaction(spreadsheetId, row, accessToken);
    setLoading(false);
    setForm({
      tipe: "pengeluaran",
      kategori: "",
      source: "Cash",
      jumlah: "",
      admin: "",
      pajak: "",
      ket: "",
      tgl: new Date().toISOString().split("T")[0],
    });
    onSuccess();
  };

  return (
    <div className="p-4 flex flex-col gap-3">
      <div className="flex gap-2">
        {["pemasukan", "pengeluaran"].map((t) => (
          <button
            key={t}
            onClick={() => setForm({ ...form, tipe: t })}
            className={`flex-1 py-2 rounded-xl font-semibold transition ${form.tipe === t ? (t === "pemasukan" ? "bg-green-500 text-white" : "bg-red-500 text-white") : "bg-gray-200 text-gray-800 hover:bg-gray-300 transition"}`}
          >
            {t === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
          </button>
        ))}
      </div>

      <input
        type="date"
        value={form.tgl}
        onChange={(e) => setForm({ ...form, tgl: e.target.value })}
        className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
      />

      <select
        value={form.source}
        onChange={(e) => setForm({ ...form, source: e.target.value })}
        className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
      >
        {sources.map((s, i) => (
          <option key={i} value={s[1]}>
            {s[1]}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Jumlah (Rp)"
        value={form.jumlah}
        onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
        className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
      />

      {form.tipe === "pengeluaran" && (
        <div className="flex flex-col gap-2">
          <input
            type="number"
            placeholder="Biaya Admin (Rp)"
            value={form.admin}
            onChange={(e) => setForm({ ...form, admin: e.target.value })}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Pajak (Rp)"
            value={form.pajak}
            onChange={(e) => setForm({ ...form, pajak: e.target.value })}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
          />
          <select
            value={form.kategori}
            onChange={(e) => setForm({ ...form, kategori: e.target.value })}
            className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
          >
            <option value="">Pilih Kategori</option>
            {categories.map((c, i) => (
              <option key={i} value={c[1]}>
                {c[1]}
              </option>
            ))}
          </select>
          {!showAddCategory ? (
            <button
              onClick={() => setShowAddCategory(true)}
              className="text-emerald-500 text-sm text-left font-semibold"
            >
              Tambah Kategori
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nama Kategori"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="border rounded-xl px-3 py-2 text-sm flex-1"
              />
              <button
                onClick={handleAddCategory}
                className="bg-emerald-600 text-white py-2 px-3 rounded-xl text-sm hover:bg-emerald-700 transition"
              >
                <Plus size={15} />
              </button>
              <button
                onClick={() => setShowAddCategory(false)}
                className="bg-gray-300 text-gray-800 py-2 px-3 rounded-xl text-sm hover:bg-gray-400 transition"
              >
                <X size={15} />
              </button>
            </div>
          )}
        </div>
      )}

      <input
        type="text"
        placeholder="Keterangan"
        value={form.ket}
        onChange={(e) => setForm({ ...form, ket: e.target.value })}
        className="border border-gray-400 rounded-xl px-3 py-2 text-sm"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-emerald-600 text-white py-2 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-50"
      >
        {loading ? "Menyimpan..." : "Simpan"}
      </button>
    </div>
  );
}
