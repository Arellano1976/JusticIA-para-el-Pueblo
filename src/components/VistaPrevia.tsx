"use client";

import { MarcaDeAgua } from "./MarcaDeAgua";

interface VistaPreviaProps {
  textoDocumento: string;
}

export function VistaPrevia({ textoDocumento }: VistaPreviaProps) {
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
          className="prose prose-sm max-w-none"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {textoDocumento}
        </div>
      </div>
    </MarcaDeAgua>
  );
}
