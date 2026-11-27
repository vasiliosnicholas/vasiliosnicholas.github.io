/*
 * portfolio.js — PDF export for the portfolio page.
 *
 * Opens the browser's print dialog, where "Save as PDF" produces the PDF.
 * The @media print rules in ../styles/portfolio.css restyle the page for paper.
 */

const exportButton = document.querySelector("#export-pdf");

exportButton.addEventListener("click", () => window.print());
