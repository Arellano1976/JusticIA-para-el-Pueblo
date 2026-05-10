"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

// ─── Tipos ────────────────────────────────────────────────────────────────────
type Filtro = "hoy" | "semana" | "mes" | "total";

interface MetricasDocumentos {
  total: number;
  porTipo: { tipo: string; cantidad: number }[];
  vistaPrevia: number;
  pagados: number;
  descargados: number;
  clientesPotenciales: number;
  tasaConversionEmbudo: number;
  porDia: { dia: string; cantidad: number }[];
}

interface MetricasIngresos {
  total: number;
  promedio: number;
  porTipo: { tipo: string; total: number }[];
  semanaAnterior: number;
}

interface MetricasUsuarios {
  total: number;
  nuevos: number;
  planAbogados: number;
  tasaConversion: number;
}

interface Queja {
  id: string;
  folio: string;
  nombre: string;
  correo: string;
  descripcion: string;
  estado: string;
  created_at: string;
}

interface MetricasQuejas {
  total: number;
  pendientes: number;
  ultimas: Queja[];
}

interface EventoActividad {
  id: string;
  tipo: "usuario" | "documento" | "pago" | "queja";
  descripcion: string;
  created_at: string;
}

interface DashboardData {
  documentos: MetricasDocumentos;
  ingresos: MetricasIngresos;
  usuarios: MetricasUsuarios;
  quejas: MetricasQuejas;
  actividad: EventoActividad[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const NOMBRES_TIPOS: Record<string, string> = {
  demanda_alimentos: "Pensión alimenticia",
  denuncia_mp: "Denuncia ante MP",
  divorcio_voluntario: "Divorcio voluntario",
  querella: "Querella penal",
  contestacion_demanda: "Contestación de demanda",
  amparo_indirecto_penal: "Amparo Indirecto (Atención Médica IMSS)",
  amparo_indirecto_familiar: "Amparo indirecto familiar",
  amparo_indirecto_laboral: "Amparo indirecto laboral",
};

const COLORES_BARRAS = ["#1a2744", "#c41e3a", "#d4a017", "#22c55e", "#3b82f6", "#a855f7"];

function formatMXN(centavos: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
  }).format(centavos / 100);
}

function formatFecha(iso: string): string {
  return new Date(iso).toLocaleString("es-MX", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Tarjeta de métrica ───────────────────────────────────────────────────────
function MetricaCard({
  titulo,
  valor,
  subtitulo,
  color = "azul",
  icono,
}: {
  titulo: string;
  valor: string | number;
  subtitulo?: string;
  color?: "azul" | "rojo" | "dorado" | "verde";
  icono: string;
}) {
  const colores = {
    azul: "bg-azul-marino/10 text-azul-marino",
    rojo: "bg-rojo-patrio/10 text-rojo-patrio",
    dorado: "bg-dorado/15 text-dorado",
    verde: "bg-green-50 text-green-700",
  };
  return (
    <div className="bg-white border border-gris-200 rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-xs font-medium text-gris-500 uppercase tracking-wide">{titulo}</p>
          <p className="text-2xl font-bold text-gris-900 mt-1">{valor}</p>
          {subtitulo && <p className="text-xs text-gris-500 mt-1">{subtitulo}</p>}
        </div>
        <span className={`text-2xl w-10 h-10 flex items-center justify-center rounded-xl ${colores[color]}`}>
          {icono}
        </span>
      </div>
    </div>
  );
}

// ─── Sección con título ───────────────────────────────────────────────────────
function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-bold text-gris-900 mb-4 pb-2 border-b border-gris-200">{titulo}</h2>
      {children}
    </section>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const router = useRouter();
  const [filtro, setFiltro] = useState<Filtro>("semana");
  const [data, setData] = useState<DashboardData | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [ultimaActualizacion, setUltimaActualizacion] = useState<Date | null>(null);

  const cargarDatos = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/dashboard?filtro=${filtro}`);
      if (res.status === 403 || res.status === 401) {
        router.push("/auth/login?redirect=/admin");
        return;
      }
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Error al cargar datos");
        return;
      }
      const json = await res.json();
      setData(json);
      setUltimaActualizacion(new Date());
    } catch {
      setError("Error de conexión al cargar el dashboard.");
    } finally {
      setCargando(false);
    }
  }, [filtro, router]);

  useEffect(() => {
    setCargando(true);
    cargarDatos();
  }, [cargarDatos]);

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    const interval = setInterval(cargarDatos, 30000);
    return () => clearInterval(interval);
  }, [cargarDatos]);

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-azul-marino/30 border-t-azul-marino rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gris-500">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-sm">
          <p className="text-5xl mb-4">🔒</p>
          <h1 className="text-xl font-bold text-gris-900 mb-2">Acceso denegado</h1>
          <p className="text-gris-500 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { documentos, ingresos, usuarios, quejas, actividad } = data;

  const iconosActividad: Record<string, string> = {
    usuario: "👤",
    documento: "📄",
    pago: "💳",
    queja: "⚠️",
  };

  async function eliminarQueja(id: string) {
    if (!confirm("¿Eliminar esta queja permanentemente? Esta acción no se puede deshacer.")) return;
    try {
      const res = await fetch(`/api/admin/quejas/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error");
      // Recargar datos para reflejar el cambio
      cargarDatos();
    } catch {
      alert("Error al eliminar la queja. Intenta de nuevo.");
    }
  }

  return (
    <main className="min-h-screen bg-gris-50">
      {/* Header del dashboard */}
      <div className="bg-azul-marino text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">🛠️ Dashboard Administrador</h1>
            <p className="text-white/70 text-sm mt-0.5">
              {ultimaActualizacion
                ? `Actualizado: ${ultimaActualizacion.toLocaleTimeString("es-MX")}`
                : "Actualizando..."}
              {" · "}
              <button onClick={cargarDatos} className="underline hover:text-white">
                Actualizar ahora
              </button>
            </p>
          </div>

          {/* Filtros */}
          <div className="flex gap-2 bg-white/10 rounded-xl p-1">
            {(["hoy", "semana", "mes", "total"] as Filtro[]).map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filtro === f
                    ? "bg-white text-azul-marino shadow"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {f === "hoy" ? "Hoy" : f === "semana" ? "Esta semana" : f === "mes" ? "Este mes" : "Total"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* ── Sección 1: Documentos ──────────────────────────────────────────── */}
        <Seccion titulo="📄 Sección 1 — Documentos">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <MetricaCard
              titulo="Total generados"
              valor={documentos.total}
              icono="📄"
              color="azul"
            />
            <MetricaCard
              titulo="Vista previa (no pagados)"
              valor={documentos.vistaPrevia}
              icono="👁️"
              color="dorado"
            />
            <MetricaCard
              titulo="Pagados"
              valor={documentos.pagados}
              icono="✅"
              color="verde"
            />
            <MetricaCard
              titulo="Descargados"
              valor={documentos.descargados}
              icono="⬇️"
              color="azul"
            />
          </div>

          {/* ── Embudo de conversión (compacto) ──────────────────────────────── */}
          <div className="bg-white border border-gris-200 rounded-2xl px-5 py-3 mb-6">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs font-semibold text-gris-500 uppercase tracking-wide">Embudo</span>
              <div className="flex items-center gap-1.5">
                <span className="text-base">🛒</span>
                <span className="text-lg font-bold text-gris-900">{documentos.clientesPotenciales + documentos.pagados}</span>
                <span className="text-xs text-gris-500">iniciaron</span>
              </div>
              <span className="text-gris-300">→</span>
              <div className="flex items-center gap-2 flex-1 min-w-[120px]">
                <div className="flex-1 bg-gris-100 rounded-full h-1.5">
                  <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${documentos.tasaConversionEmbudo}%` }} />
                </div>
                <span className="text-sm font-bold text-green-600 whitespace-nowrap">{documentos.tasaConversionEmbudo}%</span>
              </div>
              <span className="text-gris-300">→</span>
              <div className="flex items-center gap-1.5">
                <span className="text-base">✅</span>
                <span className="text-lg font-bold text-gris-900">{documentos.pagados}</span>
                <span className="text-xs text-gris-500">pagaron</span>
              </div>
              {documentos.clientesPotenciales > 0 && (
                <span className="ml-auto text-xs text-amber-700 bg-amber-50 px-2 py-1 rounded-lg whitespace-nowrap">
                  💡 {documentos.clientesPotenciales} carritos abandonados
                </span>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Por tipo */}
            <div className="bg-white border border-gris-200 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-gris-700 mb-4">Documentos por tipo</h3>
              {documentos.porTipo.length === 0 ? (
                <p className="text-sm text-gris-400 text-center py-4">Sin datos en este período</p>
              ) : (
                <div className="space-y-2">
                  {documentos.porTipo.map((item, i) => (
                    <div key={item.tipo} className="flex items-center gap-3">
                      <div
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: COLORES_BARRAS[i % COLORES_BARRAS.length] }}
                      />
                      <span className="text-xs text-gris-600 flex-1 truncate">
                        {NOMBRES_TIPOS[item.tipo] || item.tipo}
                      </span>
                      <span className="text-xs font-bold text-gris-900">{item.cantidad}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Gráfica por día */}
            <div className="bg-white border border-gris-200 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-gris-700 mb-4">Documentos por día de la semana</h3>
              {documentos.porDia.length === 0 ? (
                <p className="text-sm text-gris-400 text-center py-8">Sin datos disponibles</p>
              ) : (
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={documentos.porDia} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="dia" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip
                      formatter={(v) => [v, "Documentos"]}
                      contentStyle={{ fontSize: 12, borderRadius: 8 }}
                    />
                    <Bar dataKey="cantidad" radius={[4, 4, 0, 0]}>
                      {documentos.porDia.map((_, i) => (
                        <Cell key={i} fill={COLORES_BARRAS[i % COLORES_BARRAS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </Seccion>

        {/* ── Sección 2: Ingresos ───────────────────────────────────────────── */}
        <Seccion titulo="💰 Sección 2 — Ingresos">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <MetricaCard
              titulo="Total recaudado"
              valor={formatMXN(ingresos.total)}
              icono="💰"
              color="verde"
            />
            <MetricaCard
              titulo="Ingreso promedio"
              valor={formatMXN(ingresos.promedio)}
              icono="📊"
              color="azul"
            />
            <MetricaCard
              titulo="Semana anterior"
              valor={formatMXN(ingresos.semanaAnterior)}
              subtitulo="para comparativa"
              icono="📅"
              color="dorado"
            />
            <MetricaCard
              titulo="Diferencia vs sem. ant."
              valor={
                ingresos.semanaAnterior > 0
                  ? `${ingresos.total >= ingresos.semanaAnterior ? "+" : ""}${Math.round(((ingresos.total - ingresos.semanaAnterior) / ingresos.semanaAnterior) * 100)}%`
                  : "—"
              }
              icono={ingresos.total >= ingresos.semanaAnterior ? "📈" : "📉"}
              color={ingresos.total >= ingresos.semanaAnterior ? "verde" : "rojo"}
            />
          </div>

          {ingresos.porTipo.length > 0 && (
            <div className="bg-white border border-gris-200 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-gris-700 mb-4">Ingresos por tipo de escrito</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart
                  data={ingresos.porTipo.map((t) => ({
                    ...t,
                    nombre: NOMBRES_TIPOS[t.tipo] || t.tipo,
                    totalPesos: t.total / 100,
                  }))}
                  layout="vertical"
                  margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <YAxis type="category" dataKey="nombre" tick={{ fontSize: 10 }} width={130} />
                  <Tooltip
                    formatter={(v) => [`$${Number(v).toFixed(0)} MXN`, "Ingresos"]}
                    contentStyle={{ fontSize: 12, borderRadius: 8 }}
                  />
                  <Bar dataKey="totalPesos" fill="#1a2744" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Seccion>

        {/* ── Sección 3: Usuarios ───────────────────────────────────────────── */}
        <Seccion titulo="👥 Sección 3 — Usuarios">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricaCard
              titulo="Total registrados"
              valor={usuarios.total}
              icono="👥"
              color="azul"
            />
            <MetricaCard
              titulo="Nuevos en el período"
              valor={usuarios.nuevos}
              icono="🆕"
              color="verde"
            />
            <MetricaCard
              titulo="Plan Abogados activo"
              valor={usuarios.planAbogados}
              icono="⚖️"
              color="dorado"
            />
            <MetricaCard
              titulo="Tasa de conversión"
              valor={`${usuarios.tasaConversion.toFixed(1)}%`}
              subtitulo="pago / registro"
              icono="🎯"
              color={usuarios.tasaConversion > 10 ? "verde" : "rojo"}
            />
          </div>
        </Seccion>

        {/* ── Sección 4: Quejas ─────────────────────────────────────────────── */}
        <Seccion titulo="⚠️ Sección 4 — Quejas y contacto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <MetricaCard titulo="Total de quejas" valor={quejas.total} icono="📋" color="rojo" />
            <MetricaCard titulo="Pendientes de respuesta" valor={quejas.pendientes} icono="⏳" color="dorado" />
            <MetricaCard
              titulo="Atendidas"
              valor={quejas.total - quejas.pendientes}
              icono="✅"
              color="verde"
            />
          </div>

          {quejas.ultimas.length > 0 && (
            <div className="bg-white border border-gris-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gris-100">
                <h3 className="text-sm font-semibold text-gris-700">Últimas 10 quejas</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gris-50 text-left">
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs">Folio</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs">Nombre</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs hidden md:table-cell">Correo</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs hidden lg:table-cell">Descripción</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs">Estado</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs">Fecha</th>
                      <th className="px-4 py-3 font-medium text-gris-500 text-xs">Eliminar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quejas.ultimas.map((q) => (
                      <tr key={q.id} className="border-t border-gris-100 hover:bg-gris-50">
                        <td className="px-4 py-3 font-mono text-xs font-bold text-azul-marino">
                          #{q.folio}
                        </td>
                        <td className="px-4 py-3 text-gris-800 text-xs">{q.nombre}</td>
                        <td className="px-4 py-3 text-gris-500 text-xs hidden md:table-cell">{q.correo}</td>
                        <td className="px-4 py-3 text-gris-500 text-xs hidden lg:table-cell max-w-xs">
                          <span className="line-clamp-2">{q.descripcion}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                              q.estado === "pendiente"
                                ? "bg-amber-100 text-amber-800"
                                : q.estado === "atendida"
                                ? "bg-green-100 text-green-800"
                                : "bg-gris-100 text-gris-600"
                            }`}
                          >
                            {q.estado}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gris-400 text-xs whitespace-nowrap">
                          {formatFecha(q.created_at)}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => eliminarQueja(q.id)}
                            className="text-xs font-medium px-2 py-1 rounded-lg text-red-700 bg-red-50 hover:bg-red-100 transition-colors"
                            title="Eliminar queja permanentemente"
                          >
                            🗑️ Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {quejas.ultimas.length === 0 && (
            <div className="bg-white border border-gris-200 rounded-2xl p-8 text-center">
              <p className="text-gris-400 text-sm">No hay quejas registradas.</p>
            </div>
          )}
        </Seccion>

        {/* ── Sección 5: Actividad reciente ─────────────────────────────────── */}
        <Seccion titulo="⚡ Sección 5 — Actividad reciente">
          <div className="bg-white border border-gris-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gris-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gris-700">Últimos 20 eventos</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-green-700 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                En tiempo real
              </span>
            </div>

            {actividad.length === 0 ? (
              <div className="p-8 text-center text-sm text-gris-400">
                No hay actividad reciente.
              </div>
            ) : (
              <div className="divide-y divide-gris-100">
                {actividad.map((evento) => (
                  <div key={evento.id} className="flex items-start gap-3 px-5 py-3 hover:bg-gris-50">
                    <span className="text-lg mt-0.5 flex-shrink-0">
                      {iconosActividad[evento.tipo] || "📌"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gris-800 truncate">{evento.descripcion}</p>
                      <p className="text-xs text-gris-400 mt-0.5">{formatFecha(evento.created_at)}</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                        evento.tipo === "pago"
                          ? "bg-green-100 text-green-700"
                          : evento.tipo === "queja"
                          ? "bg-red-100 text-red-700"
                          : evento.tipo === "usuario"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gris-100 text-gris-600"
                      }`}
                    >
                      {evento.tipo}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Seccion>

        {/* Link a gestión de códigos */}
        <div className="mt-4 mb-12">
          <a
            href="/admin/codigos"
            className="inline-flex items-center gap-2 text-sm text-azul-marino font-medium hover:underline"
          >
            🎟️ Gestionar códigos promocionales →
          </a>
        </div>
      </div>
    </main>
  );
}
