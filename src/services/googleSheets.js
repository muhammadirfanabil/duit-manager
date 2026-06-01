import axios from "axios";

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

const getBaseUrl = (spreadsheetId) =>
  `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`;

export const getTransactions = async (spreadsheetId, accessToken) => {
  const res = await axios.get(
    `${getBaseUrl(spreadsheetId)}/values/transactions!A2:J`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  const rows = res.data.values || [];
  return rows.map((row, i) => ({ ...row, _rowIndex: i }));
};

export const addTransaction = async (spreadsheetId, rowData, accessToken) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}/values/transactions!A2:J:append?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const updateTransaction = async (
  spreadsheetId,
  rowIndex,
  rowData,
  accessToken,
) => {
  await axios.put(
    `${getBaseUrl(spreadsheetId)}/values/transactions!A${rowIndex + 2}:J${rowIndex + 2}?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const deleteTransaction = async (
  spreadsheetId,
  sheetId,
  rowIndex,
  accessToken,
) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}:batchUpdate`,
    {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rowIndex + 1,
              endIndex: rowIndex + 2,
            },
          },
        },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const getCategories = async (spreadsheetId, accessToken) => {
  const res = await axios.get(
    `${getBaseUrl(spreadsheetId)}/values/categories!A2:B`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  return res.data.values || [];
};

export const addCategory = async (spreadsheetId, rowData, accessToken) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}/values/categories!A2:B:append?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const deleteCategory = async (
  spreadsheetId,
  sheetId,
  rowIndex,
  accessToken,
) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}:batchUpdate`,
    {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rowIndex + 1,
              endIndex: rowIndex + 2,
            },
          },
        },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const getBudgets = async (spreadsheetId, accessToken) => {
  const res = await axios.get(
    `${getBaseUrl(spreadsheetId)}/values/budgets!A2:E`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  return res.data.values || [];
};

export const addBudget = async (spreadsheetId, rowData, accessToken) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}/values/budgets!A2:E:append?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const updateBudget = async (
  spreadsheetId,
  rowIndex,
  rowData,
  accessToken,
) => {
  await axios.put(
    `${getBaseUrl(spreadsheetId)}/values/budgets!A${rowIndex + 2}:E${rowIndex + 2}?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const deleteBudget = async (
  spreadsheetId,
  sheetId,
  rowIndex,
  accessToken,
) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}:batchUpdate`,
    {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rowIndex + 1,
              endIndex: rowIndex + 2,
            },
          },
        },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const getSources = async (spreadsheetId, accessToken) => {
  const res = await axios.get(
    `${getBaseUrl(spreadsheetId)}/values/sources!A2:B`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
  return res.data.values || [];
};

export const addSource = async (spreadsheetId, rowData, accessToken) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}/values/sources!A2:B:append?valueInputOption=USER_ENTERED`,
    { values: [rowData] },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

export const deleteSource = async (
  spreadsheetId,
  sheetId,
  rowIndex,
  accessToken,
) => {
  await axios.post(
    `${getBaseUrl(spreadsheetId)}:batchUpdate`,
    {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rowIndex + 1,
              endIndex: rowIndex + 2,
            },
          },
        },
      ],
    },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};
