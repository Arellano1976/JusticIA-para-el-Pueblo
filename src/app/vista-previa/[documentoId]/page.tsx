"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { VistaPrevia } from "@/components/VistaPrevia";
import Link from "next/link";

interface DocumentoPreview {
  id: string;
  tipo_escrito: string;
  texto_generado: string;
  precio_cobrado: number;
  estado: string;
  guardadoEnBD?: boolean;
}

export default function VistaPreviaPage() {
  const params = useParams();
  const router = useRouter();
  const documentoId = params.documentoId as string;
  const [documento, setDocumento] = useState<DocumentoPreview | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarDocumento() {
      // First try localStorage (always available, even if DB failed)
      try {
        const cached = localStorage.getItem(`doc_${documentoId}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.texto_generado) {
            setDocumento(parsed);
            setCargando(false);

            // Also try to load from API in background (might have fresher data)
            try {
              const res = await fetch(`/api/generar-documento?id=${documentoId}`);
              if (res.ok) {
                const data = await res.json();
                if (data.texto_generado) {
                  setDocumento(data);
                }
              }
            } catch {
              // API failed but we already have localStorage data — no problem
            }
            return;
          }
        }
      } catch {
        // localStorage not available
      }

      // Fallback: try API directly
      try {
        const res = await fetch(`/api/generar-documento?id=${documentoId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.texto_generado) {
            setDocumento(data);
          }
        }
      } catch {
        // Both localStorage and API failed
      } finally {
        setCargando(false);
      }
    }
    cargarDocumento();
  }, [documentoId]);

  if (cargando) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gris-200 rounded w-64 mx-auto mb-4" />
          <div className="h-96 bg-gris-100 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!documento) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gris-900 mb-4">
          Documento no encontrado
        </h1>
        <p className="text-gris-600 mb-6">
          Es posible que el documento haya expirado o que haya un problema de conexión.
        </p>
        <Link href="/" className="text-azul-marino font-medium hover:underline">
          &larr; Volver al inicio y generar otro
        </Link>
      </div>
    );
  }

  const precioFormateado = documento.precio_cobrado
    ? `$${(documento.precio_cobrado / 100).toFixed(0)} MXN`
    : "";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8">
        <h1 className="text-xl font-bold text-green-900 mb-1">
          ¡Tu documento está listo!
        </h1>
        <p className="text-sm text-green-700">
          Esta es una vista previa. Para descargar el documento completo sin marca
          de agua, realiza el pago.
        </p>
      </div>

      <VistaPrevia textoDocumento={documento.texto_generado} />

      <div className="mt-8 bg-white border border-gris-200 rounded-xl p-6 text-center">
        <p className="text-gris-600 mb-4">
          Para descargar el documento completo sin marca de agua:
        </p>
        <Button
          variante="primario"
          tamano="lg"
          onClick={() => router.push(`/pago/${documentoId}`)}
        >
          {precioFormateado ? `Descargar por ${precioFormateado}` : "Descargar documento"} &rarr;
        </Button>
        <p className="text-xs text-gris-400 mt-3">
          Recibes archivo Word editable + PDF listo para imprimir
        </p>
      </div>
    </div>
  );
}
