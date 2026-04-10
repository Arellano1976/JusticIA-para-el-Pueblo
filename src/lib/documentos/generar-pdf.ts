import jsPDF from "jspdf";

// Oficio mexicano: 216 x 330 mm
const PAGE_WIDTH = 216;
const PAGE_HEIGHT = 330;
const MARGIN_LEFT = 30;
const MARGIN_RIGHT = 30;
const MARGIN_TOP = 25;
const MARGIN_BOTTOM = 25;
const LINE_HEIGHT = 7; // mm for double spacing equivalent
const FONT_SIZE = 11;

export async function generarPdf(textoDocumento: string): Promise<Buffer> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [PAGE_WIDTH, PAGE_HEIGHT],
  });

  doc.setFont("helvetica");
  doc.setFontSize(FONT_SIZE);

  const maxWidth = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
  const maxY = PAGE_HEIGHT - MARGIN_BOTTOM;
  let y = MARGIN_TOP;

  const lineas = textoDocumento.split("\n");

  for (const linea of lineas) {
    const lineaTrimmed = linea.trim();

    if (!lineaTrimmed) {
      y += LINE_HEIGHT;
      if (y > maxY) {
        doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        y = MARGIN_TOP;
      }
      continue;
    }

    // Detect headers (all caps)
    const esEncabezado =
      lineaTrimmed === lineaTrimmed.toUpperCase() &&
      lineaTrimmed.length > 5 &&
      lineaTrimmed.length < 200;

    if (esEncabezado) {
      doc.setFont("helvetica", "bold");
    } else {
      doc.setFont("helvetica", "normal");
    }

    // Word wrap
    const wrappedLines = doc.splitTextToSize(lineaTrimmed, maxWidth);

    for (const wLine of wrappedLines) {
      if (y > maxY) {
        doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        y = MARGIN_TOP;
      }

      if (esEncabezado) {
        // Center headers
        const textWidth = doc.getTextWidth(wLine);
        const x = MARGIN_LEFT + (maxWidth - textWidth) / 2;
        doc.text(wLine, x, y);
      } else {
        doc.text(wLine, MARGIN_LEFT, y, { maxWidth });
      }

      y += LINE_HEIGHT;
    }
  }

  const arrayBuffer = doc.output("arraybuffer");
  return Buffer.from(arrayBuffer);
}
