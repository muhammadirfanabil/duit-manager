import { useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext";
import TransactionForm from "../components/TransactionForm";

export default function Tambah() {
  const navigate = useNavigate();
  const { fetchAll, accessToken, spreadsheetId } = useApp();

  const handleSuccess = async () => {
    await fetchAll(accessToken, spreadsheetId);
    navigate("/");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-linear-to-bl from-[#0F5845] to-[#228369] px-5 pt-10 pb-6">
        <h1 className="text-white text-2xl font-bold">Tambah Transaksi</h1>
        <p className="text-[#A4DACC] text-sm mt-1">
          Catat pemasukan atau pengeluaran
        </p>
      </div>

      <div className="px-4 -mt-2 pb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <TransactionForm onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
}
