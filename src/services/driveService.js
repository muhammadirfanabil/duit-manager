import axios from "axios";

export const createSpreadsheet = async (accessToken) => {
  const res = await axios.post(
    "https://sheets.googleapis.com/v4/spreadsheets",
    {
      properties: { title: "Duit Manager - Data" },
      sheets: [
        { properties: { title: "transactions" } },
        { properties: { title: "categories" } },
        { properties: { title: "budgets" } },
        { properties: { title: "sources" } },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );

  const spreadsheetId = res.data.spreadsheetId;
  const sheets = res.data.sheets;
  const getSheetId = (title) =>
    sheets.find((s) => s.properties.title === title).properties.sheetId;

  await axios.post(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`,
    {
      valueInputOption: "USER_ENTERED",
      data: [
        {
          range: "transactions!A1:J1",
          values: [
            [
              "ID",
              "Tanggal",
              "Tipe",
              "Kategori",
              "Source",
              "Jumlah",
              "Admin",
              "Pajak",
              "Ket",
              "CreatedAt",
            ],
          ],
        },
        { range: "categories!A1:B1", values: [["ID", "Nama"]] },
        {
          range: "budgets!A1:E1",
          values: [["ID", "Kategori", "Bulan", "Tahun", "Limit"]],
        },
        { range: "sources!A1:B1", values: [["ID", "Nama"]] },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );

  await axios.post(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/sources!A2:B:append?valueInputOption=USER_ENTERED`,
    {
      values: [
        ["1", "Cash"],
        ["2", "GoPay"],
        ["3", "ShopeePay"],
        ["4", "SeaBank"],
        ["5", "OVO"],
        ["6", "BSI"],
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );

  // tambah setelah setup headers, sebelum return
  await axios.post(
    `https://www.googleapis.com/drive/v3/files/${spreadsheetId}/permissions`,
    { role: "reader", type: "anyone" },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );

  return {
    spreadsheetId,
    sheetIds: {
      transactions: getSheetId("transactions"),
      categories: getSheetId("categories"),
      budgets: getSheetId("budgets"),
      sources: getSheetId("sources"),
    },
  };
};
