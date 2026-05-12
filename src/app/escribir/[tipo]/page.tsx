"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { SelectorEstado } from "@/components/SelectorEstado";
import { SelectorMunicipio } from "@/components/SelectorMunicipio";
import { VideoExplicativo } from "@/components/VideoExplicativo";
import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import { BannerPromoMayo, usePromoMayo } from "@/components/BannerPromoMayo";
import Link from "next/link";

export default function EscribirTipoPage() {
  const params = useParams();
  const router = useRouter();
  const tipo = (params.tipo as string).replace(/-/g, "_");
  const [estadoSeleccionado, setEstadoSeleccionado] = useState("");
  const [municipioSeleccionado, setMunicipioSeleccionado] = useState("");
  const [errorEstado, setErrorEstado] = useState("");
  const [errorMunicipio, setErrorMunicipio] = useState("");
  const [botonVisible, setBotonVisible] = useState(true);
  const botonRef = useRef<HTMLDivElement>(null);
  const selectoresRef = useRef<HTMLDivElement>(null);

  // Banner promo — solo para denuncia-mp
  const esDenunciaMp = tipo === "denuncia_mp";
  const { promoActiva } = usePromoMayo();

  useEffect(() => {
    const el = botonRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setBotonVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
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

  function handleComenzar() {
    let hayError = false;
    if (!estadoSeleccionado) {
      setErrorEstado("Selecciona tu estado para continuar.");
      hayError = true;
    }
    if (!municipioSeleccionado) {
      setErrorMunicipio("Selecciona tu municipio para continuar.");
      hayError = true;
    }
    if (hayError) {
      selectoresRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    router.push(
      `/escribir/${params.tipo as string}/formulario?estado=${encodeURIComponent(estadoSeleccionado)}&municipio=${encodeURIComponent(municipioSeleccionado)}`
    );
  }

  const precioOriginal = getPrecio(escrito.id);
  const precioDescuento = formatPrecioMXN(Math.round(precioOriginal * 0.9 * 100) / 100);

  return (
    <>
      {esDenunciaMp && <BannerPromoMayo />}
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors py-3 -my-3 pr-4"
      >
        &larr; Volver al inicio
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-6">
        {escrito.nombre}
      </h1>

      {escrito.videoId && <VideoExplicativo videoId={escrito.videoId} titulo={escrito.nombre} />}

      <div className="mt-8 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gris-900 mb-3 underline">
            Qué vas a obtener:
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-[18px] text-gris-700">
              <span className="text-green-600 mt-0.5">&#10003;</span>
              Un documento legal listo para presentar en el juzgado
            </li>
            <li className="flex items-start gap-2 text-[18px] text-gris-700">
              <span className="text-green-600 mt-0.5">&#10003;</span>
              Formato correcto aceptado por los juzgados de tu estado
            </li>
            <li className="flex items-start gap-2 text-[18px] text-gris-700">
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
            {esDenunciaMp && promoActiva ? (
              <span>
                Precio:{" "}
                <span className="line-through text-gris-400">{precio}</span>{" "}
                <span className="font-semibold text-green-700">{precioDescuento} MXN</span>
              </span>
            ) : (
              <span>Precio: {precio}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">&#128196;</span>
            <span>Recibes Word + PDF</span>
          </div>
        </div>

        <div ref={selectoresRef} className="border-t border-gris-200 pt-6 space-y-4">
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

        <div ref={botonRef}>
          <Button
            variante="primario"
            tamano="lg"
            fullWidth
            onClick={handleComenzar}
          >
            Comenzar mi documento &rarr;
          </Button>
        </div>
      </div>

      {/* Sticky CTA — solo móvil, aparece cuando el botón original sale del viewport */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 md:hidden bg-azul-marino px-4 py-3 pb-safe transition-transform duration-300 ${
          botonVisible ? "translate-y-full pointer-events-none" : "translate-y-0"
        }`}
        aria-hidden={botonVisible}
      >
        <button
          type="button"
          onClick={handleComenzar}
          className="w-full bg-white text-azul-marino font-bold text-base py-3.5 rounded-xl hover:bg-white/90 active:scale-[0.98] transition-all"
        >
          Comenzar mi documento →
        </button>
      </div>
    </div>
    </>
  );
}
