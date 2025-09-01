// src/utils/exportPdf.js
import jsPDF from "jspdf";

export function downloadPDF(filename, sections) {
  const doc = new jsPDF();
  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("ShowStopper Calculators Report", 14, y);
  y += 10;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  sections.forEach(({ title, rows }) => {
    if (y > 270) { doc.addPage(); y = 20; }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(title, 14, y);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    (rows || []).forEach(([k, v]) => {
      if (!k && !v) { y += 4; return; }
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(`${k}: ${v}`, 20, y);
      y += 6;
    });

    y += 8;
  });

  doc.save(filename);
}
