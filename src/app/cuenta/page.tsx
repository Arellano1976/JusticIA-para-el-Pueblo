"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Suspense } from "react";

interface ApiKey {
  id: string;
  nombre: string;
  key_preview: string;
  activa: boolean;
  ultimo_uso: string | null;
  created_at: string;
}

interface TarjetaGuardada {
  ultimo4: string;
  marca: string;
  created_at: string;
}

function CuentaContent() {
  const searchParams = useSearchParams();
  const [claves, setClaves] = useState<ApiKey[]>([]);
  const [tarjeta, setTarjeta] = useState<TarjetaGuardada | null>(null);
  const [nuevaClave, setNuevaClave] = useState<string | null>(null);
  const [nombreClave, setNombreClave] = useState("");
  const [cargando, setCargando] = useState(false);
  const [cargandoTarjeta, setCargandoTarjeta] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [copiado, setCopiado] = useState(false);

  const cargarDatos = useCallback(async () => {
    const [resClaves, resTarjeta] = await Promise.all([
      fetch("/api/cuenta/api-keys"),
      fetch("/api/cuenta/tarjeta"),
    ]);
    if (resClaves.ok) {
      const { claves: data } = await resClaves.json();
      setClaves(data || []);
    }
    if (resTarjeta.ok) {
      const data = await resTarjeta.json();
      setTarjeta(data.tarjeta || null);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
    if (searchParams.get("tarjeta") === "guardada") {
      setMensaje("✅ Tarjeta guardada correctamente.");
    }
  }, [cargarDatos, searchParams]);

  async function crearClave() {
    if (!nombreClave.trim()) return;
    setCargando(true);
    const res = await fetch("/api/cuenta/api-keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nombreClave }),
    });
    const data = await res.json();
    if (res.ok) {
      setNuevaClave(data.key);
      setNombreClave("");
      cargarDatos();
    } else {
      setMensaje(data.error || "Error al crear la clave.");
    }
    setCargando(false);
  }

  async function eliminarClave(id: string) {
    if (!confirm("¿Eliminar esta clave API? Las integraciones que la usen dejarán de funcionar.")) return;
    await fetch(`/api/cuenta/api-keys/${id}`, { method: "DELETE" });
    cargarDatos();
  }

  async function toggleClave(id: string, activa: boolean) {
    await fetch(`/api/cuenta/api-keys/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activa: !activa }),
    });
    cargarDatos();
  }

  async function guardarTarjeta() {
    setCargandoTarjeta(true);
    const res = await fetch("/api/stripe/guardar-tarjeta", { method: "POST" });
    const { url } = await res.json();
    if (url) window.location.href = url;
    setCargandoTarjeta(false);
  }

  function copiarClave(key: string) {
    navigator.clipboard.writeText(key);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-gris-900">Mi cuenta</h1>
        <p className="text-sm text-gris-500 mt-1">
          Gestiona tus claves API y métodos de pago para integraciones con agentes de IA.
        </p>
      </div>

      {mensaje && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
          {mensaje}
        </div>
      )}

      {/* ── Sección MCP ───────────────────────────────────────────────────── */}
      <section className="bg-azul-marino/5 border border-azul-marino/20 rounded-2xl p-6">
        <h2 className="text-base font-semibold text-azul-marino mb-1">
          🤖 Integración con Agentes de IA (MCP)
        </h2>
        <p className="text-sm text-gris-600 mb-3">
          Conecta asistentes como Claude con JusticIA para el Pueblo. El agente podrá generar documentos legales directamente desde una conversación.
        </p>
        <div className="bg-white rounded-xl p-3 font-mono text-xs text-gris-700 border border-gris-200 break-all">
          Endpoint: <span className="text-azul-marino font-semibold">https://www.justiciaparaelpueblo.com/api/mcp</span>
        </div>
        <p className="text-xs text-gris-400 mt-2">
          Protocolo JSON-RPC 2.0 · Autenticación: Bearer token
        </p>
      </section>

      {/* ── API Keys ──────────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-lg font-bold text-gris-900 mb-1">Claves API</h2>
        <p className="text-sm text-gris-500 mb-4">
          Genera una clave para que tu agente de IA pueda autenticarse. Máximo 5 claves activas.
        </p>

        {/* Nueva clave — solo mostrar una vez */}
        {nuevaClave && (
          <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 mb-4">
            <p className="text-sm font-semibold text-yellow-800 mb-2">
              ⚠️ Guarda esta clave ahora — no se volverá a mostrar
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-white border border-yellow-200 rounded-lg px-3 py-2 text-xs font-mono break-all text-gris-800">
                {nuevaClave}
              </code>
              <button
                onClick={() => copiarClave(nuevaClave)}
                className="px-3 py-2 bg-yellow-200 hover:bg-yellow-300 rounded-lg text-xs font-medium text-yellow-900 whitespace-nowrap"
              >
                {copiado ? "✅ Copiada" : "Copiar"}
              </button>
            </div>
            <button
              onClick={() => setNuevaClave(null)}
              className="text-xs text-yellow-700 mt-2 hover:underline"
            >
              Ya la guardé, cerrar
            </button>
          </div>
        )}

        {/* Crear clave */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={nombreClave}
            onChange={(e) => setNombreClave(e.target.value)}
            placeholder="Nombre de la clave (ej: Claude)"
            className="flex-1 px-4 py-2 border border-gris-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-azul-marino/20 focus:border-azul-marino"
            onKeyDown={(e) => e.key === "Enter" && crearClave()}
          />
          <Button
            variante="primario"
            tamano="sm"
            onClick={crearClave}
            cargando={cargando}
            disabled={!nombreClave.trim() || claves.length >= 5}
          >
            Crear clave
          </Button>
        </div>

        {/* Lista de claves */}
        {claves.length === 0 ? (
          <p className="text-sm text-gris-400 text-center py-6 border border-dashed border-gris-200 rounded-xl">
            No tienes claves API. Crea una para comenzar.
          </p>
        ) : (
          <div className="space-y-2">
            {claves.map((clave) => (
              <div
                key={clave.id}
                className={`flex items-center justify-between gap-3 p-4 rounded-xl border ${clave.activa ? "border-gris-200 bg-white" : "border-gris-100 bg-gris-50 opacity-60"}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gris-800">{clave.nombre}</p>
                  <code className="text-xs text-gris-500">{clave.key_preview}</code>
                  {clave.ultimo_uso && (
                    <p className="text-xs text-gris-400 mt-0.5">
                      Último uso: {new Date(clave.ultimo_uso).toLocaleDateString("es-MX")}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleClave(clave.id, clave.activa)}
                    className={`text-xs px-2 py-1 rounded-lg font-medium ${clave.activa ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gris-100 text-gris-500 hover:bg-gris-200"}`}
                  >
                    {clave.activa ? "Activa" : "Inactiva"}
                  </button>
                  <button
                    onClick={() => eliminarClave(clave.id)}
                    className="text-xs px-2 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Tarjeta guardada ─────────────────────────────────────────────── */}
      <section>
        <h2 className="text-lg font-bold text-gris-900 mb-1">Tarjeta para cobro automático</h2>
        <p className="text-sm text-gris-500 mb-4">
          Si guardas una tarjeta, los agentes de IA podrán cobrar documentos instantáneamente sin necesidad de abrir el navegador.
        </p>

        {tarjeta ? (
          <div className="flex items-center justify-between p-4 bg-white border border-gris-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-gris-900 rounded-md flex items-center justify-center">
                <span className="text-white text-xs font-bold">{tarjeta.marca?.slice(0, 4).toUpperCase()}</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gris-800">
                  {tarjeta.marca?.charAt(0).toUpperCase()}{tarjeta.marca?.slice(1)} •••• {tarjeta.ultimo4}
                </p>
                <p className="text-xs text-gris-400">
                  Guardada el {new Date(tarjeta.created_at).toLocaleDateString("es-MX")}
                </p>
              </div>
            </div>
            <Button variante="outline" tamano="sm" onClick={guardarTarjeta} cargando={cargandoTarjeta}>
              Cambiar tarjeta
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 p-6 border border-dashed border-gris-200 rounded-xl text-center">
            <p className="text-sm text-gris-500">No tienes tarjeta guardada.</p>
            <Button variante="primario" tamano="sm" onClick={guardarTarjeta} cargando={cargandoTarjeta}>
              Guardar tarjeta
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

export default function CuentaPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-azul-marino border-t-transparent rounded-full animate-spin" /></div>}>
      <CuentaContent />
    </Suspense>
  );
}
