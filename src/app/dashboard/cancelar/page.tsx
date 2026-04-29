"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type Razon =
  | ""
  | "muy_caro"
  | "no_lo_uso"
  | "otro_servicio"
  | "otro";

const razonesOpciones: { value: Razon; label: string }[] = [
  { value: "", label: "Selecciona una razón (opcional)" },
  { value: "muy_caro", label: "Es muy caro para mi presupuesto" },
  { value: "no_lo_uso", label: "No lo uso lo suficiente" },
  { value: "otro_servicio", label: "Voy a cambiar a otro servicio" },
  { value: "otro", label: "Otra razón" },
];

export default function CancelarPlanPage() {
  const [razon, setRazon] = useState<Razon>("");
  const [comentarios, setComentarios] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [cancelado, setCancelado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const plan = {
    nombre: "Diamante",
    precio: "$999 MXN/mes",
    fechaFin: "30 de abril de 2026",
  };

  function handleCancelar() {
    setCargando(true);
    // Simulate API call
    setTimeout(() => {
      setCargando(false);
      setMostrarModal(false);
      setCancelado(true);
    }, 1200);
  }

  if (cancelado) {
    return (
      <div className="p-6 md:p-8 lg:p-10 max-w-2xl mx-auto">
        <Card className="border-2 border-green-200">
          <CardContent className="text-center py-10 space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-green-600"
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
            </div>

            <h1 className="text-2xl font-bold text-azul-marino">
              Tu plan ha sido cancelado
            </h1>

            <p className="text-gris-600 leading-relaxed max-w-md mx-auto">
              Tu plan se cancelará al final del periodo actual. Seguirás
              teniendo acceso hasta el{" "}
              <span className="font-semibold text-azul-marino">
                {plan.fechaFin}
              </span>
              .
            </p>

            <p className="text-sm text-gris-400">
              Si cambias de opinión, puedes reactivar tu plan en cualquier
              momento antes de esa fecha.
            </p>

            <div className="pt-4">
              <Link href="/dashboard">
                <Button variante="primario" tamano="md">
                  Volver al dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 lg:p-10 max-w-2xl mx-auto space-y-6">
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
            Cancelar plan
          </h1>
          <p className="text-sm text-gris-500">
            Sentimos que quieras irte. Cuéntanos por qué.
          </p>
        </div>
      </div>

      {/* Warning card */}
      <Card className="border-2 border-red-200 bg-red-50/50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-red-800">
              Al cancelar tu plan perderás:
            </h2>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2.5 ml-13">
            {[
              "Generación de documentos sin marca de agua",
              "Tu logo del despacho en los documentos",
              "Acceso al historial completo de documentos",
              "Descarga en formato Word y PDF",
              "Soporte prioritario",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Current plan info */}
      <Card className="border-dorado border-2">
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gris-400">
                Tu plan actual
              </p>
              <p className="text-xl font-bold text-dorado mt-1">
                Plan {plan.nombre}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-azul-marino">
                {plan.precio}
              </p>
              <p className="text-xs text-gris-400">
                Acceso hasta: {plan.fechaFin}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feedback form */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-bold text-azul-marino">
            Ayúdanos a mejorar
          </h2>
          <p className="text-sm text-gris-500 mt-1">
            Tu opinión es muy importante para nosotros.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label
              htmlFor="razon"
              className="block text-sm font-medium text-gris-700 mb-1"
            >
              Razón de la cancelación
            </label>
            <select
              id="razon"
              value={razon}
              onChange={(e) => setRazon(e.target.value as Razon)}
              className="w-full px-4 py-3 border border-gris-200 rounded-xl text-sm text-gris-800 focus:outline-none focus:ring-2 focus:ring-azul-marino/30 focus:border-azul-marino transition-colors bg-white"
            >
              {razonesOpciones.map((opcion) => (
                <option key={opcion.value} value={opcion.value}>
                  {opcion.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="comentarios"
              className="block text-sm font-medium text-gris-700 mb-1"
            >
              Comentarios adicionales (opcional)
            </label>
            <textarea
              id="comentarios"
              value={comentarios}
              onChange={(e) => setComentarios(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gris-200 rounded-xl text-sm text-gris-800 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-azul-marino/30 focus:border-azul-marino transition-colors resize-none"
              placeholder="Cuéntanos cómo podemos mejorar..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/dashboard" className="flex-1">
          <Button variante="primario" tamano="lg" fullWidth>
            Conservar mi plan
          </Button>
        </Link>
        <Button
          variante="peligro"
          tamano="lg"
          className="flex-1"
          onClick={() => setMostrarModal(true)}
        >
          Cancelar mi plan
        </Button>
      </div>

      {/* Confirmation modal */}
      {mostrarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !cargando && setMostrarModal(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-gris-900">
                ¿Estás seguro?
              </h3>
              <p className="mt-2 text-sm text-gris-600 leading-relaxed">
                Estás a punto de cancelar tu{" "}
                <span className="font-semibold">Plan {plan.nombre}</span>. Tu
                acceso continuará hasta el{" "}
                <span className="font-semibold">{plan.fechaFin}</span>, después
                de esa fecha perderás las funcionalidades premium.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button
                variante="peligro"
                tamano="md"
                fullWidth
                cargando={cargando}
                onClick={handleCancelar}
              >
                Sí, cancelar mi plan
              </Button>
              <Button
                variante="ghost"
                tamano="md"
                fullWidth
                disabled={cargando}
                onClick={() => setMostrarModal(false)}
              >
                No, conservar mi plan
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
