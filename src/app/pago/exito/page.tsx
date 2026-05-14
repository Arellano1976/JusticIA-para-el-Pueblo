"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

function SiguientesPasos() {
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

type Fase = "verificando" | "generando" | "listo" | "error";

type DocInfo = {
  id: string;
  tipo_escrito: string;
  estado: string;
  estado_republica: string;
  texto_generado: string | null;
  datos_formulario: Record<string, string> | null;
};

function PagoExitoContent() {
  const searchParams = useSearchParams();
  const documentoId = searchParams.get("documento_id") || "";
  const sessionId = searchParams.get("session_id") || "";
  const [fase, setFase] = useState<Fase>("verificando");
  const [error, setError] = useState("");
  const [docInfo, setDocInfo] = useState<DocInfo | null>(null);

  useEffect(() => {
    if (!documentoId || !sessionId) {
      setError("Datos de pago incompletos.");
      setFase("error");
      return;
    }

    async function procesar() {
      try {
        // ── 1. Verificar pago con Stripe ─────────────────────────────────────
        const verRes = await fetch("/api/stripe/verificar-pago", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ documentoId, sessionId }),
        });

        if (!verRes.ok) {
          const verData = await verRes.json().catch(() => ({}));
          setError(verData.error || "Error al verificar el pago.");
          setFase("error");
          return;
        }

        // ── 2. Obtener info del documento ────────────────────────────────────
        const docRes = await fetch(`/api/generar-documento?id=${documentoId}`);
        if (!docRes.ok) {
          setError("No se pudo obtener la información del documento.");
          setFase("error");
          return;
        }
        const data: DocInfo = await docRes.json();

        // Pixel events
        const tipoEscrito = data.tipo_escrito || "";
        const precios: Record<string, number> = {
          denuncia_mp: 498, querella_penal: 498,
          pension_alimenticia: 998, divorcio_voluntario: 998,
          contestacion_demanda_civil: 1798, amparo_indirecto_penal: 1798,
        };
        const valor = precios[tipoEscrito] ?? 498;
        if (typeof window !== "undefined" && (window as any).ttq) {
          (window as any).ttq.track("CompletePayment", {
            content_type: "product", content_id: documentoId, currency: "MXN", value: valor,
          });
        }
        if (typeof window !== "undefined" && (window as any).fbq) {
          (window as any).fbq("track", "Purchase", {
            currency: "MXN", value: valor, content_type: "product", content_ids: [documentoId],
          });
        }

        // ── 3. Generar documento si aún no existe ────────────────────────────
        if (!data.texto_generado) {
          setFase("generando");

          const genRes = await fetch("/api/generar-documento", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tipoEscrito: data.tipo_escrito,
              estadoRepublica: data.estado_republica,
              datosFormulario: data.datos_formulario || {},
              documentoId,
            }),
          });

          if (!genRes.ok) {
            const genData = await genRes.json().catch(() => ({}));
            setError(genData.error || "Error al generar el documento.");
            setFase("error");
            return;
          }

          // Refrescar info para tener texto_generado actualizado
          const updatedRes = await fetch(`/api/generar-documento?id=${documentoId}`);
          if (updatedRes.ok) {
            setDocInfo(await updatedRes.json());
          }
        } else {
          setDocInfo(data);
        }

        setFase("listo");
      } catch {
        setError("Error de conexión. Por favor recarga la página.");
        setFase("error");
      }
    }

    procesar();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentoId, sessionId]);

  // ── Pantalla: verificando pago ──────────────────────────────────────────────
  if (fase === "verificando") {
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

  // ── Pantalla: generando documento ──────────────────────────────────────────
  if (fase === "generando") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gris-900 mb-2">¡Pago exitoso!</h1>
        <p className="text-gris-600 mb-6">Generando tu documento con inteligencia artificial...</p>
        <div className="flex justify-center">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-azul-marino animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-gris-400 mt-4">Esto puede tomar entre 2 y 3 minutos.</p>
        <p className="text-xs text-gris-500 mt-1 font-medium">Favor de no cerrar esta página.</p>
      </div>
    );
  }

  // ── Pantalla: error ────────────────────────────────────────────────────────
  if (fase === "error") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gris-900 mb-2">Pago recibido</h1>
        <p className="text-gris-600 mb-4">
          Tu pago fue procesado correctamente, pero hubo un problema al generar el documento.
        </p>
        {error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-6">
            <p className="text-sm text-yellow-800">{error}</p>
          </div>
        )}
        <p className="text-sm text-gris-500 mb-6">
          Por favor recarga la página para intentar nuevamente, o contacta soporte con el ID: <code className="text-xs bg-gris-100 px-1 py-0.5 rounded">{documentoId}</code>
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl bg-azul-marino text-white font-semibold hover:bg-azul-marino/90 transition-colors"
        >
          Reintentar
        </button>
      </div>
    );
  }

  // ── Pantalla: listo — mostrar descarga ─────────────────────────────────────
  return (
    <div className="max-w-lg mx-auto px-4 py-8 md:py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-2">
        ¡Tu documento está listo!
      </h1>
      <p className="text-gris-600 mb-8">
        Descárgalo en el formato que prefieras.
      </p>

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
