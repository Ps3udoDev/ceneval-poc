import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface ResultPDFData {
  examTitle: string;
  candidateName: string;
  candidateId: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export function generateResultPDF(data: ResultPDFData) {
  const doc = new jsPDF();
  const now = new Date().toLocaleString("es-MX");

  // Header
  doc.setFontSize(20);
  doc.setTextColor(0, 29, 89); // primary color
  doc.text("Comprobante de Examen", 14, 20);

  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(data.examTitle, 14, 28);

  // Candidate info
  doc.setFontSize(11);
  doc.setTextColor(50);
  doc.text(`Candidato: ${data.candidateName}`, 14, 40);
  doc.text(`ID: ${data.candidateId}`, 14, 47);
  doc.text(`Fecha: ${now}`, 14, 54);

  // Score table
  autoTable(doc, {
    startY: 62,
    head: [["Concepto", "Valor"]],
    body: [
      ["Puntaje obtenido", `${data.score} pts`],
      ["Puntaje máximo", `${data.maxScore} pts`],
      ["Porcentaje", `${data.percentage}%`],
      ["Resultado", data.percentage >= 60 ? "APROBADO" : "NO APROBADO"],
    ],
    headStyles: {
      fillColor: [0, 29, 89],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [244, 243, 251],
    },
  });

  // Footer note
  const finalY =
    (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 100;
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(
    "CENEVAL - Centro Nacional de Evaluación para la Educación Superior",
    14,
    finalY + 10,
  );
  doc.text(
    "Este documento es un comprobante de participación.",
    14,
    finalY + 16,
  );

  doc.save(`comprobante-${data.candidateId}.pdf`);
}
