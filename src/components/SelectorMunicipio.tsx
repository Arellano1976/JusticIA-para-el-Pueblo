"use client";

import { useState, useRef, useEffect } from "react";
import { MUNICIPIOS_POR_ESTADO } from "@/config/municipios";

interface SelectorMunicipioProps {
  estadoId: string;
  value: string;
  onChange: (municipio: string) => void;
  error?: string;
  className?: string;
}

export function SelectorMunicipio({
  estadoId,
  value,
  onChange,
  error,
  className,
}: SelectorMunicipioProps) {
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  const municipios = MUNICIPIOS_POR_ESTADO[estadoId] || [];
  const filtrados = busqueda
    ? municipios.filter((m) =>
        m.toLowerCase().includes(busqueda.toLowerCase())
      )
    : municipios;

  useEffect(() => {
    setBusqueda(value);
  }, [value]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!estadoId) {
    return (
      <div className="w-full">
        <label className="block text-sm font-medium text-gris-700 mb-1">
          ¿En qué municipio o ciudad vives?
          <span className="text-rojo-patrio ml-1">*</span>
        </label>
        <input
          disabled
          placeholder="Primero selecciona tu estado"
          className="w-full px-4 py-3 rounded-xl border border-gris-300 bg-gris-100 text-gris-400 cursor-not-allowed"
        />
      </div>
    );
  }

  return (
    <div className={`w-full relative ${className || ""}`} ref={containerRef}>
      <label className="block text-sm font-medium text-gris-700 mb-1">
        ¿En qué municipio o ciudad vives?
        <span className="text-rojo-patrio ml-1">*</span>
      </label>
      <p className="text-sm text-gris-500 mb-1.5">
        Necesitamos tu municipio para dirigir el documento a la autoridad correcta.
      </p>
      <input
        type="text"
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setAbierto(true);
          if (!e.target.value) onChange("");
        }}
        onFocus={() => setAbierto(true)}
        placeholder="Escribe tu municipio..."
        className={`
          w-full px-4 py-3 rounded-xl border border-gris-300
          text-base text-gris-900 placeholder:text-gris-400
          focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino
          transition-colors duration-200
          ${error ? "border-rojo-patrio focus:ring-rojo-patrio/20 focus:border-rojo-patrio" : ""}
        `}
      />

      {abierto && filtrados.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gris-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
          {filtrados.slice(0, 50).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                onChange(m);
                setBusqueda(m);
                setAbierto(false);
              }}
              className="w-full text-left px-4 py-2.5 text-sm text-gris-700 hover:bg-azul-marino/5 hover:text-azul-marino transition-colors"
            >
              {m}
            </button>
          ))}
          {filtrados.length > 50 && (
            <div className="px-4 py-2 text-xs text-gris-400">
              Escribe más letras para filtrar ({filtrados.length} resultados)
            </div>
          )}
        </div>
      )}

      {abierto && busqueda && filtrados.length === 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gris-200 rounded-xl shadow-lg p-4">
          <p className="text-sm text-gris-500">
            No encontramos &quot;{busqueda}&quot;. Puedes escribir el nombre manualmente.
          </p>
          <button
            type="button"
            onClick={() => {
              onChange(busqueda);
              setAbierto(false);
            }}
            className="mt-2 text-sm text-azul-marino font-medium hover:underline"
          >
            Usar &quot;{busqueda}&quot; como municipio
          </button>
        </div>
      )}

      {error && (
        <p className="mt-1.5 text-sm text-rojo-patrio">{error}</p>
      )}
    </div>
  );
}
