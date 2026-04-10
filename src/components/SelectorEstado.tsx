"use client";

import { Select } from "@/components/ui/Select";
import { ESTADOS_MEXICO } from "@/config/estados-mexico";

interface SelectorEstadoProps {
  value: string;
  onChange: (estado: string) => void;
  error?: string;
  className?: string;
}

const opcionesEstados = ESTADOS_MEXICO.map((estado) => ({
  valor: estado.id,
  etiqueta: estado.nombre,
}));

export function SelectorEstado({
  value,
  onChange,
  error,
  className,
}: SelectorEstadoProps) {
  return (
    <Select
      label="¿En qué estado de la República vives?"
      textoAyuda="Necesitamos saberlo para dirigir tu documento a la autoridad correcta de tu estado."
      placeholder="Selecciona tu estado"
      opciones={opcionesEstados}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      error={error}
      className={className}
    />
  );
}
