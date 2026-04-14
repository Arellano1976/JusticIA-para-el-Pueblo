import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  LineRuleType,
  Footer,
  PageNumber,
  NumberFormat,
  FootnoteReferenceRun,
} from "docx";

// ---------------------------------------------------------------------------
// Oficio mexicano page dimensions (DXA units, 1 inch = 1440 DXA)
// ---------------------------------------------------------------------------
const OFICIO_WIDTH = 12240; // ~8.5 in
const OFICIO_HEIGHT = 19296; // ~13.4 in (oficio mexicano ≈ 216 × 340 mm)

const MARGIN_TOP = 1417;
const MARGIN_BOTTOM = 1417;
const MARGIN_LEFT = 1701;
const MARGIN_RIGHT = 1701;

// ---------------------------------------------------------------------------
// Typography constants (sizes expressed in half-points)
// ---------------------------------------------------------------------------
const FONT_BODY = "Verdana";
const FONT_FOOTNOTE = "Calibri";
const SIZE_BODY = 22; // 11 pt
const SIZE_DROPCAP = 104; // 52 pt
const SIZE_FOOTNOTE = 20; // 10 pt
const SIZE_FOOTER = 18; // 9 pt

const LINE_DOUBLE = 480; // double spacing
const LINE_ONE_HALF = 360; // 1.5 spacing

// ---------------------------------------------------------------------------
// Detection helpers
// ---------------------------------------------------------------------------

/** True when the line is all-caps and long enough to be a heading. */
function esEncabezado(linea: string): boolean {
  if (linea.length < 3) return false;
  // All-caps (ignoring digits, punctuation, whitespace)
  const letras = linea.replace(/[^A-ZÁÉÍÓÚÜÑa-záéíóúüñ]/g, "");
  if (letras.length === 0) return false;
  return letras === letras.toUpperCase();
}

/** Legal-marker lines that should also be formatted as headers. */
const LEGAL_HEADER_MARKERS = [
  "C. JUEZ",
  "C. MAGISTRAD",
  "H. TRIBUNAL",
  "JUZGADO",
  "SALA",
  "TRIBUNAL",
  "EXPEDIENTE",
  "JUICIO DE AMPARO",
  "JUICIO",
  "DEMANDA",
  "RECURSO",
  "QUEJOSO",
  "TERCERO INTERESADO",
  "AUTORIDAD RESPONSABLE",
  "ACTO RECLAMADO",
  "VS.",
];

function esEncabezadoLegal(linea: string): boolean {
  const upper = linea.toUpperCase();
  return LEGAL_HEADER_MARKERS.some((m) => upper.startsWith(m));
}

/** Separator lines made of dashes. */
function esSeparador(linea: string): boolean {
  const stripped = linea.replace(/[\s\-—–_=]/g, "");
  return stripped.length === 0 && linea.replace(/\s/g, "").length >= 4;
}

/** Lines that cite judicial precedents (tesis / jurisprudencia). */
function esBloqueTesis(linea: string): boolean {
  const lower = linea.toLowerCase();
  return (
    lower.includes("tesis:") ||
    lower.includes("jurisprudencia:") ||
    lower.includes("registro digital:") ||
    lower.includes("registro núm") ||
    lower.includes("registro num") ||
    // Quoted blocks of case law — starts and ends with quote marks
    (/^[""\u201C]/.test(linea) && /[""\u201D][\.\s]*$/.test(linea))
  );
}

/** Detect [NOTA:N] markers and return { cleanText, notes } */
interface FootnoteMarker {
  id: number;
  text: string;
}

function extraerNotas(linea: string): {
  cleanText: string;
  markers: FootnoteMarker[];
} {
  const markers: FootnoteMarker[] = [];
  let noteCounter = 0;

  // Pattern: [NOTA: some text here]
  const cleanText = linea.replace(
    /\[NOTA:\s*([^\]]+)\]/gi,
    (_match, noteText: string) => {
      noteCounter++;
      markers.push({ id: 0, text: noteText.trim() }); // id will be assigned later
      return "<<FNREF>>";
    },
  );

  return { cleanText, markers };
}

/**
 * Detect footnote-block lines at the end of the document.
 * Pattern: a line that starts with "---" (separator), followed by lines like
 * "1. text" or "¹ text", etc.
 */
function esInicioNotasPie(linea: string): boolean {
  return /^-{3,}\s*$/.test(linea);
}

function esLineaNotaPie(linea: string): boolean {
  return /^[¹²³⁴⁵⁶⁷⁸⁹⁰]+[\.\s]/.test(linea) || /^\d+[\.\)]\s/.test(linea);
}

// ---------------------------------------------------------------------------
// Paragraph builders
// ---------------------------------------------------------------------------

function crearParrafoEncabezado(texto: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: {
      before: 0,
      after: 0,
      line: LINE_DOUBLE,
      lineRule: LineRuleType.AUTO,
    },
    children: [
      new TextRun({
        text: texto,
        bold: true,
        font: FONT_BODY,
        size: SIZE_BODY,
      }),
    ],
  });
}

function crearParrafoCuerpo(
  children: (TextRun | FootnoteReferenceRun)[],
): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: {
      before: 0,
      after: 0,
      line: LINE_DOUBLE,
      lineRule: LineRuleType.AUTO,
    },
    children,
  });
}

function crearParrafoTesis(texto: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: {
      before: 0,
      after: 0,
      line: LINE_ONE_HALF,
      lineRule: LineRuleType.AUTO,
    },
    children: [
      new TextRun({
        text: texto,
        font: FONT_BODY,
        size: SIZE_BODY,
      }),
    ],
  });
}

function crearParrafoSeparador(texto: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: {
      before: 0,
      after: 0,
      line: LINE_DOUBLE,
      lineRule: LineRuleType.AUTO,
    },
    children: [
      new TextRun({
        text: texto,
        font: FONT_BODY,
        size: SIZE_BODY,
      }),
    ],
  });
}

function crearParrafoVacio(): Paragraph {
  return new Paragraph({
    spacing: {
      before: 0,
      after: 0,
      line: LINE_DOUBLE,
      lineRule: LineRuleType.AUTO,
    },
    children: [],
  });
}

function crearParrafoNotaPie(texto: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: {
      before: 0,
      after: 0,
      line: LINE_DOUBLE,
      lineRule: LineRuleType.AUTO,
    },
    children: [
      new TextRun({
        text: texto,
        font: FONT_FOOTNOTE,
        size: SIZE_FOOTNOTE,
      }),
    ],
  });
}

// ---------------------------------------------------------------------------
// Build text runs with optional inline footnote references
// ---------------------------------------------------------------------------

function crearRunsConNotas(
  texto: string,
  markers: FootnoteMarker[],
): (TextRun | FootnoteReferenceRun)[] {
  if (markers.length === 0) {
    return [
      new TextRun({
        text: texto,
        font: FONT_BODY,
        size: SIZE_BODY,
      }),
    ];
  }

  const parts = texto.split("<<FNREF>>");
  const runs: (TextRun | FootnoteReferenceRun)[] = [];

  for (let i = 0; i < parts.length; i++) {
    if (parts[i]) {
      runs.push(
        new TextRun({
          text: parts[i],
          font: FONT_BODY,
          size: SIZE_BODY,
        }),
      );
    }
    if (i < markers.length) {
      runs.push(new FootnoteReferenceRun(markers[i].id));
    }
  }

  return runs;
}

// ---------------------------------------------------------------------------
// Letra capitular — build runs for the proemio paragraph
// ---------------------------------------------------------------------------

function crearRunsConCapitular(
  texto: string,
): (TextRun | FootnoteReferenceRun)[] {
  if (texto.length === 0) {
    return [new TextRun({ text: "", font: FONT_BODY, size: SIZE_BODY })];
  }

  const primeraLetra = texto.charAt(0);
  const resto = texto.slice(1);

  return [
    new TextRun({
      text: primeraLetra,
      font: FONT_BODY,
      size: SIZE_DROPCAP,
      bold: true,
    }),
    new TextRun({
      text: resto,
      font: FONT_BODY,
      size: SIZE_BODY,
    }),
  ];
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export async function generarDocx(textoDocumento: string): Promise<Buffer> {
  const lineas = textoDocumento.split("\n");
  const paragraphs: Paragraph[] = [];

  // ------------------------------------------------------------------
  // First pass: collect all inline [NOTA:...] markers so we can build
  // the footnotes map up front (the Document constructor requires it).
  // ------------------------------------------------------------------
  interface PendingNote {
    lineIndex: number;
    markerIndex: number;
    text: string;
    id: number;
  }

  const pendingNotes: PendingNote[] = [];
  let footnoteId = 1;

  // We also collect cleaned lines so we don't have to parse twice.
  const lineasProcesadas: { clean: string; markers: FootnoteMarker[] }[] = [];

  for (let i = 0; i < lineas.length; i++) {
    const linea = lineas[i];
    const { cleanText, markers } = extraerNotas(linea);

    for (const m of markers) {
      m.id = footnoteId;
      pendingNotes.push({
        lineIndex: i,
        markerIndex: markers.indexOf(m),
        text: m.text,
        id: footnoteId,
      });
      footnoteId++;
    }

    lineasProcesadas.push({ clean: cleanText, markers });
  }

  // Build footnotes configuration object for Document
  const footnotesConfig: Record<
    number,
    { children: Paragraph[] }
  > = {};

  for (const note of pendingNotes) {
    footnotesConfig[note.id] = {
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: note.text,
              font: FONT_FOOTNOTE,
              size: SIZE_FOOTNOTE,
            }),
          ],
        }),
      ],
    };
  }

  // ------------------------------------------------------------------
  // Second pass: detect the proemio paragraph for the letra capitular.
  // The proemio is the first paragraph after one or more header lines
  // that starts with a regular letter (not all caps, not a number,
  // not a separator).
  // ------------------------------------------------------------------
  let proemioIndex = -1;
  let enSeccionEncabezados = false;

  for (let i = 0; i < lineasProcesadas.length; i++) {
    const trimmed = lineasProcesadas[i].clean.trim();

    if (!trimmed) continue;

    if (
      esEncabezado(trimmed) ||
      esEncabezadoLegal(trimmed) ||
      esSeparador(trimmed)
    ) {
      enSeccionEncabezados = true;
      continue;
    }

    // First non-header, non-empty line after header section
    if (enSeccionEncabezados) {
      // Must start with a regular letter (not a digit, not all caps)
      const primeraLetra = trimmed.charAt(0);
      if (/[A-ZÁÉÍÓÚÜÑa-záéíóúüñ]/.test(primeraLetra)) {
        proemioIndex = i;
      }
      break;
    }
  }

  // ------------------------------------------------------------------
  // Third pass: build paragraphs
  // ------------------------------------------------------------------
  let enBloqueNotasPie = false;

  for (let i = 0; i < lineasProcesadas.length; i++) {
    const { clean: lineaClean, markers } = lineasProcesadas[i];
    const trimmed = lineaClean.trim();

    // Empty lines
    if (!trimmed) {
      paragraphs.push(crearParrafoVacio());
      continue;
    }

    // Check if we've entered the footnotes block at the end
    if (esInicioNotasPie(trimmed) && !enBloqueNotasPie) {
      // Look ahead: if the next non-empty line is a footnote line, enter footnote mode
      let nextNonEmpty = "";
      for (let j = i + 1; j < lineasProcesadas.length; j++) {
        const t = lineasProcesadas[j].clean.trim();
        if (t) {
          nextNonEmpty = t;
          break;
        }
      }
      if (esLineaNotaPie(nextNonEmpty)) {
        enBloqueNotasPie = true;
        paragraphs.push(crearParrafoSeparador(trimmed));
        continue;
      }
    }

    if (enBloqueNotasPie) {
      paragraphs.push(crearParrafoNotaPie(trimmed));
      continue;
    }

    // Separator lines (dashes, etc.)
    if (esSeparador(trimmed)) {
      paragraphs.push(crearParrafoSeparador(trimmed));
      continue;
    }

    // Headers: all-caps lines or legal markers
    if (esEncabezado(trimmed) || esEncabezadoLegal(trimmed)) {
      paragraphs.push(crearParrafoEncabezado(trimmed));
      continue;
    }

    // Tesis / jurisprudencia blocks (1.5 spacing)
    if (esBloqueTesis(trimmed)) {
      paragraphs.push(crearParrafoTesis(trimmed));
      continue;
    }

    // Proemio paragraph with letra capitular
    if (i === proemioIndex) {
      if (markers.length > 0) {
        // With footnotes — apply drop cap to the first segment
        const parts = trimmed.split("<<FNREF>>");
        const runs: (TextRun | FootnoteReferenceRun)[] = [];

        // First part gets the drop cap
        if (parts[0] && parts[0].length > 0) {
          runs.push(
            new TextRun({
              text: parts[0].charAt(0),
              font: FONT_BODY,
              size: SIZE_DROPCAP,
              bold: true,
            }),
          );
          if (parts[0].length > 1) {
            runs.push(
              new TextRun({
                text: parts[0].slice(1),
                font: FONT_BODY,
                size: SIZE_BODY,
              }),
            );
          }
        }

        // Remaining parts and footnote refs
        for (let mi = 0; mi < markers.length; mi++) {
          runs.push(new FootnoteReferenceRun(markers[mi].id));
          if (mi + 1 < parts.length && parts[mi + 1]) {
            runs.push(
              new TextRun({
                text: parts[mi + 1],
                font: FONT_BODY,
                size: SIZE_BODY,
              }),
            );
          }
        }

        paragraphs.push(crearParrafoCuerpo(runs));
      } else {
        const runs = crearRunsConCapitular(trimmed);
        paragraphs.push(crearParrafoCuerpo(runs));
      }
      continue;
    }

    // Regular body paragraph (possibly with inline footnotes)
    const runs = crearRunsConNotas(trimmed, markers);
    paragraphs.push(crearParrafoCuerpo(runs));
  }

  // ------------------------------------------------------------------
  // Build the document
  // ------------------------------------------------------------------
  const doc = new Document({
    ...(Object.keys(footnotesConfig).length > 0
      ? { footnotes: footnotesConfig }
      : {}),
    sections: [
      {
        properties: {
          page: {
            size: {
              width: OFICIO_WIDTH,
              height: OFICIO_HEIGHT,
            },
            margin: {
              top: MARGIN_TOP,
              bottom: MARGIN_BOTTOM,
              left: MARGIN_LEFT,
              right: MARGIN_RIGHT,
            },
            pageNumbers: {
              start: 1,
              formatType: NumberFormat.DECIMAL,
            },
          },
        },
        children: paragraphs,
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: {
                  before: 0,
                  after: 0,
                },
                children: [
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: FONT_BODY,
                    size: SIZE_FOOTER,
                  }),
                ],
              }),
            ],
          }),
        },
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return Buffer.from(buffer);
}
