"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface AnalisisDemanda {
  nombre_actor: string;
  nombre_demandado: string;
  numero_expediente: string;
  juzgado: string;
  tipo_juicio: string;
  tipo_demanda: string;
  fecha_radicacion: string;
  plazo_contestacion: string;
  resumen_demanda: string;
  pretensiones: string;
  hechos_relevantes: string;
  fundamentos_legales: string;
  medidas_provisionales: string;
  puntos_controvertidos: string[];
  sugerencias_excepciones: string[];
  pruebas_necesarias: string[];
}

interface UploadDemandaProps {
  onAnalisisCompleto: (analisis: AnalisisDemanda, datos: Record<string, string>) => void;
  onOmitir: () => void;
}

type Paso = "upload" | "analisis" | "datos";

const FORMATOS_ACEPTADOS = ".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp";
const MAX_ARCHIVOS = 20;
const MAX_TAMANO_MB = 20;

export function UploadDemanda({ onAnalisisCompleto, onOmitir }: UploadDemandaProps) {
  const [paso, setPaso] = useState<Paso>("upload");
  const [archivos, setArchivos] = useState<File[]>([]);
  const [arrastrando, setArrastrando] = useState(false);
  const [analizando, setAnalizando] = useState(false);
  const [generando, setGenerando] = useState(false);
  const [error, setError] = useState("");
  const [analisis, setAnalisis] = useState<AnalisisDemanda | null>(null);

  // Datos del usuario (paso 3)
  const [nombreDemandado, setNombreDemandado] = useState("");
  const [domicilio, setDomicilio] = useState("");
  const [pruebasUsuario, setPruebasUsuario] = useState("");
  const [excepcionesUsuario, setExcepcionesUsuario] = useState("");
  const [observaciones, setObservaciones] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  function validarArchivo(file: File): string | null {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const extensionesValidas = ["pdf", "doc", "docx", "jpg", "jpeg", "png", "webp"];
    if (!extensionesValidas.includes(ext)) {
      return `"${file.name}" no es un formato soportado. Acepta: Word, PDF, JPG, PNG.`;
    }
    if (file.size > MAX_TAMANO_MB * 1024 * 1024) {
      return `"${file.name}" excede el tamaño máximo de ${MAX_TAMANO_MB}MB.`;
    }
    return null;
  }

  function agregarArchivos(nuevos: FileList | File[]) {
    setError("");
    const lista = Array.from(nuevos);

    // Validar cada archivo
    for (const f of lista) {
      const err = validarArchivo(f);
      if (err) {
        setError(err);
        return;
      }
    }

    // Validar cantidad total
    const total = archivos.length + lista.length;
    if (total > MAX_ARCHIVOS) {
      setError(`Máximo ${MAX_ARCHIVOS} archivos. Ya tienes ${archivos.length}.`);
      return;
    }

    // Evitar duplicados por nombre+tamaño
    const existentes = new Set(archivos.map((f) => `${f.name}_${f.size}`));
    const sinDuplicados = lista.filter((f) => !existentes.has(`${f.name}_${f.size}`));

    setArchivos((prev) => [...prev, ...sinDuplicados]);
  }

  function eliminarArchivo(index: number) {
    setArchivos((prev) => prev.filter((_, i) => i !== index));
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setArrastrando(false);
    if (e.dataTransfer.files.length > 0) {
      agregarArchivos(e.dataTransfer.files);
    }
  }

  function iconoArchivo(nombre: string): string {
    const ext = nombre.split(".").pop()?.toLowerCase() ?? "";
    if (ext === "pdf") return "\u{1F4D1}";
    if (["doc", "docx"].includes(ext)) return "\u{1F4DD}";
    if (["jpg", "jpeg", "png", "webp"].includes(ext)) return "\u{1F5BC}";
    return "\u{1F4C4}";
  }

  async function handleAnalizar() {
    if (archivos.length === 0) return;
    setAnalizando(true);
    setError("");

    try {
      const formData = new FormData();
      for (const archivo of archivos) {
        formData.append("archivos", archivo);
      }

      const res = await fetch("/api/analizar-demanda", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Error al analizar");
      }

      const data = await res.json();
      setAnalisis(data.analisis);
      if (data.analisis.nombre_demandado) {
        setNombreDemandado(data.analisis.nombre_demandado);
      }
      setPaso("analisis");
    } catch (err: any) {
      setError(err.message || "Error al analizar los documentos.");
    } finally {
      setAnalizando(false);
    }
  }

  function handleGenerar() {
    if (!analisis || !nombreDemandado.trim()) {
      setError("El nombre del demandado es obligatorio.");
      return;
    }

    setGenerando(true);
    setError("");

    const datos: Record<string, string> = {
      nombre_demandado: nombreDemandado.trim(),
      nombre_actor: analisis.nombre_actor || "",
      numero_expediente: analisis.numero_expediente || "",
      juzgado: analisis.juzgado || "",
      tipo_juicio: analisis.tipo_juicio || "",
      tipo_demanda: analisis.tipo_demanda || "civil",
      fecha_radicacion: analisis.fecha_radicacion || "",
      plazo_contestacion: analisis.plazo_contestacion || "",
      medidas_provisionales: analisis.medidas_provisionales || "",
      domicilio_demandado: domicilio.trim(),
      hechos_contestados: analisis.hechos_relevantes || "",
      excepciones: excepcionesUsuario.trim() || analisis.sugerencias_excepciones?.join("\n") || "",
      pruebas: pruebasUsuario.trim() || analisis.pruebas_necesarias?.join("\n") || "",
      puntos_controvertidos: analisis.puntos_controvertidos?.join("\n") || "",
      pretensiones_actor: analisis.pretensiones || "",
      fundamentos_actor: analisis.fundamentos_legales || "",
      observaciones_adicionales: observaciones.trim(),
    };

    onAnalisisCompleto(analisis, datos);
  }

  const tamanoTotal = archivos.reduce((sum, f) => sum + f.size, 0);

  // ─── PASO 1: Upload ────────────────────────────────────
  if (paso === "upload") {
    return (
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gris-900 mb-2">
            Sube los documentos del expediente
          </h2>
          <p className="text-sm text-gris-600">
            Sube la demanda que te llegó y, si lo tienes, el acuerdo donde el juzgado admitió la demanda (acuerdo de radicación).
            Puedes subir hasta {MAX_ARCHIVOS} archivos.
          </p>
        </div>

        {/* Guía de documentos */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
          <h3 className="text-sm font-bold text-blue-900">Documentos recomendados:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-blue-800">
            <div className="flex items-start gap-2">
              <span className="text-blue-500 mt-0.5 font-bold">1.</span>
              <div>
                <p className="font-medium">La demanda</p>
                <p className="text-xs text-blue-600">El escrito que presentó el actor en tu contra</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-500 mt-0.5 font-bold">2.</span>
              <div>
                <p className="font-medium">Acuerdo de radicación</p>
                <p className="text-xs text-blue-600">El auto donde el juez admitió la demanda y te dio plazo para contestar</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-blue-600 mt-1">
            Tambi&eacute;n puedes subir notificaciones, anexos u otros documentos del expediente.
          </p>
        </div>

        {/* Zona de arrastrar/soltar */}
        <div
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors
            ${arrastrando ? "border-azul-marino bg-azul-marino/5" : "border-gris-300 hover:border-azul-marino/50"}
            ${archivos.length > 0 ? "bg-green-50/50 border-green-300/50" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }}
          onDragLeave={() => setArrastrando(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept={FORMATOS_ACEPTADOS}
            multiple
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                agregarArchivos(e.target.files);
              }
              // Reset input para permitir re-seleccionar el mismo archivo
              e.target.value = "";
            }}
            className="hidden"
          />
          <div className="text-4xl mb-3">{archivos.length > 0 ? "\u{2795}" : "\u{1F4E4}"}</div>
          <p className="font-medium text-gris-700">
            {archivos.length > 0
              ? "Haz clic o arrastra para agregar más archivos"
              : "Arrastra tus archivos aquí o haz clic para seleccionar"}
          </p>
          <p className="text-xs text-gris-500 mt-2">
            Word (.docx), PDF, JPG o PNG &mdash; máximo {MAX_TAMANO_MB}MB por archivo
          </p>
        </div>

        {/* Lista de archivos subidos */}
        {archivos.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gris-700">
                {archivos.length} archivo{archivos.length !== 1 ? "s" : ""} seleccionado{archivos.length !== 1 ? "s" : ""}
              </p>
              <p className="text-xs text-gris-500">
                {(tamanoTotal / 1024 / 1024).toFixed(1)} MB total
              </p>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {archivos.map((archivo, i) => (
                <div
                  key={`${archivo.name}_${archivo.size}_${i}`}
                  className="flex items-center gap-3 bg-white border border-gris-200 rounded-xl px-4 py-2.5 group"
                >
                  <span className="text-lg flex-shrink-0">{iconoArchivo(archivo.name)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gris-900 truncate">{archivo.name}</p>
                    <p className="text-xs text-gris-500">{(archivo.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      eliminarArchivo(i);
                    }}
                    className="text-gris-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50"
                    title="Quitar archivo"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="flex gap-3">
          <Button variante="outline" tamano="lg" onClick={onOmitir} className="flex-1">
            Llenar manualmente
          </Button>
          <Button
            variante="primario"
            tamano="lg"
            onClick={handleAnalizar}
            cargando={analizando}
            className="flex-1"
            disabled={archivos.length === 0}
          >
            {analizando ? "Analizando..." : `Analizar ${archivos.length > 1 ? `${archivos.length} documentos` : "documento"}`}
          </Button>
        </div>
      </div>
    );
  }

  // ─── PASO 2: Resultados del análisis ───────────────────
  if (paso === "analisis" && analisis) {
    return (
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-bold text-green-900 mb-1">Expediente analizado</h3>
          <p className="text-sm text-green-700">{analisis.resumen_demanda}</p>
        </div>

        <div className="bg-white border border-gris-200 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-gris-900 text-sm">Datos extraídos del expediente</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gris-500 text-xs">Actor (quien demanda):</span>
              <p className="font-medium">{analisis.nombre_actor || "No especificado"}</p>
            </div>
            <div>
              <span className="text-gris-500 text-xs">Demandado:</span>
              <p className="font-medium">{analisis.nombre_demandado || "No especificado"}</p>
            </div>
            <div>
              <span className="text-gris-500 text-xs">No. Expediente:</span>
              <p className="font-medium">{analisis.numero_expediente || "No especificado"}</p>
            </div>
            <div>
              <span className="text-gris-500 text-xs">Tipo de juicio:</span>
              <p className="font-medium">{analisis.tipo_juicio || "No especificado"}</p>
            </div>
          </div>

          {/* Juzgado destacado */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <span className="text-xs text-amber-700 font-medium">Juzgado que radicó el asunto:</span>
            <p className="font-semibold text-amber-900 text-sm mt-0.5">
              {analisis.juzgado || "No identificado \u2014 se buscará la autoridad competente"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gris-500 text-xs">Fecha de radicación:</span>
              <p className="font-medium">{analisis.fecha_radicacion || "No especificado"}</p>
            </div>
            <div>
              <span className="text-gris-500 text-xs">Plazo para contestar:</span>
              <p className="font-medium text-red-700">{analisis.plazo_contestacion || "No especificado"}</p>
            </div>
          </div>

          {analisis.medidas_provisionales && analisis.medidas_provisionales !== "No especificado" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <span className="text-xs text-red-700 font-medium">Medidas provisionales decretadas:</span>
              <p className="text-sm text-red-800 mt-0.5">{analisis.medidas_provisionales}</p>
            </div>
          )}
        </div>

        {analisis.puntos_controvertidos?.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h3 className="font-bold text-amber-900 mb-3">Puntos controvertidos identificados</h3>
            <p className="text-xs text-amber-700 mb-3">Estos son los puntos que se recomienda atacar en la contestación:</p>
            <ul className="space-y-2">
              {analisis.puntos_controvertidos.map((punto, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="font-bold text-amber-600 mt-0.5">{i + 1}.</span>
                  {punto}
                </li>
              ))}
            </ul>
          </div>
        )}

        {analisis.sugerencias_excepciones?.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <h3 className="font-bold text-blue-900 mb-3">Excepciones sugeridas</h3>
            <ul className="space-y-1">
              {analisis.sugerencias_excepciones.map((exc, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                  <span className="text-blue-500">{"\u2713"}</span>{exc}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-3">
          <Button variante="outline" tamano="lg" onClick={() => { setPaso("upload"); setAnalisis(null); setArchivos([]); }} className="flex-1">
            Subir otros archivos
          </Button>
          <Button variante="primario" tamano="lg" onClick={() => setPaso("datos")} className="flex-1">
            Continuar con mis datos
          </Button>
        </div>
      </div>
    );
  }

  // ─── PASO 3: Datos del demandado ───────────────────────
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-gris-900 mb-1">Tus datos para la contestación</h2>
        <p className="text-sm text-gris-600">Ahora necesitamos algunos datos tuyos para completar el escrito.</p>
      </div>

      {/* Resumen del juzgado si se identificó */}
      {analisis?.juzgado && analisis.juzgado !== "No especificado" && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-3">
          <p className="text-xs text-green-700">Tu contestación se dirigirá a:</p>
          <p className="text-sm font-semibold text-green-900">{analisis.juzgado}</p>
          {analisis.numero_expediente && analisis.numero_expediente !== "No especificado" && (
            <p className="text-xs text-green-700 mt-0.5">Expediente: {analisis.numero_expediente}</p>
          )}
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gris-700 mb-1.5">
            Tu nombre completo (quien contesta la demanda) *
          </label>
          <Input
            type="text"
            value={nombreDemandado}
            onChange={(e) => setNombreDemandado(e.target.value)}
            placeholder="Tu nombre tal como aparece en tu identificación"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gris-700 mb-1.5">
            Tu domicilio para recibir notificaciones
          </label>
          <Input
            type="text"
            value={domicilio}
            onChange={(e) => setDomicilio(e.target.value)}
            placeholder="Calle, número, colonia, municipio, estado"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gris-700 mb-1.5">
            ¿Qué pruebas tienes para tu defensa?
          </label>
          <p className="text-xs text-gris-500 mb-2">
            Describe los documentos, testigos o evidencias con los que cuentas. Ejemplo: recibos de pago, contratos, fotografías, testigos.
          </p>
          <textarea
            value={pruebasUsuario}
            onChange={(e) => setPruebasUsuario(e.target.value)}
            placeholder="Ej: Tengo recibos de pago de los últimos 6 meses, un contrato firmado por ambas partes, y 2 testigos que presenciaron los hechos."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-gris-300 text-base text-gris-900 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino transition-colors duration-200 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gris-700 mb-1.5">
            ¿Hay alguna excepción que quieras oponer?
          </label>
          <p className="text-xs text-gris-500 mb-2">
            Si no estás seguro, déjalo en blanco y usaremos las excepciones que identificamos en el análisis.
          </p>
          <textarea
            value={excepcionesUsuario}
            onChange={(e) => setExcepcionesUsuario(e.target.value)}
            placeholder="Ej: Prescripción de la acción, falta de legitimación del actor, oscuridad en la demanda..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gris-300 text-base text-gris-900 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino transition-colors duration-200 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gris-700 mb-1.5">
            ¿Algo más que quieras agregar?
          </label>
          <textarea
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
            placeholder="Cualquier información adicional que consideres relevante para tu defensa..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gris-300 text-base text-gris-900 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino transition-colors duration-200 resize-none"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <div className="flex gap-3">
        <Button variante="outline" tamano="lg" onClick={() => setPaso("analisis")} className="flex-1">
          &larr; Volver al análisis
        </Button>
        <Button variante="primario" tamano="lg" onClick={handleGenerar} cargando={generando} className="flex-1">
          {generando ? "Generando contestación..." : "Generar mi contestación"}
        </Button>
      </div>
    </div>
  );
}
