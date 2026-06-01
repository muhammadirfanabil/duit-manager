import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Plus, Trash2, Check } from "lucide-react";

export default function Sheets() {
  const {
    sheets,
    spreadsheetId,
    userInfo,
    accessToken,
    addSheet,
    deleteSheet,
    switchSheet,
    fetchAll,
  } = useApp();
  const navigate = useNavigate();
  const [newName, setNewName] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setLoading(true);
    const result = await addSheet(accessToken, userInfo.email, newName.trim());
    await fetchAll(accessToken, result.spreadsheetId);
    setNewName("");
    setShowForm(false);
    setLoading(false);
  };

  const handleSwitch = async (index) => {
    const result = switchSheet(userInfo.email, index);
    await fetchAll(accessToken, result.spreadsheetId);
    navigate("/");
  };

  const handleDelete = async (index) => {
    if (sheets.length === 1) return alert("Minimal harus ada 1 sheet!");
    if (
      !confirm(
        `Hapus sheet "${sheets[index].name}"? Data tidak akan terhapus dari Google Sheets.`,
      )
    )
      return;
    const result = deleteSheet(userInfo.email, index);
    if (result) await fetchAll(accessToken, result.spreadsheetId);
    navigate("/");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-gradient-to-br from-[#0F5845] to-[#228369] px-5 pt-10 pb-6 flex items-center gap-3">
        <button onClick={() => navigate("/akun")} className="text-white">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-white text-2xl font-extrabold">Daftar Sheet</h1>
          <p className="text-[#A4DACC] text-sm">Kelola file spreadsheet kamu</p>
        </div>
      </div>

      <div className="px-4 -mt-2 flex flex-col gap-3 pb-6">
        {/* Form Tambah */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-3">
            <p className="font-bold text-[#0F5845]">Sheet Baru</p>
            <input
              type="text"
              placeholder="Nama sheet (contoh: Keuangan Bisnis)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={loading}
                className="flex-1 bg-[#0F5845] text-white py-2 rounded-xl font-semibold text-sm disabled:opacity-50"
              >
                {loading ? "Membuat..." : "Buat Sheet"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setNewName("");
                }}
                className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-xl font-semibold text-sm"
              >
                Batal
              </button>
            </div>
          </div>
        )}

        {/* List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-50">
            <p className="font-bold text-[#0F5845] text-sm">
              {sheets.length} Sheet
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1 text-xs text-[#228369] font-semibold"
            >
              <Plus size={14} /> Tambah
            </button>
          </div>

          {sheets.map((s, i) => {
            const isActive = s.id === spreadsheetId;
            return (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0"
              >
                <div className="flex-1">
                  <p
                    className={`font-semibold text-sm ${isActive ? "text-[#0F5845]" : "text-gray-800"}`}
                  >
                    {s.name}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{s.id}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {isActive ? (
                    <span className="text-[#0F5845]">
                      <Check size={16} />
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSwitch(i)}
                      className="text-xs text-[#228369] font-semibold border border-[#228369] px-2 py-1 rounded-lg"
                    >
                      Pakai
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(i)}
                    className="text-[#A4DACC] hover:text-[#D14E59] transition"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
