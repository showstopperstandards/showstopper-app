// src/utils/exportXlsx.js
import * as XLSX from "xlsx";

function toSheet(rows) {
  // rows = [ [label, value], ... ]
  return XLSX.utils.aoa_to_sheet(rows);
}

function safeSheetName(name) {
  // Excel sheet name rules: max 31 chars, no []:*?/\ 
  const cleaned = String(name).replace(/[\[\]\:\*\?\/\\]/g, " ").trim();
  return cleaned.slice(0, 31) || "Sheet";
}

export function downloadXLSX(filename, sections, dashboardRows = []) {
  // sections: [{ title: "Master Financial", rows: [["Label","Value"], ...] }, ...]
  const wb = XLSX.utils.book_new();

  // Optional Dashboard sheet first
  if (dashboardRows.length) {
    const dashSheet = toSheet(dashboardRows);
    XLSX.utils.book_append_sheet(wb, dashSheet, "Dashboard");
  }

  // One sheet per section
  sections.forEach(({ title, rows }) => {
    const ws = toSheet(rows && rows.length ? rows : [["No data"]]);
    XLSX.utils.book_append_sheet(wb, ws, safeSheetName(title));
  });

  XLSX.writeFile(wb, filename);
}
