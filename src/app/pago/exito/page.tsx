"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

function SiguientesPasos() {
  // Determine document type from URL to show correct instructions
  const searchParams = useSearchParams();
  const documentoId = searchParams.get("documento_id") || "";

  // We'll show generic instructions that cover all cases correctly
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-left mb-8">
      <h2 className="text-sm font-semibold text-blue-900 mb-2">¿Y ahora qué sigue?</h2>
      <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
        <li>Imprime el documento (de preferencia revísalo con un abogado)</li>
        <li>Llévalo a la autoridad correspondiente según tu escrito:
          <ul className="ml-6 mt-1 space-y-0.5 list-disc text-xs text-blue-700">
            <li>Denuncias/Querellas → Fiscalía o Ministerio Público de tu localidad</li>
            <li>Demandas/Contestaciones/Divorcios → Juzgado Civil o Familiar de tu estado</li>
            <li>Amparos indirectos → Juzgado de Distrito en la materia correspondiente (Penal, Civil, Laboral)</li>
          </ul>
        </li>
        <li>Presenta el original + 2 copias para acuse de recibo</li>
      </ol>
    </div>
  );
}

function PagoExitoContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const documentoId = searchParams.get("documento_id") || "";
  const sessionId = searchParams.get("session_id") || "";
  const [verificando, setVerificando] = useState(true);
  const [error, setError] = useState("");
  const [docInfo, setDocInfo] = useState<{ tipo_escrito: string; estado: string; estado_republica: string; texto_generado: string | null } | null>(null);

  useEffect(() => {
    async function verificarPago() {
      if (!documentoId || !sessionId) {
        setError("Datos de pago incompletos.");
        setVerificando(false);
        return;
      }

      try {
        const res = await fetch("/api/stripe/verificar-pago", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ documentoId, sessionId }),
        });

        if (res.ok) {
          // Fetch document info first so we have tipo_escrito for pixel events
          let tipoEscrito = "";
          try {
            const docRes = await fetch(`/api/generar-documento?id=${documentoId}`);
            if (docRes.ok) {
              const data = await docRes.json();
              setDocInfo(data);
              tipoEscrito = data.tipo_escrito || "";
            }
          } catch {
            // ignore — pixels will fire with default value
          }

          const precios: Record<string, number> = {
            denuncia_mp: 249, querella_penal: 249,
            pension_alimenticia: 499, divorcio_voluntario: 499,
            contestacion_demanda_civil: 899, amparo_indirecto_penal: 899,
          };
          const valor = precios[tipoEscrito] ?? 249;

          if (typeof window !== "undefined" && (window as any).ttq) {
            (window as any).ttq.track("CompletePayment", {
              content_type: "product",
              content_id: documentoId,
              currency: "MXN",
              value: valor,
            });
          }
          if (typeof window !== "undefined" && (window as any).fbq) {
            (window as any).fbq("track", "Purchase", {
              currency: "MXN",
              value: valor,
              content_type: "product",
              content_ids: [documentoId],
            });
          }
        } else {
          const data = await res.json();
          setError(data.error || "Error al verificar el pago.");
        }
      } catch {
        setError("Error de conexión al verificar el pago.");
      }

      setVerificando(false);
    }
    verificarPago();
  }, [documentoId, sessionId]);

  // After verification, check if document needs form or is ready to download
  useEffect(() => {
    if (verificando || !docInfo) return;

    // Si el documento no tiene texto generado aún → ir al formulario (flujo paga-primero)
    if (!docInfo.texto_generado) {
      const slug = docInfo.tipo_escrito.replace(/_/g, "-");
      const estadoParam = encodeURIComponent(docInfo.estado_republica || "");
      // _municipio fue guardado en datos_formulario al crear el borrador
      const municipioParam = encodeURIComponent(
        (docInfo as any).datos_formulario?._municipio || ""
      );
      router.replace(
        `/escribir/${slug}/formulario?documentoId=${documentoId}&estado=${estadoParam}&municipio=${municipioParam}`
      );
    }
    // Si ya tiene texto → mostrar pantalla de descarga (flujo clásico / admin)
  }, [verificando, docInfo, documentoId, router]);

  if (verificando) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="w-20 h-20 bg-gris-200 rounded-full mx-auto mb-6" />
          <div className="h-8 bg-gris-200 rounded w-48 mx-auto mb-4" />
          <div className="h-4 bg-gris-100 rounded w-64 mx-auto" />
        </div>
        <p className="text-gris-500 mt-4">Verificando tu pago...</p>
      </div>
    );
  }

  // If redirecting to formulario, show transitional message
  if (docInfo && !docInfo.texto_generado) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gris-900 mb-2">¡Pago exitoso!</h1>
        <p className="text-gris-600">Ahora vamos a generar tu documento. Redirigiendo al formulario...</p>
      </div>
    );
  }

  // Document already generated — show download links
  return (
    <div className="max-w-lg mx-auto px-4 py-8 md:py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-2">
        {error ? "Pago recibido" : "¡Pago exitoso!"}
      </h1>
      <p className="text-gris-600 mb-8">
        Tu documento está listo para descargar.
      </p>

      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-6">
          <p className="text-sm text-yellow-800">{error} Si el problema persiste, contacta soporte.</p>
        </div>
      )}

      <div className="space-y-3 mb-8">
        <a
          href={`/api/descargar/${documentoId}?formato=docx`}
          className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
        >
          Descargar Word (.docx)
        </a>
        <a
          href={`/api/descargar/${documentoId}?formato=pdf`}
          className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold text-lg hover:bg-azul-marino/5 transition-colors min-h-[56px]"
        >
          Descargar PDF
        </a>
      </div>

      <SiguientesPasos />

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
