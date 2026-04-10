"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

function PagoExitoContent() {
  const searchParams = useSearchParams();
  const documentoId = searchParams.get("documento_id") || "";

  return (
    <div className="max-w-lg mx-auto px-4 py-8 md:py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#16a34a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-2">
        ¡Pago exitoso!
      </h1>
      <p className="text-gris-600 mb-8">
        Tu documento está listo para descargar.
      </p>

      <div className="space-y-3 mb-8">
        <a
          href={`/api/descargar/${documentoId}?formato=docx`}
          className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Descargar Word (.docx)
        </a>
        <a
          href={`/api/descargar/${documentoId}?formato=pdf`}
          className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold text-lg hover:bg-azul-marino/5 transition-colors min-h-[56px]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Descargar PDF
        </a>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-left mb-8">
        <h2 className="text-sm font-semibold text-blue-900 mb-2">
          ¿Y ahora qué sigue?
        </h2>
        <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
          <li>Imprime el documento</li>
          <li>Llévalo al juzgado o fiscalía de tu localidad</li>
          <li>Presenta 2 copias + el original</li>
        </ol>
      </div>

      <p className="text-xs text-gris-500 mb-6">
        También te enviamos una copia a tu correo electrónico.
      </p>

      <Link href="/mis-documentos">
        <Button variante="ghost">Ver en &quot;Mis documentos&quot;</Button>
      </Link>
    </div>
  );
}

export default function PagoExitoPage() {
  return (
    <Suspense fallback={<div className="text-center py-16">Cargando...</div>}>
      <PagoExitoContent />
    </Suspense>
  );
}
