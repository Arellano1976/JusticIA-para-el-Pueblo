"use client";

import { Suspense } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { FormularioWizard } from "@/components/FormularioWizard";
import { formularioDemandaAlimentos } from "@/config/formularios/demanda-alimentos";
import { formularioDenunciaMP } from "@/config/formularios/denuncia-mp";
import { formularioDivorcioVoluntario } from "@/config/formularios/divorcio-voluntario";
import { formularioQuerella } from "@/config/formularios/querella";
import { formularioContestacionDemanda } from "@/config/formularios/contestacion-demanda";
import { formularioPensionAdultoMayor } from "@/config/formularios/pension-adulto-mayor";
import { formularioGuardaCustodia } from "@/config/formularios/guarda-custodia";
import { formularioRecursoApelacion } from "@/config/formularios/recurso-apelacion";
import { formularioRecursoRevisionAmparo } from "@/config/formularios/recurso-revision-amparo";
import { formularioRecursoQueja } from "@/config/formularios/recurso-queja";
import { formularioAmparoIndirectoPenal } from "@/config/formularios/amparo-indirecto-penal";
import { formularioAmparoIndirectoFamiliar } from "@/config/formularios/amparo-indirecto-familiar";
import { formularioAmparoIndirectoLaboral } from "@/config/formularios/amparo-indirecto-laboral";
import type { CampoFormulario } from "@/types/formulario";
import Link from "next/link";

const formulariosMap: Record<string, CampoFormulario[]> = {
  // Módulo A — Ciudadanos
  demanda_alimentos: formularioDemandaAlimentos,
  denuncia_mp: formularioDenunciaMP,
  divorcio_voluntario: formularioDivorcioVoluntario,
  querella: formularioQuerella,
  contestacion_demanda: formularioContestacionDemanda,
  pension_adulto_mayor: formularioPensionAdultoMayor,
  guardia_custodia: formularioGuardaCustodia,
  // Módulo B — Abogados
  amparo_indirecto_penal: formularioAmparoIndirectoPenal,
  amparo_indirecto_familiar: formularioAmparoIndirectoFamiliar,
  amparo_indirecto_laboral: formularioAmparoIndirectoLaboral,
  recurso_apelacion: formularioRecursoApelacion,
  recurso_revision_amparo: formularioRecursoRevisionAmparo,
  queja: formularioRecursoQueja,
};

function FormularioContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const tipo = (params.tipo as string).replace(/-/g, "_");
  const estado = searchParams.get("estado") || "";
  const municipio = searchParams.get("municipio") || "";
  const [cargando, setCargando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");

  const campos = formulariosMap[tipo];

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
          municipio,
          datosFormulario: { ...datos, municipio },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorGeneral(
          result.error || "Hubo un problema al generar tu documento. Por favor intenta de nuevo."
        );
        setCargando(false);
        return;
      }

      // Store generated text in localStorage so vista-previa can show it
      // even if the database save failed
      if (result.textoGenerado) {
        try {
          localStorage.setItem(
            `doc_${result.documentoId}`,
            JSON.stringify({
              id: result.documentoId,
              tipo_escrito: tipo,
              texto_generado: result.textoGenerado,
              precio_cobrado: result.precioCobrado || 0,
              estado: "generado",
              guardadoEnBD: result.guardadoEnBD,
            })
          );
        } catch {
          // localStorage might be full or unavailable — continue anyway
        }
      }

      router.push(`/vista-previa/${result.documentoId}`);
    } catch {
      setErrorGeneral(
        "No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo."
      );
      setCargando(false);
    }
  }

  return (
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

      <FormularioWizard
        campos={campos}
        onSubmit={handleSubmit}
        cargando={cargando}
      />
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
