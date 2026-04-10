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
  const [pasoActual, setPasoActual] = useState(0);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const campoActual = campos[pasoActual];
  const esUltimoPaso = pasoActual === campos.length - 1;

  function handleValor(valor: string) {
    setDatos((prev) => ({ ...prev, [campoActual.id]: valor }));
    setError("");
  }

  function handleSiguiente() {
    if (campoActual.requerido && !datos[campoActual.id]?.trim()) {
      setError("Nos faltó este dato — ¿nos lo puedes dar?");
      return;
    }
    if (esUltimoPaso) {
      onSubmit(datos);
    } else {
      setPasoActual((prev) => prev + 1);
      setError("");
    }
  }

  function handleAnterior() {
    if (pasoActual > 0) {
      setPasoActual((prev) => prev - 1);
      setError("");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && campoActual.tipo !== "textarea") {
      e.preventDefault();
      handleSiguiente();
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <ProgressBar
        pasoActual={pasoActual + 1}
        totalPasos={campos.length}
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
              value={datos[campoActual.id] || ""}
              onChange={(e) => handleValor(e.target.value)}
              error={error}
              required={campoActual.requerido}
            />
          ) : campoActual.tipo === "textarea" ? (
            <div className="w-full">
              <textarea
                value={datos[campoActual.id] || ""}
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
              value={datos[campoActual.id] || ""}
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
