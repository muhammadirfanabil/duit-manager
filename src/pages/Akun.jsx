import { useApp } from "../contexts/AppContext";
import {
  LogOut,
  User,
  Sheet,
  Wallet,
  Tag,
  LayoutList,
  Download,
  Share2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { exportToCSV } from "../utils/exportData";

export default function Akun() {
  const {
    setAccessToken,
    transactions,
    budgets,
    categories,
    userInfo,
    spreadsheetId,
  } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (!confirm("Yakin mau logout?")) return;
    setAccessToken(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-12 flex flex-col items-center gap-2">
        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
          {userInfo?.picture ? (
            <img
              src={userInfo.picture}
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <User size={40} className="text-white" />
          )}
        </div>
        <p className="text-white font-extrabold text-xl mt-1">
          {userInfo?.name || "Pengguna"}
        </p>
        <p className="text-[#A4DACC] text-sm">{userInfo?.email || ""}</p>
      </div>

      <div className="px-4 -mt-6 flex flex-col gap-3 pb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-2xl font-extrabold text-[#0F5845]">
              {transactions.length}
            </p>
            <p className="text-xs text-gray-400 mt-1">Transaksi</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#0F5845]">
              {budgets.length}
            </p>
            <p className="text-xs text-gray-400 mt-1">Budget</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#0F5845]">
              {categories.length}
            </p>
            <p className="text-xs text-gray-400 mt-1">Kategori</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => navigate("/sheets")}
            className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <LayoutList size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800 text-sm">
                Daftar Sheet
              </p>
              <p className="text-xs text-gray-400">
                Kelola file spreadsheet kamu
              </p>
            </div>
            <span className="text-gray-300 text-sm">→</span>
          </button>

          <button
            onClick={() => navigate("/categories")}
            className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <Tag size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800 text-sm">
                Kelola Kategori
              </p>
              <p className="text-xs text-gray-400">
                Tambah atau hapus kategori pengeluaran
              </p>
            </div>
            <span className="text-gray-300 text-sm">→</span>
          </button>

          <button
            onClick={() => navigate("/sources")}
            className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <Wallet size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800 text-sm">
                Kelola Sources
              </p>
              <p className="text-xs text-gray-400">
                Tambah atau hapus sumber dana
              </p>
            </div>
            <span className="text-gray-300 text-sm">→</span>
          </button>

          <a
            href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <Sheet size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800 text-sm">
                Buka Google Sheet
              </p>
              <p className="text-xs text-gray-400">
                Lihat data mentah spreadsheet
              </p>
            </div>
            <span className="text-gray-300 text-sm">→</span>
          </a>

          <button
            onClick={() => exportToCSV(transactions)}
            className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <Download size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800 text-sm">
                Download CSV
              </p>
              <p className="text-xs text-gray-400">
                Export semua transaksi ke file CSV
              </p>
            </div>
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(
                `https://docs.google.com/spreadsheets/d/${spreadsheetId}`,
              );
              alert("Link berhasil disalin!");
            }}
            className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EBF9F5] flex items-center justify-center">
              <Share2 size={18} className="text-[#0F5845]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800 text-sm">
                Bagikan Sheet
              </p>
              <p className="text-xs text-gray-400">
                Salin link spreadsheet kamu
              </p>
            </div>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FDEEEF] flex items-center justify-center">
              <LogOut size={18} className="text-[#D14E59]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-[#D14E59] text-sm">Logout</p>
              <p className="text-xs text-gray-400">Keluar dari akun Google</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
