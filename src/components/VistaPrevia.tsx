"use client";

import { MarcaDeAgua } from "./MarcaDeAgua";

interface VistaPreviaProps {
  textoDocumento: string;
}

/**
 * Detecta si una linea es un titulo espaciado tipo "H E C H O S" o "D E R E C H O"
 */
function esTituloEspaciado(linea: string): boolean {
  const trimmed = linea.trim();
  // Patron: letras mayusculas separadas por espacios, al menos 3 letras
  return /^[A-ZÁÉÍÓÚÑ]\s+[A-ZÁÉÍÓÚÑ](\s+[A-ZÁÉÍÓÚÑ]){1,}(\s+[A-ZÁÉÍÓÚÑ])*\s*$/.test(trimmed)
    || /^[A-ZÁÉÍÓÚÑ]\s[A-ZÁÉÍÓÚÑ]\s[A-ZÁÉÍÓÚÑ]/.test(trimmed);
}

/**
 * Detecta si una linea parece ser parte del epigrafe (alineado a la derecha)
 * Las lineas que empiezan con muchos espacios o que contienen patrones de epigrafe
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
    trimmed.startsWith("asunto")
  );
}

/**
 * Convierte markdown basico a HTML con formato juridico:
 * - Epigrafe alineado a la derecha
 * - Titulos espaciados centrados
 * - **texto** → <strong>texto</strong>
 */
function markdownToHtml(texto: string): string {
  return texto
    .split("\n")
    .map((linea) => {
      // Headings markdown (fallback)
      if (linea.startsWith("### ")) {
        return `<p style="text-align:center;font-weight:bold;margin:20px 0 10px;letter-spacing:3px;">${linea.slice(4).toUpperCase()}</p>`;
      }
      if (linea.startsWith("## ")) {
        return `<p style="text-align:center;font-weight:bold;margin:20px 0 10px;letter-spacing:3px;">${linea.slice(3).toUpperCase()}</p>`;
      }
      if (linea.startsWith("# ")) {
        return `<p style="text-align:center;font-weight:bold;margin:24px 0 12px;letter-spacing:3px;">${linea.slice(2).toUpperCase()}</p>`;
      }

      // Horizontal rule — skip
      if (linea.trim() === "---" || linea.trim() === "___") {
        return "";
      }

      // Empty line
      if (linea.trim() === "") {
        return "<br />";
      }

      // Titulo espaciado (H E C H O S, D E R E C H O, etc.)
      if (esTituloEspaciado(linea)) {
        return `<p style="text-align:center;font-weight:normal;margin:28px 0 16px;letter-spacing:4px;font-size:12pt;">${linea.trim()}</p>`;
      }

      // Epigrafe (alineado a la derecha)
      if (esEpigrafe(linea)) {
        let html = linea.trim();
        html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        return `<p style="text-align:right;margin:2px 0;">${html}</p>`;
      }

      // Bold **text**
      let html = linea.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      // Italic *text*
      html = html.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>");
      // Underline __text__
      html = html.replace(/__(.+?)__/g, "<u>$1</u>");

      return `<p style="margin:0;text-indent:0;">${html}</p>`;
    })
    .join("");
}

export function VistaPrevia({ textoDocumento }: VistaPreviaProps) {
  const htmlContent = markdownToHtml(textoDocumento || "");

  return (
    <MarcaDeAgua>
      <div
        className="bg-white border border-gris-200 rounded-xl p-6 md:p-10 shadow-sm max-w-4xl mx-auto"
        style={{
          fontFamily: "Verdana, Geneva, sans-serif",
          fontSize: "11pt",
          lineHeight: "2",
          textAlign: "justify",
        }}
      >
        <div
          className="max-w-none"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </MarcaDeAgua>
  );
}
