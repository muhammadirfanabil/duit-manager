export const filterTransactions = (transactions, filters) => {
  return transactions.filter((t) => {
    const ket = t[8]?.toLowerCase() || "";
    const source = t[4] || "";
    const tgl = t[1] || "";
    const jumlah = Number(t[5]) || 0;
    const kategori = t[3] || "";

    if (filters.search && !ket.includes(filters.search.toLowerCase()))
      return false;
    if (filters.source !== "Semua" && source !== filters.source) return false;
    if (filters.tglFrom && tgl < filters.tglFrom) return false;
    if (filters.tglTo && tgl > filters.tglTo) return false;
    if (filters.jumlahMin && jumlah < Number(filters.jumlahMin)) return false;
    if (filters.jumlahMax && jumlah > Number(filters.jumlahMax)) return false;
    if (filters.kategori && kategori !== filters.kategori) return false;

    return true;
  });
};
