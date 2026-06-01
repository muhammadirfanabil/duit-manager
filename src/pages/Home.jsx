import { useApp } from "../contexts/AppContext";
import { formatCurrency, formatDate } from "../utils/formatters";
import {
  getTotalByType,
  getThisMonthTransactions,
  getChartData,
} from "../utils/transactionHelpers";
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useNavigate } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { transactions, loading } = useApp();
  const navigate = useNavigate();
  const [hideBalance, setHideBalance] = useState(false);

  const thisMonth = getThisMonthTransactions(transactions);
  const totalPemasukan = getTotalByType(transactions, "pemasukan");
  const totalPengeluaran = getTotalByType(transactions, "pengeluaran");
  const saldo = totalPemasukan - totalPengeluaran;
  const bulanIniMasuk = getTotalByType(thisMonth, "pemasukan");
  const bulanIniKeluar = getTotalByType(thisMonth, "pengeluaran");
  const chartData = getChartData(transactions);
  const recent = [...transactions].reverse().slice(0, 5);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#0F5845] font-semibold">Memuat data...</p>
      </div>
    );

  return (
    <div className="flex flex-col">
      {/* Header / Saldo */}
      <div className="bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-12 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[#A4DACC] text-sm font-medium">Saldo</p>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-white text-3xl font-extrabold">
                {hideBalance ? "••••••••••" : formatCurrency(saldo)}
              </p>
              <button
                onClick={() => setHideBalance(!hideBalance)}
                className="text-[#A4DACC]"
              >
                {hideBalance ? <EyeOff size={20} /> : <Eye size={24} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 bg-white/10 rounded-2xl p-3 flex items-center gap-2">
            <div className="bg-[#A4DACC]/20 p-2 rounded-xl">
              <ArrowDownRight size={16} className="text-[#A4DACC]" />
            </div>
            <div>
              <p className="text-[#A4DACC] text-xs">Pemasukan Bulan Ini</p>
              <p className="text-white font-bold text-sm">
                {formatCurrency(bulanIniMasuk)}
              </p>
            </div>
          </div>
          <div className="flex-1 bg-white/10 rounded-2xl p-3 flex items-center gap-2">
            <div className="bg-[#FA6571]/20 p-2 rounded-xl">
              <ArrowUpRight size={16} className="text-[#FA6571]" />
            </div>
            <div>
              <p className="text-[#A4DACC] text-xs">Pengeluaran Bulan Ini</p>
              <p className="text-white font-bold text-sm">
                {formatCurrency(bulanIniKeluar)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white mx-4 -mt-4 rounded-2xl p-4 shadow-sm">
        <p className="font-bold text-[#0F5845] mb-3">6 Bulan Terakhir</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={chartData} barGap={4}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(val) => formatCurrency(val)}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <Bar dataKey="pemasukan" fill="#146650" radius={[4, 4, 0, 0]} />
            <Bar dataKey="pengeluaran" fill="#A4DACC" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#146650] inline-block" />
            <span className="text-xs text-gray-400">Pemasukan</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#A4DACC] inline-block" />
            <span className="text-xs text-gray-400">Pengeluaran</span>
          </div>
        </div>
      </div>

      {/* Riwayat Terkini */}
      <div className="px-4 mt-4 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <p className="font-bold text-[#0F5845]">Riwayat</p>
            <button
              onClick={() => navigate("/riwayat")}
              className="text-xs text-[#228369] font-semibold"
            >
              Lihat Semua →
            </button>
          </div>
          {recent.length === 0 && (
            <p className="text-center text-gray-400 text-sm mt-4">
              Belum ada transaksi
            </p>
          )}
          {recent.map((t, i) => (
            <div
              key={i}
              className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="font-semibold text-gray-800 text-sm">{t[8]}</p>
                <p className="text-xs text-gray-400">
                  {formatDate(t[1])} · {t[4]}
                  {t[2] === "pengeluaran" && t[3] ? ` · ${t[3]}` : ""}
                </p>
              </div>
              <span
                className={`font-bold text-sm ${t[2] === "pemasukan" ? "text-[#146650]" : "text-[#D14E59]"}`}
              >
                {t[2] === "pemasukan" ? "+" : "-"}
                {formatCurrency(
                  Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
