"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { BrandName } from "@/components/BrandName";

type Plan = "platino" | "diamante";

interface Documento {
  id: string;
  titulo: string;
  tipo: string;
  fecha: string;
  estado: "completado" | "borrador" | "en_revision";
}

const documentosMock: Documento[] = [
  {
    id: "1",
    titulo: "Demanda de pensión alimenticia — Exp. García vs. López",
    tipo: "Demanda",
    fecha: "2026-04-14",
    estado: "completado",
  },
  {
    id: "2",
    titulo: "Amparo indirecto contra autoridad administrativa",
    tipo: "Amparo",
    fecha: "2026-04-12",
    estado: "completado",
  },
  {
    id: "3",
    titulo: "Contrato de arrendamiento — Col. Roma Norte",
    tipo: "Contrato",
    fecha: "2026-04-10",
    estado: "en_revision",
  },
  {
    id: "4",
    titulo: "Denuncia por fraude — Caso Martínez",
    tipo: "Denuncia",
    fecha: "2026-04-08",
    estado: "borrador",
  },
  {
    id: "5",
    titulo: "Convenio de divorcio voluntario — Exp. 2026/345",
    tipo: "Convenio",
    fecha: "2026-04-05",
    estado: "completado",
  },
];

const estadoBadge: Record<
  Documento["estado"],
  { label: string; variante: "exito" | "advertencia" | "neutral" }
> = {
  completado: { label: "Completado", variante: "exito" },
  borrador: { label: "Borrador", variante: "neutral" },
  en_revision: { label: "En revisión", variante: "advertencia" },
};

export default function DashboardPage() {
  const [plan] = useState<Plan>("diamante");

  const abogado = {
    nombre: "Lic. María Fernanda García Ruiz",
    despacho: "García & Asociados",
    documentosEsteMes: 12,
    documentosTotales: 87,
    ultimoDocumento: "14 de abril de 2026",
    fechaFacturacion: "1 de mayo de 2026",
  };

  const planInfo = {
    platino: {
      nombre: "Platino",
      precio: "$499 MXN/mes",
      limiteDocumentos: 20,
      borderClass: "border-gris-300",
      accentText: "text-gris-700",
      accentBg: "bg-gris-100",
      badgeBg: "bg-gris-200 text-gris-800",
    },
    diamante: {
      nombre: "Diamante",
      precio: "$999 MXN/mes",
      limiteDocumentos: Infinity,
      borderClass: "border-dorado",
      accentText: "text-dorado",
      accentBg: "bg-dorado/10",
      badgeBg: "bg-dorado/20 text-dorado",
    },
  };

  const currentPlan = planInfo[plan];

  return (
    <div className="p-6 md:p-8 lg:p-10 max-w-6xl mx-auto space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl md:text-3xl font-bold text-azul-marino">
              Bienvenida, {abogado.nombre.split(" ").slice(0, 3).join(" ")}
            </h1>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${currentPlan.badgeBg}`}
            >
              {currentPlan.nombre}
            </span>
          </div>
          <p className="text-gris-500 text-sm">
            {abogado.despacho} &mdash; Panel exclusivo para abogados
          </p>
        </div>
        <div className="flex-shrink-0">
          <BrandName size="sm" />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className={`${currentPlan.borderClass} border-2`}>
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-wider text-gris-400">
              Documentos este mes
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-azul-marino">
              {abogado.documentosEsteMes}
              <span className="text-base font-normal text-gris-400">
                {plan === "platino"
                  ? ` / ${currentPlan.limiteDocumentos}`
                  : ""}
              </span>
            </p>
            {plan === "diamante" && (
              <p className={`text-xs mt-1 ${currentPlan.accentText} font-medium`}>
                Documentos ilimitados
              </p>
            )}
            {plan === "platino" && (
              <div className="mt-2 w-full bg-gris-200 rounded-full h-2">
                <div
                  className="bg-azul-marino rounded-full h-2 transition-all"
                  style={{
                    width: `${Math.min(
                      (abogado.documentosEsteMes / currentPlan.limiteDocumentos) *
                        100,
                      100
                    )}%`,
                  }}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className={`${currentPlan.borderClass} border-2`}>
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-wider text-gris-400">
              Documentos totales
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-azul-marino">
              {abogado.documentosTotales}
            </p>
            <p className="text-xs mt-1 text-gris-400">Desde que te uniste</p>
          </CardContent>
        </Card>

        <Card className={`${currentPlan.borderClass} border-2`}>
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-wider text-gris-400">
              Ultimo documento
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold text-azul-marino">
              {abogado.ultimoDocumento}
            </p>
            <p className="text-xs mt-1 text-gris-400">
              {documentosMock[0]?.tipo}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Link href="/">
          <Card
            hover
            className="text-center !p-4 group cursor-pointer"
          >
            <div className="mx-auto w-10 h-10 rounded-xl bg-azul-marino/10 flex items-center justify-center mb-2 group-hover:bg-azul-marino/20 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-azul-marino"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <p className="text-sm font-semibold text-azul-marino">
              Generar nuevo documento
            </p>
          </Card>
        </Link>

        <Link href="/mis-documentos">
          <Card
            hover
            className="text-center !p-4 group cursor-pointer"
          >
            <div className="mx-auto w-10 h-10 rounded-xl bg-azul-marino/10 flex items-center justify-center mb-2 group-hover:bg-azul-marino/20 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-azul-marino"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-sm font-semibold text-azul-marino">
              Mis documentos
            </p>
          </Card>
        </Link>

        <Link href="/dashboard/perfil">
          <Card
            hover
            className="text-center !p-4 group cursor-pointer"
          >
            <div className="mx-auto w-10 h-10 rounded-xl bg-azul-marino/10 flex items-center justify-center mb-2 group-hover:bg-azul-marino/20 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-azul-marino"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <p className="text-sm font-semibold text-azul-marino">
              Configurar perfil
            </p>
          </Card>
        </Link>

        <Link href="/dashboard/cancelar">
          <Card
            hover
            className="text-center !p-4 group cursor-pointer"
          >
            <div className="mx-auto w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-2 group-hover:bg-red-100 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-red-500"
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
            </div>
            <p className="text-sm font-semibold text-red-600">Cancelar plan</p>
          </Card>
        </Link>
      </div>

      {/* Two-column bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent documents */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-azul-marino">
                  Documentos recientes
                </h2>
                <Link
                  href="/mis-documentos"
                  className="text-sm font-medium text-dorado hover:text-dorado/80 transition-colors"
                >
                  Ver todos
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-gris-100">
                {documentosMock.map((doc) => {
                  const badge = estadoBadge[doc.estado];
                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 flex-1 mr-4">
                        <p className="text-sm font-medium text-gris-800 truncate">
                          {doc.titulo}
                        </p>
                        <p className="text-xs text-gris-400 mt-0.5">
                          {doc.tipo} &mdash; {doc.fecha}
                        </p>
                      </div>
                      <Badge variante={badge.variante}>{badge.label}</Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plan info card */}
        <div className="lg:col-span-1">
          <Card
            className={`${currentPlan.borderClass} border-2 relative overflow-hidden`}
          >
            {plan === "diamante" && (
              <div className="absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 bg-dorado/10 rounded-full" />
            )}
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wider text-gris-400">
                Tu plan actual
              </p>
              <h3
                className={`text-2xl font-bold mt-1 ${currentPlan.accentText}`}
              >
                Plan {currentPlan.nombre}
              </h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-gris-400">Precio</p>
                <p className="text-lg font-bold text-azul-marino">
                  {currentPlan.precio}
                </p>
              </div>
              <div>
                <p className="text-xs text-gris-400">Proxima facturación</p>
                <p className="text-sm font-medium text-gris-700">
                  {abogado.fechaFacturacion}
                </p>
              </div>
              <div>
                <p className="text-xs text-gris-400">Documentos por mes</p>
                <p className="text-sm font-medium text-gris-700">
                  {plan === "diamante"
                    ? "Ilimitados"
                    : `${currentPlan.limiteDocumentos} documentos`}
                </p>
              </div>

              <div className="pt-2 border-t border-gris-100 space-y-2">
                {plan === "platino" && (
                  <Button variante="primario" tamano="sm" fullWidth>
                    Upgrade a Diamante
                  </Button>
                )}
                <Link href="/dashboard/cancelar" className="block">
                  <Button variante="ghost" tamano="sm" fullWidth>
                    <span className="text-gris-400">Gestionar plan</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
