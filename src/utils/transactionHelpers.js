export const getTotalByType = (transactions, type) =>
  transactions
    .filter((t) => t[2] === type)
    .reduce(
      (acc, t) => acc + Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
      0,
    );

export const getThisMonthTransactions = (transactions) => {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  return transactions.filter((t) => {
    const d = new Date(t[1]);
    return d.getMonth() === month && d.getFullYear() === year;
  });
};

export const getChartData = (transactions) => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const now = new Date();
  const result = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    const filtered = transactions.filter((t) => {
      const td = new Date(t[1]);
      return td.getMonth() === month && td.getFullYear() === year;
    });
    result.push({
      name: `${months[month]} ${year}`,
      pemasukan: filtered
        .filter((t) => t[2] === "pemasukan")
        .reduce((acc, t) => acc + Number(t[5]), 0),
      pengeluaran: filtered
        .filter((t) => t[2] === "pengeluaran")
        .reduce(
          (acc, t) =>
            acc + Number(t[5]) + Number(t[6] || 0) + Number(t[7] || 0),
          0,
        ),
    });
  }
  return result;
};
