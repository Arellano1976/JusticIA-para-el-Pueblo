"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function PerfilPage() {
  const [guardado, setGuardado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const [form, setForm] = useState({
    nombre: "Lic. María Fernanda García Ruiz",
    email: "mfgarcia@garciaasociados.mx",
    despacho: "García & Asociados",
    logoUrl: "",
    usuario_portal_judicial: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setGuardado(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    // Simulate save
    setTimeout(() => {
      setCargando(false);
      setGuardado(true);
    }, 800);
  }

  const inputClasses =
    "w-full px-4 py-3 border border-gris-200 rounded-xl text-sm text-gris-800 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/30 focus:border-azul-marino transition-colors";

  return (
    <div className="p-6 md:p-8 lg:p-10 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="flex items-center justify-center w-10 h-10 rounded-xl border border-gris-200 hover:bg-gris-50 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gris-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-azul-marino">
            Configurar perfil
          </h1>
          <p className="text-sm text-gris-500">
            Actualiza tu información profesional
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <Card>
          <CardHeader>
            <h2 className="text-lg font-bold text-azul-marino">
              Información personal
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-medium text-gris-700 mb-1"
              >
                Nombre completo
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={form.nombre}
                onChange={handleChange}
                className={inputClasses}
                placeholder="Lic. Nombre Apellido"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gris-700 mb-1"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={inputClasses}
                placeholder="correo@ejemplo.mx"
              />
            </div>

            <div>
              <label
                htmlFor="despacho"
                className="block text-sm font-medium text-gris-700 mb-1"
              >
                Nombre del despacho
              </label>
              <input
                id="despacho"
                name="despacho"
                type="text"
                value={form.despacho}
                onChange={handleChange}
                className={inputClasses}
                placeholder="Nombre del despacho o firma legal"
              />
            </div>

            <div>
              <label
                htmlFor="logoUrl"
                className="block text-sm font-medium text-gris-700 mb-1"
              >
                URL del logo del despacho
              </label>
              <input
                id="logoUrl"
                name="logoUrl"
                type="url"
                value={form.logoUrl}
                onChange={handleChange}
                className={inputClasses}
                placeholder="https://ejemplo.com/logo.png"
              />
              <p className="text-xs text-gris-400 mt-1">
                Se mostrará en los encabezados de tus documentos generados.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Portal judicial */}
        <Card className="border-dorado border-2">
          <CardHeader>
            <h2 className="text-lg font-bold text-azul-marino">
              Portal de Servicios en Línea del Poder Judicial
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-dorado/10 rounded-xl">
              <p className="text-xs text-gris-700 leading-relaxed">
                Si proporcionas tu usuario del Portal de Servicios en Línea del
                Poder Judicial de la Federación, este dato se incluirá
                automáticamente en los encabezados de los documentos generados.
                Esto facilita la presentación electrónica de escritos y
                promociones.
              </p>
            </div>

            <div>
              <label
                htmlFor="usuario_portal_judicial"
                className="block text-sm font-medium text-gris-700 mb-1"
              >
                Usuario del Portal de Servicios en Línea del Poder Judicial
              </label>
              <input
                id="usuario_portal_judicial"
                name="usuario_portal_judicial"
                type="text"
                value={form.usuario_portal_judicial}
                onChange={handleChange}
                className={inputClasses}
                placeholder="Tu usuario del portal (opcional)"
              />
            </div>
          </CardContent>
        </Card>

        {/* Save */}
        <div className="flex items-center gap-4">
          <Button
            type="submit"
            variante="primario"
            tamano="md"
            cargando={cargando}
          >
            Guardar cambios
          </Button>

          {guardado && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Cambios guardados correctamente
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
