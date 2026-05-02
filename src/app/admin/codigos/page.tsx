"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";

interface CodigoPromo {
  id: string;
  codigo: string;
  descuento_porcentaje: number;
  max_usos: number | null;
  usos_actuales: number;
  solo_primer_documento: boolean;
  activo: boolean;
  created_at: string;
  expires_at: string | null;
}

export default function AdminCodigosPage() {
  const [codigos, setCodigos] = useState<CodigoPromo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Form state
  const [nuevoCodigo, setNuevoCodigo] = useState("");
  const [descuento, setDescuento] = useState(50);
  const [maxUsos, setMaxUsos] = useState("");
  const [soloPrimerDoc, setSoloPrimerDoc] = useState(true);
  const [fechaExpiracion, setFechaExpiracion] = useState("");
  const [creando, setCreando] = useState(false);

  const cargarCodigos = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/codigos");
      if (res.status === 403) {
        setError("No tienes permisos para acceder a esta página.");
        setCargando(false);
        return;
      }
      if (!res.ok) throw new Error("Error al cargar códigos");
      const data = await res.json();
      setCodigos(data.codigos || []);
    } catch {
      setError("Error al cargar los códigos promocionales.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarCodigos();
  }, [cargarCodigos]);

  async function handleCrear(e: React.FormEvent) {
    e.preventDefault();
    setCreando(true);
    setError("");
    setExito("");

    try {
      const res = await fetch("/api/admin/codigos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          codigo: nuevoCodigo,
          descuento_porcentaje: descuento,
          max_usos: maxUsos ? parseInt(maxUsos) : null,
          solo_primer_documento: soloPrimerDoc,
          expires_at: fechaExpiracion || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Error al crear el código.");
        return;
      }

      setExito(`Código "${data.codigo.codigo}" creado exitosamente.`);
      setNuevoCodigo("");
      setDescuento(50);
      setMaxUsos("");
      setSoloPrimerDoc(true);
      setFechaExpiracion("");
      cargarCodigos();
    } catch {
      setError("Error al crear el código.");
    } finally {
      setCreando(false);
    }
  }

  async function toggleActivo(id: string, activo: boolean) {
    try {
      const res = await fetch(`/api/admin/codigos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activo: !activo }),
      });

      if (!res.ok) throw new Error("Error");

      setCodigos((prev) =>
        prev.map((c) => (c.id === id ? { ...c, activo: !activo } : c))
      );
    } catch {
      setError("Error al actualizar el código.");
    }
  }

  async function eliminarCodigo(id: string, codigo: string) {
    if (!confirm(`¿Eliminar permanentemente el código "${codigo}"? Esta acción no se puede deshacer.`)) return;
    try {
      const res = await fetch(`/api/admin/codigos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error");
      setCodigos((prev) => prev.filter((c) => c.id !== id));
      setExito(`Código "${codigo}" eliminado correctamente.`);
    } catch {
      setError("Error al eliminar el código.");
    }
  }

  if (cargando) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-gris-500">Cargando...</p>
      </div>
    );
  }

  if (error === "No tienes permisos para acceder a esta página.") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gris-900 mb-4">Acceso denegado</h1>
        <p className="text-gris-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <h1 className="text-2xl font-bold text-gris-900 mb-8">
        Administrar Codigos Promocionales
      </h1>

      {/* Create form */}
      <div className="bg-white border border-gris-200 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-gris-800 mb-4">
          Crear nuevo codigo
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {exito && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
            <p className="text-sm text-green-800">{exito}</p>
          </div>
        )}

        <form onSubmit={handleCrear} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gris-700 mb-1">
                Codigo
              </label>
              <input
                type="text"
                value={nuevoCodigo}
                onChange={(e) => setNuevoCodigo(e.target.value)}
                placeholder="Ej: JUSTICIA50"
                required
                className="w-full px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gris-700 mb-1">
                Porcentaje de descuento
              </label>
              <input
                type="number"
                value={descuento}
                onChange={(e) => setDescuento(parseInt(e.target.value) || 0)}
                min={1}
                max={100}
                required
                className="w-full px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gris-700 mb-1">
                Max usos (vacio = ilimitado)
              </label>
              <input
                type="number"
                value={maxUsos}
                onChange={(e) => setMaxUsos(e.target.value)}
                min={1}
                placeholder="Ilimitado"
                className="w-full px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gris-700 mb-1">
                Fecha de expiracion (opcional)
              </label>
              <input
                type="datetime-local"
                value={fechaExpiracion}
                onChange={(e) => setFechaExpiracion(e.target.value)}
                className="w-full px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="soloPrimerDoc"
              checked={soloPrimerDoc}
              onChange={(e) => setSoloPrimerDoc(e.target.checked)}
              className="rounded border-gris-300"
            />
            <label htmlFor="soloPrimerDoc" className="text-sm text-gris-700">
              Solo valido para el primer documento del usuario
            </label>
          </div>

          <Button
            type="submit"
            variante="primario"
            tamano="md"
            cargando={creando}
          >
            Crear codigo
          </Button>
        </form>
      </div>

      {/* Codes list */}
      <div className="bg-white border border-gris-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gris-200">
          <h2 className="text-lg font-semibold text-gris-800">
            Codigos existentes ({codigos.length})
          </h2>
        </div>

        {codigos.length === 0 ? (
          <div className="px-6 py-8 text-center text-gris-500">
            No hay codigos creados aun.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gris-200 bg-gris-50">
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Codigo
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Descuento
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Usos
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Restricciones
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Expira
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Estado
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gris-600">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {codigos.map((c) => (
                  <tr key={c.id} className="border-b border-gris-100">
                    <td className="px-4 py-3 font-mono font-semibold text-gris-900">
                      {c.codigo}
                    </td>
                    <td className="px-4 py-3 text-gris-700">
                      {c.descuento_porcentaje}%
                    </td>
                    <td className="px-4 py-3 text-gris-700">
                      {c.usos_actuales}
                      {c.max_usos !== null ? ` / ${c.max_usos}` : " / --"}
                    </td>
                    <td className="px-4 py-3 text-gris-700">
                      {c.solo_primer_documento ? (
                        <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full">
                          Solo 1er doc
                        </span>
                      ) : (
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                          Sin restriccion
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gris-700">
                      {c.expires_at
                        ? new Date(c.expires_at).toLocaleDateString("es-MX", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "Sin expiracion"}
                    </td>
                    <td className="px-4 py-3">
                      {c.activo ? (
                        <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">
                          Activo
                        </span>
                      ) : (
                        <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full">
                          Inactivo
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleActivo(c.id, c.activo)}
                          className={`text-xs font-medium px-3 py-1 rounded-lg transition-colors ${
                            c.activo
                              ? "text-red-700 bg-red-50 hover:bg-red-100"
                              : "text-green-700 bg-green-50 hover:bg-green-100"
                          }`}
                        >
                          {c.activo ? "Desactivar" : "Activar"}
                        </button>
                        <button
                          onClick={() => eliminarCodigo(c.id, c.codigo)}
                          className="text-xs font-medium px-3 py-1 rounded-lg transition-colors text-red-900 bg-red-100 hover:bg-red-200"
                          title="Eliminar permanentemente"
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
