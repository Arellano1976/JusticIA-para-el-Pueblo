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
import { IMSS_HOSPITALES_POR_ESTADO, SERVICIOS_MEDICOS_IMSS } from "@/config/imss-unidades";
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
  // documentoId presente cuando el usuario vuelve tras pagar (flujo paga-primero)
  const documentoIdPagado = searchParams.get("documentoId") || "";
  const [cargando, setCargando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [modoUpload, setModoUpload] = useState(tipo === "contestacion_demanda");
  const [esAdmin, setEsAdmin] = useState(false);

  // Detectar si el usuario es administrador para usar flujo directo (sin pago)
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data?.usuario?.esAdmin) setEsAdmin(true);
      })
      .catch(() => {/* ignorar errores de red */});
  }, []);

  let campos = formulariosMap[tipo];

  // Para amparo IMSS: inyectar hospitales del estado y lista de servicios médicos
  if (tipo === "amparo_indirecto_penal" && campos && estado) {
    const hospitalesDelEstado = IMSS_HOSPITALES_POR_ESTADO[estado] ?? [];
    const opcionesHospitales = [
      ...hospitalesDelEstado.map((h) => ({ valor: h, etiqueta: h })),
      { valor: "otra_unidad", etiqueta: "Otra unidad (escríbela en el siguiente campo)" },
    ];
    const opcionesServicios = SERVICIOS_MEDICOS_IMSS.map((s) => ({ valor: s, etiqueta: s }));

    campos = campos.map((campo) => {
      if (campo.id === "unidad_imss") {
        return { ...campo, opciones: opcionesHospitales };
      }
      if (campo.id === "servicio_medico") {
        return { ...campo, opciones: opcionesServicios };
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
      const datosConMunicipio = municipio ? { _municipio: municipio, ...datos } : datos;

      // ── Flujo paga-primero: usuario ya pagó, ahora genera el documento ──────
      // documentoIdPagado viene en la URL cuando /pago/exito redirige aquí
      if (documentoIdPagado) {
        const genRes = await fetch("/api/generar-documento", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipoEscrito: tipo,
            estadoRepublica: estado,
            datosFormulario: datosConMunicipio,
            documentoId: documentoIdPagado,
          }),
        });

        if (genRes.status === 401) {
          const currentPath = window.location.pathname + window.location.search;
          router.push(`/auth/login?redirect=${encodeURIComponent(currentPath)}`);
          return;
        }

        if (!genRes.ok) {
          const errorData = await genRes.json().catch(() => ({}));
          throw new Error(errorData.error || "Error al generar el documento");
        }

        // Redirigir a pago/exito donde puede descargar (session_id especial ya_generado)
        router.push(`/pago/exito?documento_id=${documentoIdPagado}&session_id=ya_generado`);
        return;
      }

      // ── Flujo administrador: generar directamente sin pago ─────────────────
      if (esAdmin) {
        const genRes = await fetch("/api/generar-documento", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipoEscrito: tipo,
            estadoRepublica: estado,
            datosFormulario: datosConMunicipio,
          }),
        });

        if (genRes.status === 401) {
          const currentPath = window.location.pathname + window.location.search;
          router.push(`/auth/login?redirect=${encodeURIComponent(currentPath)}`);
          return;
        }

        if (!genRes.ok) {
          const errorData = await genRes.json().catch(() => ({}));
          throw new Error(errorData.error || "Error al generar el documento");
        }

        const { documentoId: nuevoDocumentoId } = await genRes.json();
        router.push(`/vista-previa/${nuevoDocumentoId}`);
        return;
      }

      // ── Flujo normal: crear borrador → redirigir a pago ────────────────────
      const crearRes = await fetch("/api/crear-documento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipoEscrito: tipo,
          estadoRepublica: estado,
          municipio: municipio,
          datosFormulario: datos,
        }),
      });

      if (crearRes.status === 401) {
        const currentPath = window.location.pathname + window.location.search;
        router.push(`/auth/login?redirect=${encodeURIComponent(currentPath)}`);
        return;
      }

      if (!crearRes.ok) {
        const errorData = await crearRes.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al preparar tu documento");
      }

      const { documentoId: nuevoDocumentoId } = await crearRes.json();

      // Redirigir a pago — tras el pago, /pago/exito redirige aquí con ?documentoId=
      router.push(`/pago/${nuevoDocumentoId}`);
    } catch (err) {
      setErrorGeneral(
        err instanceof Error ? err.message : "Hubo un problema. Por favor intenta de nuevo."
      );
      setCargando(false);
    }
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
