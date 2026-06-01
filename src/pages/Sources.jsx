import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { addSource, deleteSource } from "../services/googleSheets";
import { Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function Sources() {
  const { sources, accessToken, fetchAll, spreadsheetId, sheetIds } = useApp();
  const navigate = useNavigate();
  const [newSource, setNewSource] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!newSource.trim()) return;
    setLoading(true);
    const id = sources.length + 1;
    await addSource(spreadsheetId, [id, newSource.trim()], accessToken);
    await fetchAll();
    setNewSource("");
    setLoading(false);
  };

  const handleDelete = async (rowIndex) => {
    if (!confirm("Hapus source ini?")) return;
    await deleteSource(spreadsheetId, sheetIds.sources, rowIndex, accessToken);
    fetchAll(accessToken, spreadsheetId);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-6 flex items-center gap-3">
        <button onClick={() => navigate("/akun")} className="text-white">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-white text-2xl font-bold">Sources</h1>
          <p className="text-[#A4DACC] text-sm">Kelola sumber dana kamu</p>
        </div>
      </div>

      <div className="px-4 -mt-2 flex flex-col gap-3 pb-6">
        {/* Form Tambah */}
        <div className="bg-white rounded-2xl shadow-sm p-4 flex gap-2">
          <input
            type="text"
            placeholder="Nama source baru..."
            value={newSource}
            onChange={(e) => setNewSource(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm flex-1"
          />
          <button
            onClick={handleAdd}
            disabled={loading}
            className="bg-[#0F5845] text-white px-4 rounded-xl flex items-center gap-1 text-sm font-semibold disabled:opacity-50"
          >
            <Plus size={16} /> Tambah
          </button>
        </div>

        {/* List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {sources.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8">
              Belum ada source
            </p>
          )}
          {sources.map((s, i) => (
            <div
              key={i}
              className="flex justify-between items-center px-4 py-3 border-b border-gray-50 last:border-0"
            >
              <p className="font-semibold text-gray-800 text-sm">{s[1]}</p>
              <button
                onClick={() => handleDelete(s._rowIndex)}
                className="text-[#A4DACC] hover:text-[#D14E59] transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
