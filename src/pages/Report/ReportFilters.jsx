import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function DateFilterControls({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}) {
  const exportToPDF = () => {
    const reportSection = document.getElementById("report-content");
    html2canvas(reportSection, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "pt", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 20, 20, pdfWidth - 40, pdfHeight - 40);
      pdf.save("task_report.pdf");
    });
  };

  return (
    <div className="w-full flex flex-col sm:flex-row gap-4 sm:items-end sm:justify-between sm:col-span-2 lg:col-span-4">
      <div className="flex gap-4 w-full sm:w-auto">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="bg-deepgreen text-olive p-2 rounded border border-gray-600 w-full"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="bg-deepgreen text-olive p-2 rounded border border-gray-600 w-full"
        />
      </div>
      <button
        onClick={exportToPDF}
        className="bg-deepgreen px-4 py-2 rounded text-white shadow"
      >
        Export to PDF
      </button>
    </div>
  );
}