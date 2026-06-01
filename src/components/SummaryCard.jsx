import { formatCurrency } from "../utils/formatters";

export default function SummaryCard({ transactions }) {
  const totalPemasukan = transactions
    .filter((t) => t[2] === "pemasukan")
    .reduce((acc, t) => acc + Number(t[5]), 0);

  const totalPengeluaran = transactions
    .filter((t) => t[2] === "pengeluaran")
    .reduce(
      (acc, t) => acc + Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
      0,
    );

  const saldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="bg-white rounded-2xl p-4 shadow flex flex-col gap-3">
      <h2 className="font-bold text-gray-800">Ringkasan</h2>
      <div className="flex gap-2">
        <div className="flex-1 bg-green-50 rounded-xl p-3">
          <p className="text-xs text-gray-400">Pemasukan</p>
          <p className="font-bold text-green-500 text-sm">
            {formatCurrency(totalPemasukan)}
          </p>
        </div>
        <div className="flex-1 bg-green-50 rounded-xl p-3">
          <p className="text-xs text-gray-400">Pengeluaran</p>
          <p className="font-bold text-green-500 text-sm">
            {formatCurrency(totalPengeluaran)}
          </p>
        </div>
      </div>
      <div
        className={`rounded-xl p-3 ${saldo >= 0 ? "bg-emerald-50" : "bg-amber-50"}`}
      >
        <p className="text-xs text-gray-400">Saldo</p>
        <p
          className={`font-bold text-sm ${saldo >= 0 ? "text-emerald-500" : "text-amber-500"}`}
        >
          {formatCurrency(saldo)}
        </p>
      </div>
    </div>
  );
}
