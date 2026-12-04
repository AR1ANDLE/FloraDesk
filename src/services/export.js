import { getDB, DB_STORE_NAME } from "../helpers/db";

export async function getData() {
  const db = await getDB();
  return await db.getAll(DB_STORE_NAME);
}

export function csvData(data) {
  if (data.length === 0) return "";

  const headers = Object.keys(data[0]);

  const rows = [
    headers.join(","),
    ...data.map((plant) => headers.map((h) => plant[h]).join(",")),
  ];

  return rows.join("\n");
}

export function downloadData(csv) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "floradesk-plantes.csv";
  link.click();

  URL.revokeObjectURL(url);
}

export function exportCSV() {
  return getData().then(csvData).then(downloadData);
}
