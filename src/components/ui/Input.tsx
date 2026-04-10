"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  textoAyuda?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, textoAyuda, className = "", id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-gris-700 mb-1"
          >
            {label}
            {props.required && <span className="text-rojo-patrio ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3 rounded-xl border border-gris-300
            text-base text-gris-900 placeholder:text-gris-400
            focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino
            transition-colors duration-200
            disabled:bg-gris-100 disabled:cursor-not-allowed
            ${error ? "border-rojo-patrio focus:ring-rojo-patrio/20 focus:border-rojo-patrio" : ""}
            ${className}
          `}
          {...props}
        />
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

Input.displayName = "Input";
