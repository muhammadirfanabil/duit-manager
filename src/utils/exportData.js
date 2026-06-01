export const exportToCSV = (transactions, filename = "transaksi.csv") => {
  const headers = [
    "ID",
    "Tanggal",
    "Tipe",
    "Kategori",
    "Source",
    "Jumlah",
    "Admin",
    "Pajak",
    "Keterangan",
    "CreatedAt",
  ];
  const rows = transactions.map((t) => [
    t[0],
    t[1],
    t[2],
    t[3],
    t[4],
    t[5],
    t[6] || 0,
    t[7] || 0,
    t[8],
    t[9],
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell ?? ""}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
