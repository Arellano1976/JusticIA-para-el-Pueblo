import jsPDF from "jspdf";

// Oficio mexicano: 216 x 330 mm
const PAGE_WIDTH = 216;
const PAGE_HEIGHT = 330;
const MARGIN_LEFT = 30;
const MARGIN_RIGHT = 30;
const MARGIN_TOP = 25;
const MARGIN_BOTTOM = 25;
const LINE_HEIGHT = 7;
const FONT_SIZE = 11;

function esTituloEspaciado(linea: string): boolean {
  const trimmed = linea.trim();
  return /^[A-ZÁÉÍÓÚÑ]\s+[A-ZÁÉÍÓÚÑ](\s+[A-ZÁÉÍÓÚÑ]){1,}/.test(trimmed);
}

function esEpigrafe(linea: string): boolean {
  const trimmed = linea.trim().toLowerCase();
  return (
    linea.startsWith("                ") ||
    trimmed.startsWith("carpeta de investigaci") ||
    trimmed.startsWith("expediente") ||
    trimmed.startsWith("denunciante") ||
    trimmed.startsWith("querellante") ||
    trimmed.startsWith("actor") ||
    trimmed.startsWith("quejoso") ||
    trimmed.startsWith("asunto")
  );
}

/**
 * Escribe texto con soporte de **negritas** inline en jsPDF
 */
function escribirConNegritas(
  doc: jsPDF,
  texto: string,
  x: number,
  y: number,
  maxWidth: number,
  align: "left" | "center" | "right" = "left"
): number {
  // Remove ** markers for measuring and wrapping
  const textoSinMd = texto.replace(/\*\*/g, "");

  if (align === "center") {
    doc.setFont("helvetica", "normal");
    const textWidth = doc.getTextWidth(textoSinMd);
    x = MARGIN_LEFT + (maxWidth - textWidth) / 2;
  } else if (align === "right") {
    doc.setFont("helvetica", "normal");
    const textWidth = doc.getTextWidth(textoSinMd);
    x = MARGIN_LEFT + maxWidth - textWidth;
  }

  // Parse bold segments
  const parts: { text: string; bold: boolean }[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(texto)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: texto.slice(lastIndex, match.index), bold: false });
    }
    parts.push({ text: match[1], bold: true });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < texto.length) {
    parts.push({ text: texto.slice(lastIndex), bold: false });
  }

  if (parts.length === 0) {
    parts.push({ text: texto, bold: false });
  }

  // If text fits in one line, render inline
  if (doc.getTextWidth(textoSinMd) <= maxWidth) {
    let curX = x;
    for (const part of parts) {
      doc.setFont("helvetica", part.bold ? "bold" : "normal");
      doc.text(part.text, curX, y);
      curX += doc.getTextWidth(part.text);
    }
    return y + LINE_HEIGHT;
  }

  // Multiline: simple word-wrap without inline bold (fallback)
  doc.setFont("helvetica", "normal");
  const wrappedLines = doc.splitTextToSize(textoSinMd, maxWidth);
  for (const wLine of wrappedLines) {
    if (y > PAGE_HEIGHT - MARGIN_BOTTOM) {
      doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = MARGIN_TOP;
    }
    doc.text(wLine, MARGIN_LEFT, y);
    y += LINE_HEIGHT;
  }
  return y;
}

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

    // Skip horizontal rules
    if (lineaTrimmed === "---" || lineaTrimmed === "___") {
      continue;
    }

    if (y > maxY) {
      doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = MARGIN_TOP;
    }

    // Markdown headers
    if (lineaTrimmed.startsWith("# ") || lineaTrimmed.startsWith("## ") || lineaTrimmed.startsWith("### ")) {
      const texto = lineaTrimmed.replace(/^#{1,3}\s+/, "").toUpperCase();
      doc.setFont("helvetica", "normal");
      const textWidth = doc.getTextWidth(texto);
      const x = MARGIN_LEFT + (maxWidth - textWidth) / 2;
      doc.text(texto, x, y);
      y += LINE_HEIGHT * 1.5;
      continue;
    }

    // Titulo espaciado
    if (esTituloEspaciado(lineaTrimmed)) {
      doc.setFont("helvetica", "normal");
      const textWidth = doc.getTextWidth(lineaTrimmed);
      const x = MARGIN_LEFT + (maxWidth - textWidth) / 2;
      y += LINE_HEIGHT * 0.5;
      doc.text(lineaTrimmed, x, y);
      y += LINE_HEIGHT * 1.5;
      continue;
    }

    // Epigrafe (derecha)
    if (esEpigrafe(linea)) {
      y = escribirConNegritas(doc, lineaTrimmed, 0, y, maxWidth, "right");
      continue;
    }

    // Parrafo normal con negritas
    y = escribirConNegritas(doc, lineaTrimmed, MARGIN_LEFT, y, maxWidth);
  }

  const arrayBuffer = doc.output("arraybuffer");
  return Buffer.from(arrayBuffer);
}
