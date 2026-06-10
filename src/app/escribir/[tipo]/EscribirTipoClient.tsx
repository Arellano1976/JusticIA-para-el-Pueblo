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
import { ServiceSchema } from "@/components/ServiceSchema";
import Link from "next/link";

export default function EscribirTipoClient() {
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

  // Toast state
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [shakeEstado, setShakeEstado] = useState(false);
  const [shakeMunicipio, setShakeMunicipio] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeEstadoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeMunicipioTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  function mostrarToast(msg: string, campo: "estado" | "municipio") {
    // Limpiar timers previos
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (shakeEstadoTimerRef.current) clearTimeout(shakeEstadoTimerRef.current);
    if (shakeMunicipioTimerRef.current) clearTimeout(shakeMunicipioTimerRef.current);

    setToastMsg(msg);
    setToastVisible(true);
    setShakeEstado(false);
    setShakeMunicipio(false);

    // Re-trigger shake en el siguiente tick para que React detecte el cambio
    requestAnimationFrame(() => {
      if (campo === "estado") {
        setShakeEstado(true);
        shakeEstadoTimerRef.current = setTimeout(() => setShakeEstado(false), 2000);
      } else {
        setShakeMunicipio(true);
        shakeMunicipioTimerRef.current = setTimeout(() => setShakeMunicipio(false), 2000);
      }
    });

    toastTimerRef.current = setTimeout(() => setToastVisible(false), 3000);
  }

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
      setErrorMunicipio("Selecciona tu municipio para continuar.");
      hayError = true;
      mostrarToast("⚠️ Selecciona tu Estado para continuar", "estado");
    } else if (!municipioSeleccionado) {
      setErrorMunicipio("Selecciona tu municipio para continuar.");
      hayError = true;
      mostrarToast("⚠️ Selecciona tu Municipio para continuar", "municipio");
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

  // Clases de ring para resaltar el selector con error
  const ringEstado = shakeEstado
    ? "ring-2 ring-red-400 rounded-lg"
    : "";
  const ringMunicipio = shakeMunicipio
    ? "ring-2 ring-red-400 rounded-lg"
    : "";

  // Estilo inline del shake — se aplica solo mientras shakeXxx es true
  const shakeStyle: React.CSSProperties = {
    animation: "shake-selector 0.45s ease-in-out",
  };

  const serviceSchemaMap: Record<string, { nombre: string; descripcion: string; serviceType: string }> = {
    demanda_alimentos: {
      nombre: "Demanda de Pensión Alimenticia",
      descripcion: "Genera tu demanda de pensión alimenticia en México asistida por inteligencia artificial y validada por abogado titulado. Documento listo para presentar ante el juez de lo familiar.",
      serviceType: "Derecho Familiar",
    },
    amparo_indirecto_penal: {
      nombre: "Generación de Amparo",
      descripcion: "Redacta tu demanda de amparo en México asistido por inteligencia artificial y revisado por abogado titulado. Cobertura nacional para amparo indirecto y directo.",
      serviceType: "Derecho Constitucional / Amparo",
    },
  };
  const schemaInfo = serviceSchemaMap[tipo];

  return (
    <>
      {schemaInfo && (
        <ServiceSchema
          tipoEscrito={tipo}
          nombre={schemaInfo.nombre}
          descripcion={schemaInfo.descripcion}
          serviceType={schemaInfo.serviceType}
          ruta={`/escribir/${(params.tipo as string)}`}
        />
      )}
      {/* Keyframes — shake selector + pulse WhatsApp */}
      <style>{`
        @keyframes shake-selector {
          0%, 100% { transform: translateX(0); }
          15%       { transform: translateX(-7px); }
          30%       { transform: translateX(7px); }
          45%       { transform: translateX(-5px); }
          60%       { transform: translateX(5px); }
          75%       { transform: translateX(-3px); }
          90%       { transform: translateX(3px); }
        }
        @keyframes wa-pulse {
          0%, 100% { box-shadow: 0 4px 16px rgba(37,211,102,0.45), 0 0 0 0 rgba(37,211,102,0.7); }
          50%       { box-shadow: 0 4px 16px rgba(37,211,102,0.45), 0 0 0 12px rgba(37,211,102,0); }
        }
      `}</style>

      {/* Botón flotante WhatsApp — solo amparo IMSS, esquina superior derecha */}
      {tipo === "amparo_indirecto_penal" && (
        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "523311018309"}?text=${encodeURIComponent("Hola, necesito ayuda con un Amparo contra el IMSS por negativa de atención médica. ¿Me pueden orientar?")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          style={{
            position: "fixed",
            top: "72px",
            right: "16px",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "#25D366",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 80,
            textDecoration: "none",
            animation: "wa-pulse 3s infinite",
            transition: "transform 0.2s",
            boxShadow: "0 4px 16px rgba(37,211,102,0.45)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          onTouchStart={(e) => (e.currentTarget.style.transform = "scale(0.93)")}
          onTouchEnd={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <svg viewBox="0 0 24 24" fill="white" width="24" height="24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      )}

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
              {tipo === "amparo_indirecto_penal" && (
                <li className="flex items-start gap-2 text-[18px] text-gris-700">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    Atención Médica <strong>INMEDIATA</strong>{" "}
                    <span className="text-sm font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
                      máximo 6 horas — GARANTIZADO*
                    </span>
                  </span>
                </li>
              )}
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

          {tipo === "amparo_indirecto_penal" && (
            <p className="text-xs text-gris-400 -mt-2">
              * Tiempo a partir de la Presentación de la Demanda de Amparo en el Juzgado de Distrito.
            </p>
          )}

          <div ref={selectoresRef} className="border-t border-gris-200 pt-6 space-y-4">
            {/* Selector Estado con shake + ring */}
            <div
              className={ringEstado}
              style={shakeEstado ? shakeStyle : {}}
            >
              <SelectorEstado
                value={estadoSeleccionado}
                onChange={(val) => {
                  setEstadoSeleccionado(val);
                  setMunicipioSeleccionado("");
                  setErrorEstado("");
                }}
                error={errorEstado}
              />
            </div>

            {/* Selector Municipio con shake + ring */}
            <div
              className={ringMunicipio}
              style={shakeMunicipio ? shakeStyle : {}}
            >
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
          </div>

          {/* Botón principal con toast anclado encima */}
          <div ref={botonRef} className="relative">
            {/* Toast — sobre el botón principal */}
            <div
              className={`absolute bottom-full left-0 right-0 mb-2 transition-opacity duration-500 pointer-events-none ${
                toastVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="rounded-xl shadow-md px-4 py-3 text-sm font-semibold text-center"
                style={{ backgroundColor: "#FEE2E2", color: "#991B1B" }}
              >
                {toastMsg}
              </div>
            </div>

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

        {/* Toast sobre sticky CTA (solo móvil, solo cuando el sticky está visible) */}
        <div
          className={`fixed left-4 right-4 z-[60] md:hidden transition-opacity duration-500 pointer-events-none ${
            !botonVisible && toastVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ bottom: "76px" }}
        >
          <div
            className="rounded-xl shadow-md px-4 py-3 text-sm font-semibold text-center"
            style={{ backgroundColor: "#FEE2E2", color: "#991B1B" }}
          >
            {toastMsg}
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
