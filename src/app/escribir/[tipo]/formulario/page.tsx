"use client";

import { Suspense } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FormularioWizard } from "@/components/FormularioWizard";
import { formularioDemandaAlimentos } from "@/config/formularios/demanda-alimentos";
import { formularioDenunciaMP } from "@/config/formularios/denuncia-mp";
import { formularioDivorcioVoluntario } from "@/config/formularios/divorcio-voluntario";
import { formularioQuerella } from "@/config/formularios/querella";
import { formularioContestacionDemanda } from "@/config/formularios/contestacion-demanda";
import { formularioAmparoIndirectoPenal } from "@/config/formularios/amparo-indirecto-penal";
import { formularioAmparoIndirectoFamiliar } from "@/config/formularios/amparo-indirecto-familiar";
import { formularioAmparoIndirectoLaboral } from "@/config/formularios/amparo-indirecto-laboral";
import { UploadDemanda } from "@/components/UploadDemanda";
import { ProgresoGeneracion } from "@/components/ProgresoGeneracion";
import { getJuzgadoPenal } from "@/config/juzgados-penales";
import type { CampoFormulario } from "@/types/formulario";
import Link from "next/link";

const formulariosMap: Record<string, CampoFormulario[]> = {
  demanda_alimentos: formularioDemandaAlimentos,
  denuncia_mp: formularioDenunciaMP,
  divorcio_voluntario: formularioDivorcioVoluntario,
  querella: formularioQuerella,
  contestacion_demanda: formularioContestacionDemanda,
  amparo_indirecto_penal: formularioAmparoIndirectoPenal,
  amparo_indirecto_familiar: formularioAmparoIndirectoFamiliar,
  amparo_indirecto_laboral: formularioAmparoIndirectoLaboral,
};

function FormularioContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const tipo = (params.tipo as string).replace(/-/g, "_");
  const estado = searchParams.get("estado") || "";
  const municipio = searchParams.get("municipio") || "";
  const documentoId = searchParams.get("documentoId") || "";
  const [cargando, setCargando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [modoUpload, setModoUpload] = useState(tipo === "contestacion_demanda");
  const [datosPreCargados, setDatosPreCargados] = useState<Record<string, string> | null>(null);
  const [verificandoPago, setVerificandoPago] = useState(true); // Always verify on load
  const [pagado, setPagado] = useState(false); // Always start as false — require confirmed payment

  // Pay-first enforcement: documentoId is mandatory to access the form
  useEffect(() => {
    if (!documentoId) {
      // No documentoId = direct URL access without paying — redirect to payment page
      router.replace(`/escribir/${params.tipo as string}`);
      return;
    }
    async function checkPayment() {
      try {
        const res = await fetch(`/api/generar-documento?id=${documentoId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.estado === "pagado" || data.estado === "descargado") {
            setPagado(true);
          } else {
            // Not paid yet (borrador, generado, etc.) — send back to payment page
            router.replace(`/pago/${documentoId}`);
            return;
          }
        } else {
          // Document not found — redirect to home
          router.replace("/");
          return;
        }
      } catch {
        // Network error — redirect to home rather than allowing free access
        router.replace("/");
        return;
      }
      setVerificandoPago(false);
    }
    checkPayment();
  }, [documentoId, params.tipo, router]);

  let campos = formulariosMap[tipo];

  // For amparo indirecto penal, inject dynamic juzgado info based on state
  if (tipo === "amparo_indirecto_penal" && campos && estado) {
    const juzgado = getJuzgadoPenal(estado);
    campos = campos.map((campo) => {
      if (campo.id === "autoridades_responsables") {
        return {
          ...campo,
          textoAyuda: `Según la Ley Orgánica del Poder Judicial de tu estado, la denominación correcta es: "${juzgado.denominacion}". Escribe las autoridades responsables, una por línea (hasta 50). Incluye al juez que giró la orden y al Ministerio Público que la solicitó.`,
          placeholder: `Ejemplo:\n1. ${juzgado.ejemplo}\n2. Agente del Ministerio Público adscrito a la Fiscalía del Estado.\n3. Director del Centro de Reinserción Social.`,
        };
      }
      return campo;
    });
  }

  if (!campos) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gris-900 mb-4">
          Formulario no disponible
        </h1>
        <Link
          href="/"
          className="text-azul-marino font-medium hover:underline"
        >
          &larr; Volver al inicio
        </Link>
      </div>
    );
  }

  async function handleSubmit(datos: Record<string, string>) {
    setCargando(true);
    setErrorGeneral("");

    try {
      const response = await fetch("/api/generar-documento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipoEscrito: tipo,
          estadoRepublica: estado,
          // Incluir municipio para que el AI lo use al determinar la autoridad competente
          datosFormulario: municipio ? { municipio, ...datos } : datos,
          ...(documentoId ? { documentoId } : {}),
        }),
      });

      if (response.status === 401) {
        const currentPath = window.location.pathname + window.location.search;
        router.push(`/auth/login?redirect=${encodeURIComponent(currentPath)}`);
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al generar el documento");
      }

      const result = await response.json();

      // Flujo paga-primero: documento ya estaba pagado, ir a pantalla de descarga.
      // Flujo clásico: ir a vista previa con marca de agua.
      if (documentoId && pagado) {
        router.push(`/pago/exito?documento_id=${result.documentoId || documentoId}&session_id=ya_generado`);
      } else {
        router.push(`/vista-previa/${result.documentoId}`);
      }
    } catch {
      setErrorGeneral(
        "Hubo un problema al generar tu documento. Por favor intenta de nuevo."
      );
      setCargando(false);
    }
  }

  if (verificandoPago) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="h-6 bg-gris-200 rounded w-48 mx-auto mb-4" />
          <div className="h-4 bg-gris-100 rounded w-64 mx-auto" />
        </div>
        <p className="text-gris-500 mt-4">Verificando tu pago...</p>
      </div>
    );
  }

  return (
    <div>
      <ProgresoGeneracion activo={cargando} />
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <Link
        href={`/escribir/${(params.tipo as string)}`}
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
      >
        &larr; Volver
      </Link>

      {errorGeneral && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-red-800">{errorGeneral}</p>
        </div>
      )}

      {modoUpload && tipo === "contestacion_demanda" ? (
        <UploadDemanda
          onAnalisisCompleto={(analisis, datos) => {
            // Generate document directly with the analyzed data
            // Add puntos_controvertidos to the datos
            const datosCompletos = {
              ...datos,
              puntos_controvertidos: analisis.puntos_controvertidos?.join("\n") || "",
              pretensiones_actor: analisis.pretensiones || "",
              fundamentos_actor: analisis.fundamentos_legales || "",
            };
            handleSubmit(datosCompletos);
          }}
          onOmitir={() => setModoUpload(false)}
        />
      ) : (
        <FormularioWizard
          campos={campos}
          onSubmit={handleSubmit}
          cargando={cargando}
        />
      )}
      </div>
    </div>
  );
}

export default function FormularioPage() {
  return (
    <Suspense fallback={<div className="text-center py-16">Cargando formulario...</div>}>
      <FormularioContent />
    </Suspense>
  );
}
