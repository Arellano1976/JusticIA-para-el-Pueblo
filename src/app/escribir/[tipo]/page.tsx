"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { SelectorEstado } from "@/components/SelectorEstado";
import { SelectorMunicipio } from "@/components/SelectorMunicipio";
import { VideoExplicativo } from "@/components/VideoExplicativo";
import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import Link from "next/link";

export default function EscribirTipoPage() {
  const params = useParams();
  const router = useRouter();
  const tipo = (params.tipo as string).replace(/-/g, "_");
  const [estadoSeleccionado, setEstadoSeleccionado] = useState("");
  const [municipioSeleccionado, setMunicipioSeleccionado] = useState("");
  const [errorEstado, setErrorEstado] = useState("");
  const [errorMunicipio, setErrorMunicipio] = useState("");
  const [cargando, setCargando] = useState(false);

  const escrito = CATALOGO_ESCRITOS.find((e) => e.id === tipo);

  if (!escrito || !escrito.disponible) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gris-900 mb-4">
          Documento no disponible
        </h1>
        <p className="text-gris-600 mb-8">
          Este tipo de documento aún no está disponible. Estamos trabajando para
          tenerlo listo pronto.
        </p>
        <Link href="/" className="text-azul-marino font-medium hover:underline">
          &larr; Volver al inicio
        </Link>
      </div>
    );
  }

  const precio = formatPrecioMXN(getPrecio(escrito.id));

  async function handleComenzar() {
    let hayError = false;
    if (!estadoSeleccionado) {
      setErrorEstado("Selecciona tu estado para continuar.");
      hayError = true;
    }
    if (!municipioSeleccionado) {
      setErrorMunicipio("Selecciona tu municipio para continuar.");
      hayError = true;
    }
    if (hayError) return;

    setCargando(true);
    try {
      const res = await fetch("/api/crear-documento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipoEscrito: tipo,
          estadoRepublica: estadoSeleccionado,
          municipio: municipioSeleccionado,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.documentoId) {
        setErrorEstado(data.error || "Error al iniciar tu documento. Intenta de nuevo.");
        setCargando(false);
        return;
      }
      router.push(`/pago/${data.documentoId}`);
    } catch {
      setErrorEstado("Error de conexión. Intenta de nuevo.");
      setCargando(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
      >
        &larr; Volver al inicio
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-6">
        {escrito.nombre}
      </h1>

      <VideoExplicativo videoId={escrito.videoId} titulo={escrito.nombre} />

      <div className="mt-8 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gris-900 mb-3">
            Qué vas a obtener:
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-gris-700">
              <span className="text-green-600 mt-0.5">&#10003;</span>
              Un documento legal listo para presentar en el juzgado
            </li>
            <li className="flex items-start gap-2 text-sm text-gris-700">
              <span className="text-green-600 mt-0.5">&#10003;</span>
              Formato correcto aceptado por los juzgados de tu estado
            </li>
            <li className="flex items-start gap-2 text-sm text-gris-700">
              <span className="text-green-600 mt-0.5">&#10003;</span>
              Archivo Word editable + PDF para imprimir
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-gris-700">
          <div className="flex items-center gap-2">
            <span className="text-lg">&#9201;</span>
            <span>Te tomará unos 10 minutos</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">&#128176;</span>
            <span>Precio: {precio}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">&#128196;</span>
            <span>Recibes Word + PDF</span>
          </div>
        </div>

        <div className="border-t border-gris-200 pt-6 space-y-4">
          <SelectorEstado
            value={estadoSeleccionado}
            onChange={(val) => {
              setEstadoSeleccionado(val);
              setMunicipioSeleccionado("");
              setErrorEstado("");
            }}
            error={errorEstado}
          />
          <SelectorMunicipio
            estadoId={estadoSeleccionado}
            value={municipioSeleccionado}
            onChange={(val) => {
              setMunicipioSeleccionado(val);
              setErrorMunicipio("");
            }}
            error={errorMunicipio}
          />
        </div>

        <Button
          variante="primario"
          tamano="lg"
          fullWidth
          onClick={handleComenzar}
          cargando={cargando}
        >
          Pagar y comenzar mi documento &rarr;
        </Button>
      </div>
    </div>
  );
}
