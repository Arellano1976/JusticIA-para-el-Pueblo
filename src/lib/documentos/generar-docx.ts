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

export async function generarDocx(textoDocumento: string): Promise<Buffer> {
  const lineas = textoDocumento.split("\n");
  const paragraphs: Paragraph[] = [];

  for (const linea of lineas) {
    const lineaTrimmed = linea.trim();

    if (!lineaTrimmed) {
      paragraphs.push(new Paragraph({ text: "" }));
      continue;
    }

    // Detect headers (lines in all caps or starting with specific patterns)
    const esEncabezado =
      lineaTrimmed === lineaTrimmed.toUpperCase() &&
      lineaTrimmed.length > 5 &&
      lineaTrimmed.length < 200;

    if (esEncabezado) {
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: {
            before: 240,
            after: 120,
            line: 480,
            lineRule: LineRuleType.AUTO,
          },
          children: [
            new TextRun({
              text: lineaTrimmed,
              bold: true,
              font: "Verdana",
              size: 22, // 11pt
            }),
          ],
        })
      );
    } else {
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: {
            line: 480, // Double spacing
            lineRule: LineRuleType.AUTO,
          },
          children: [
            new TextRun({
              text: lineaTrimmed,
              font: "Verdana",
              size: 22, // 11pt
            }),
          ],
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: OFICIO_WIDTH,
              height: OFICIO_HEIGHT,
              orientation: undefined, // Portrait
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
