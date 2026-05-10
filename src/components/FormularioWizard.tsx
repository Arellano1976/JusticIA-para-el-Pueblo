"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { CampoFormulario } from "@/types/formulario";

interface FormularioWizardProps {
  campos: CampoFormulario[];
  onSubmit: (datos: Record<string, string>) => void;
  cargando?: boolean;
}

export function FormularioWizard({
  campos,
  onSubmit,
  cargando = false,
}: FormularioWizardProps) {
  const [avisoAceptado, setAvisoAceptado] = useState(false);
  const [pasoActual, setPasoActual] = useState(0);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const campoActual = campos[pasoActual];

  /** Devuelve true si un campo debe mostrarse según su condición dependeDe */
  function campoCumpleCondicion(campo: CampoFormulario, datosActuales: Record<string, string>): boolean {
    if (!campo.dependeDe) return true;
    return datosActuales[campo.dependeDe.campo] === campo.dependeDe.valor;
  }

  /** Encuentra el siguiente índice visible a partir de un índice dado */
  function siguienteIndiceVisible(desde: number, datosActuales: Record<string, string>): number {
    let idx = desde + 1;
    while (idx < campos.length && !campoCumpleCondicion(campos[idx], datosActuales)) {
      idx++;
    }
    return idx;
  }

  /** Encuentra el anterior índice visible a partir de un índice dado */
  function anteriorIndiceVisible(desde: number, datosActuales: Record<string, string>): number {
    let idx = desde - 1;
    while (idx >= 0 && !campoCumpleCondicion(campos[idx], datosActuales)) {
      idx--;
    }
    return idx;
  }

  const esUltimoPaso = siguienteIndiceVisible(pasoActual, datos) >= campos.length;

  // Pre-fill with valorPredefinido if available and no user data yet
  const valorActual = datos[campoActual.id] ?? campoActual.valorPredefinido ?? "";

  function handleValor(valor: string) {
    setDatos((prev) => ({ ...prev, [campoActual.id]: valor }));
    setError("");
  }

  function handleSiguiente() {
    // Save valorPredefinido if user hasn't typed anything
    const valorFinal = datos[campoActual.id] ?? campoActual.valorPredefinido ?? "";
    if (valorFinal && !datos[campoActual.id]) {
      setDatos((prev) => ({ ...prev, [campoActual.id]: valorFinal }));
    }

    if (campoActual.requerido && !valorFinal.trim()) {
      setError("Nos faltó este dato — ¿nos lo puedes dar?");
      return;
    }

    const datosActualizados = { ...datos, [campoActual.id]: valorFinal };

    if (esUltimoPaso) {
      // Make sure all predefined values are saved
      const datosFinales = { ...datosActualizados };
      campos.forEach((c) => {
        if (c.valorPredefinido && !datosFinales[c.id]) {
          datosFinales[c.id] = c.valorPredefinido;
        }
      });
      onSubmit(datosFinales);
    } else {
      const siguiente = siguienteIndiceVisible(pasoActual, datosActualizados);
      setDatos(datosActualizados);
      setPasoActual(siguiente);
      setError("");
    }
  }

  function handleAnterior() {
    const anterior = anteriorIndiceVisible(pasoActual, datos);
    if (anterior >= 0) {
      setPasoActual(anterior);
      setError("");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && campoActual.tipo !== "textarea") {
      e.preventDefault();
      handleSiguiente();
    }
  }

  if (!avisoAceptado) {
    return (
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#D97706"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-amber-900">
              Aviso importante antes de continuar
            </h2>
          </div>

          <div className="space-y-4 mb-6">
            <p className="text-sm text-amber-800 leading-relaxed">
              El documento que estás a punto de generar es elaborado por{" "}
              <strong>Inteligencia Artificial</strong>. Si bien nuestro sistema
              está diseñado para producir documentos con el formato y contenido
              legal correcto, <strong>te recomendamos que el documento sea
              revisado por un abogado con cédula profesional</strong> antes de
              presentarlo ante cualquier autoridad.
            </p>

            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>JusticIA para el Pueblo no se hace responsable</strong> del
              uso que se le dé a los documentos generados ni de las
              consecuencias legales que pudieran derivarse de su presentación sin
              la debida revisión profesional. Al continuar, aceptas que
              comprendes esta recomendación.
            </p>

            <div className="bg-white/60 rounded-xl p-4 border border-amber-200">
              <p className="text-sm text-amber-900 font-medium mb-1">
                ¿Sabías que puedes solicitar que un abogado revise tu documento?
              </p>
              <p className="text-xs text-amber-700">
                Por solo $30 MXN por página, un abogado titulado con cédula
                profesional revisará y corregirá tu documento. También ofrecemos
                asesoría virtual por $200 MXN (45 minutos).
              </p>
            </div>
          </div>

          <Button
            variante="primario"
            tamano="lg"
            fullWidth
            onClick={() => setAvisoAceptado(true)}
          >
            Entendido, quiero continuar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <ProgressBar
        pasoActual={campos.slice(0, pasoActual + 1).filter((c) => campoCumpleCondicion(c, datos)).length}
        totalPasos={campos.filter((c) => campoCumpleCondicion(c, datos)).length}
        className="mb-8"
      />

      <div className="min-h-[280px] flex flex-col" onKeyDown={handleKeyDown}>
        <h2 className="text-xl md:text-2xl font-semibold text-gris-900 mb-2">
          {campoActual.pregunta}
        </h2>

        {campoActual.textoAyuda && (
          <p className="text-sm text-gris-500 mb-6 flex items-start gap-2">
            <span className="text-lg leading-none">💡</span>
            {campoActual.textoAyuda}
          </p>
        )}

        <div className="flex-1 mb-6">
          {campoActual.tipo === "select" && campoActual.opciones ? (
            <Select
              opciones={campoActual.opciones}
              placeholder={campoActual.placeholder || "Selecciona una opción"}
              value={valorActual}
              onChange={(e) => handleValor(e.target.value)}
              error={error}
              required={campoActual.requerido}
            />
          ) : campoActual.tipo === "textarea" ? (
            <div className="w-full">
              <textarea
                value={valorActual}
                onChange={(e) => handleValor(e.target.value)}
                placeholder={campoActual.placeholder}
                rows={5}
                required={campoActual.requerido}
                className={`
                  w-full px-4 py-3 rounded-xl border border-gris-300
                  text-base text-gris-900 placeholder:text-gris-400
                  focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino
                  transition-colors duration-200 resize-none
                  ${error ? "border-rojo-patrio focus:ring-rojo-patrio/20 focus:border-rojo-patrio" : ""}
                `}
              />
              {error && (
                <p className="mt-1.5 text-sm text-rojo-patrio">{error}</p>
              )}
            </div>
          ) : (
            <Input
              type={
                campoActual.tipo === "texto"
                  ? "text"
                  : campoActual.tipo === "fecha"
                    ? "date"
                    : campoActual.tipo === "numero"
                      ? "number"
                      : campoActual.tipo
              }
              value={valorActual}
              onChange={(e) => handleValor(e.target.value)}
              placeholder={campoActual.placeholder}
              required={campoActual.requerido}
              error={error}
            />
          )}
        </div>

        <div className="flex gap-3">
          {pasoActual > 0 && (
            <Button
              variante="outline"
              onClick={handleAnterior}
              tamano="lg"
              className="flex-1"
            >
              &larr; Anterior
            </Button>
          )}
          <Button
            variante="primario"
            onClick={handleSiguiente}
            tamano="lg"
            cargando={cargando && esUltimoPaso}
            className="flex-1"
          >
            {esUltimoPaso ? "Generar mi documento" : "Siguiente →"}
          </Button>
        </div>
      </div>
    </div>
  );
}
