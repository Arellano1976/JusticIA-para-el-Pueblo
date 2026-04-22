import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  convertMillimetersToTwip,
  LineRuleType,
} from "docx";

// Oficio mexicano: 216 x 330 mm
const OFICIO_WIDTH = convertMillimetersToTwip(216);
const OFICIO_HEIGHT = convertMillimetersToTwip(330);
const MARGIN_TOP = convertMillimetersToTwip(25);
const MARGIN_BOTTOM = convertMillimetersToTwip(25);
const MARGIN_LEFT = convertMillimetersToTwip(30);
const MARGIN_RIGHT = convertMillimetersToTwip(30);

/**
 * Detecta si una linea es un titulo espaciado (H E C H O S, D E R E C H O, etc.)
 */
function esTituloEspaciado(linea: string): boolean {
  const trimmed = linea.trim();
  return /^[A-ZÁÉÍÓÚÑ]\s+[A-ZÁÉÍÓÚÑ](\s+[A-ZÁÉÍÓÚÑ]){1,}/.test(trimmed);
}

/**
 * Detecta si una linea es parte del epigrafe (alineado a la derecha)
 */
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
    trimmed.startsWith("demandado") ||
    trimmed.startsWith("vs.") ||
    trimmed.startsWith("asunto")
  );
}

/**
 * Parsea una linea con markdown (**negritas**) y devuelve un array de TextRun
 */
function parsearNegritas(texto: string, font: string, size: number, bold?: boolean): TextRun[] {
  const runs: TextRun[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(texto)) !== null) {
    // Texto antes del **
    if (match.index > lastIndex) {
      runs.push(
        new TextRun({
          text: texto.slice(lastIndex, match.index),
          font,
          size,
          bold: bold || false,
        })
      );
    }
    // Texto en negritas
    runs.push(
      new TextRun({
        text: match[1],
        font,
        size,
        bold: true,
      })
    );
    lastIndex = regex.lastIndex;
  }

  // Texto restante
  if (lastIndex < texto.length) {
    runs.push(
      new TextRun({
        text: texto.slice(lastIndex),
        font,
        size,
        bold: bold || false,
      })
    );
  }

  if (runs.length === 0) {
    runs.push(
      new TextRun({
        text: texto,
        font,
        size,
        bold: bold || false,
      })
    );
  }

  return runs;
}

/**
 * Sanitiza el texto generado por la IA, convirtiendo entidades HTML
 * a sus equivalentes de texto plano para evitar que aparezcan literales
 * como &nbsp; en el documento Word.
 */
function sanitizarTexto(texto: string): string {
  return texto
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "…");
}

export async function generarDocx(textoDocumento: string): Promise<Buffer> {
  // Sanitizar todo el texto antes de procesarlo
  const textoLimpio = sanitizarTexto(textoDocumento);
  const lineas = textoLimpio.split("\n");
  const paragraphs: Paragraph[] = [];

  for (const linea of lineas) {
    const lineaTrimmed = linea.trim();

    // Linea vacia
    if (!lineaTrimmed) {
      paragraphs.push(
        new Paragraph({
          spacing: { line: 480, lineRule: LineRuleType.AUTO },
          children: [new TextRun({ text: "", font: "Verdana", size: 24 })],
        })
      );
      continue;
    }

    // Saltar lineas horizontales
    if (lineaTrimmed === "---" || lineaTrimmed === "___") {
      continue;
    }

    // Headers markdown (# ## ###)
    if (lineaTrimmed.startsWith("# ") || lineaTrimmed.startsWith("## ") || lineaTrimmed.startsWith("### ")) {
      const texto = lineaTrimmed.replace(/^#{1,3}\s+/, "");
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 360, after: 180, line: 480, lineRule: LineRuleType.AUTO },
          children: [
            new TextRun({
              text: texto.toUpperCase(),
              font: "Verdana",
              size: 24,
              characterSpacing: 80,
            }),
          ],
        })
      );
      continue;
    }

    // Titulo espaciado (H E C H O S, D E R E C H O, etc.)
    if (esTituloEspaciado(lineaTrimmed)) {
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 360, after: 180, line: 480, lineRule: LineRuleType.AUTO },
          children: [
            new TextRun({
              text: lineaTrimmed,
              font: "Verdana",
              size: 24,
            }),
          ],
        })
      );
      continue;
    }

    // Epigrafe (alineado a la derecha)
    if (esEpigrafe(linea)) {
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          spacing: { line: 360, lineRule: LineRuleType.AUTO },
          children: parsearNegritas(lineaTrimmed, "Verdana", 24),
        })
      );
      continue;
    }

    // Parrafo normal con soporte de negritas
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { line: 480, lineRule: LineRuleType.AUTO },
        children: parsearNegritas(lineaTrimmed, "Verdana", 24),
      })
    );
  }

  // Sin borde de página — documento limpio
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: OFICIO_WIDTH,
              height: OFICIO_HEIGHT,
              orientation: undefined,
            },
            margin: {
              top: MARGIN_TOP,
              bottom: MARGIN_BOTTOM,
              left: MARGIN_LEFT,
              right: MARGIN_RIGHT,
            },
          },
        },
        children: paragraphs,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return Buffer.from(buffer);
}
