"use client";

import { SelectHTMLAttributes, forwardRef } from "react";

interface Opcion {
  valor: string;
  etiqueta: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  textoAyuda?: string;
  opciones: Opcion[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, textoAyuda, opciones, placeholder, className = "", id, ...props },
    ref
  ) => {
    const selectId = id || props.name;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-gris-700 mb-1"
          >
            {label}
            {props.required && <span className="text-rojo-patrio ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`
            w-full px-4 py-3 rounded-xl border border-gris-300
            text-base text-gris-900 bg-white
            focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino
            transition-colors duration-200
            disabled:bg-gris-100 disabled:cursor-not-allowed
            appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:24px] bg-[right_12px_center] bg-no-repeat pr-12
            ${error ? "border-rojo-patrio focus:ring-rojo-patrio/20 focus:border-rojo-patrio" : ""}
            ${className}
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.etiqueta}
            </option>
          ))}
        </select>
        {textoAyuda && !error && (
          <p className="mt-1.5 text-sm text-gris-500">{textoAyuda}</p>
        )}
        {error && (
          <p className="mt-1.5 text-sm text-rojo-patrio">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
