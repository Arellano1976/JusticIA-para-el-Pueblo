"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";

const tiposPlazos = [
  { valor: "apelacion", etiqueta: "Apelación civil/familiar (10 días hábiles)" },
  { valor: "apelacion_penal", etiqueta: "Apelación penal — Auto de vinculación (5 días hábiles)" },
  { valor: "control_judicial", etiqueta: "Control judicial — Penal (10 días hábiles)" },
  { valor: "amparo", etiqueta: "Amparo indirecto (15 días hábiles)" },
  { valor: "contestacion", etiqueta: "Contestar una demanda (9 días hábiles)" },
  { valor: "revision", etiqueta: "Recurso de revisión (10 días hábiles)" },
  { valor: "queja", etiqueta: "Recurso de queja (5 días hábiles)" },
];

const diasPorTipo: Record<string, number> = {
  apelacion: 10,
  apelacion_penal: 5,
  control_judicial: 10,
  amparo: 15,
  contestacion: 9,
  revision: 10,
  queja: 5,
};

// Tipos de plazo donde la notificación surte efectos el mismo día
// (no se agrega un día extra para empezar a contar)
const surtEfectosMismoDia: Record<string, boolean> = {
  apelacion_penal: true,   // Pronunciada en audiencia, surte efectos al momento
  control_judicial: true,  // Pronunciada en audiencia penal
  amparo: false,           // Nota: si es electrónica, surte efectos el mismo día (se maneja abajo)
};

function esDiaHabil(fecha: Date): boolean {
  const dia = fecha.getDay();
  return dia !== 0 && dia !== 6;
}

function calcularVencimiento(inicio: Date, diasHabiles: number, efectosMismoDia: boolean): Date {
  const resultado = new Date(inicio);
  if (!efectosMismoDia) {
    // Regla general: el día siguiente al de la notificación empieza a correr el plazo
    resultado.setDate(resultado.getDate() + 1);
  }
  // Avanzar al primer día hábil si la fecha de inicio no lo es
  while (!esDiaHabil(resultado)) {
    resultado.setDate(resultado.getDate() + 1);
  }
  let diasContados = 0;
  while (diasContados < diasHabiles) {
    if (esDiaHabil(resultado)) {
      diasContados++;
    }
    if (diasContados < diasHabiles) {
      resultado.setDate(resultado.getDate() + 1);
    }
  }
  return resultado;
}

function formatearFecha(fecha: Date): string {
  return fecha.toLocaleDateString("es-MX", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function CalculadoraPlazos() {
  const [tipoPlazo, setTipoPlazo] = useState("");
  const [fechaNotificacion, setFechaNotificacion] = useState("");
  const [notificacionElectronica, setNotificacionElectronica] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);
  const [notaAdicional, setNotaAdicional] = useState<string | null>(null);

  const mostrarCheckboxElectronico = tipoPlazo === "amparo";

  function handleCalcular() {
    if (!tipoPlazo || !fechaNotificacion) return;

    const dias = diasPorTipo[tipoPlazo];
    const inicio = new Date(fechaNotificacion + "T12:00:00");

    // Determinar si surte efectos el mismo día
    let efectosMismoDia = surtEfectosMismoDia[tipoPlazo] || false;
    if (tipoPlazo === "amparo" && notificacionElectronica) {
      efectosMismoDia = true;
    }

    const vencimiento = calcularVencimiento(inicio, dias, efectosMismoDia);

    if (efectosMismoDia) {
      setResultado(
        `Tu plazo vence el ${formatearFecha(vencimiento)}. Tienes ${dias} días hábiles. La notificación surte efectos el mismo día.`
      );
      if (tipoPlazo === "apelacion_penal" || tipoPlazo === "control_judicial") {
        setNotaAdicional(
          "En materia penal, cuando la resolución se pronuncia en audiencia, la notificación surte sus efectos en ese mismo momento."
        );
      } else if (tipoPlazo === "amparo" && notificacionElectronica) {
        setNotaAdicional(
          "En materia de amparo, cuando la notificación se realiza vía electrónica, surte sus efectos el mismo día en que se practica."
        );
      } else {
        setNotaAdicional(null);
      }
    } else {
      setResultado(
        `Tu plazo vence el ${formatearFecha(vencimiento)}. Tienes ${dias} días hábiles a partir del día siguiente a tu notificación.`
      );
      setNotaAdicional(null);
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-white border border-gris-200 rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-gris-900 mb-1">
        Calculadora de plazos
      </h3>
      <p className="text-sm text-gris-500 mb-6">
        Calcula cuándo vence tu plazo para presentar un recurso.
      </p>

      <div className="space-y-4">
        <Select
          label="¿Qué plazo necesitas calcular?"
          opciones={tiposPlazos}
          placeholder="Selecciona el tipo de plazo"
          value={tipoPlazo}
          onChange={(e) => {
            setTipoPlazo(e.target.value);
            setResultado(null);
          }}
        />

        <Input
          type="date"
          label="¿Cuándo te notificaron?"
          textoAyuda="Fecha en que te entregaron el documento o resolución."
          value={fechaNotificacion}
          onChange={(e) => {
            setFechaNotificacion(e.target.value);
            setResultado(null);
          }}
        />

        {mostrarCheckboxElectronico && (
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={notificacionElectronica}
              onChange={(e) => {
                setNotificacionElectronica(e.target.checked);
                setResultado(null);
              }}
              className="mt-1 h-4 w-4 rounded border-gris-300 text-azul-marino focus:ring-azul-marino"
            />
            <span className="text-sm text-gris-700">
              La notificación fue electrónica (surte efectos el mismo día)
            </span>
          </label>
        )}

        <Button
          variante="primario"
          fullWidth
          onClick={handleCalcular}
          disabled={!tipoPlazo || !fechaNotificacion}
        >
          Calcular plazo
        </Button>

        {resultado && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800 font-medium">{resultado}</p>
            {notaAdicional && (
              <p className="text-xs text-blue-700 mt-2 font-medium">
                {notaAdicional}
              </p>
            )}
            <p className="text-xs text-blue-600 mt-2">
              Nota: Este cálculo no incluye días festivos oficiales. Consulta el
              calendario del poder judicial de tu estado.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
