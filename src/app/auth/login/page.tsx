"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BrandName } from "@/components/BrandName";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recordar, setRecordar] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [registroHref, setRegistroHref] = useState("/auth/registro");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    if (redirect) {
      setRegistroHref(`/auth/registro?redirect=${encodeURIComponent(redirect)}`);
    }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError("Correo o contraseña incorrectos. Intenta de nuevo.");
        setCargando(false);
        return;
      }

      // Marcar sesión activa en sessionStorage (se borra al cerrar el navegador)
      sessionStorage.setItem("session_active", "1");
      // Si eligió recordar, guardar en localStorage (persiste entre sesiones)
      if (recordar) {
        localStorage.setItem("remember_session", "1");
      } else {
        localStorage.removeItem("remember_session");
      }

      // Respetar el parámetro redirect (puede venir del middleware al proteger /pago)
      const params = new URLSearchParams(window.location.search);
      const explicitRedirect = params.get("redirect");

      // Si el usuario es administrador y no hay redirect explícito, ir al dashboard
      const ADMIN_EMAILS = ["arturo_arellano@hotmail.com"];
      const esAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
      const redirect = explicitRedirect || (esAdmin ? "/admin" : "/mis-documentos");

      // Navegación completa (no router.push) para que el middleware
      // lea las cookies de Supabase correctamente en la primera carga
      window.location.href = redirect;
    } catch (err) {
      console.error("Error en login:", err);
      setError("Error al conectar con el servidor. Intenta de nuevo.");
      setCargando(false);
    }
  }

  async function handleGoogleLogin() {
    // Guardar el redirect en sessionStorage antes de salir a Google OAuth
    // (el callback OAuth no preserva parámetros custom)
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    if (redirect) {
      sessionStorage.setItem("oauth_redirect", redirect);
    }
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <BrandName size="lg" />
          <p className="text-sm text-gris-500 mt-2">
            Entra a tu cuenta para ver tus documentos
          </p>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-xl border border-gris-300 bg-white text-gris-700 font-medium hover:bg-gris-50 transition-colors min-h-[48px] mb-6"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continuar con Google
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-gris-200" />
          <span className="text-xs text-gris-400">o</span>
          <div className="flex-1 h-px bg-gris-200" />
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="email"
            label="Correo electrónico"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            label="Contraseña"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center gap-2">
            <input
              id="recordar"
              type="checkbox"
              checked={recordar}
              onChange={(e) => setRecordar(e.target.checked)}
              className="w-4 h-4 rounded border-gris-300 text-azul-marino cursor-pointer"
            />
            <label htmlFor="recordar" className="text-sm text-gris-600 cursor-pointer select-none">
              Recordar mi sesión
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            variante="primario"
            tamano="lg"
            fullWidth
            cargando={cargando}
          >
            Entrar
          </Button>
        </form>

        <p className="text-sm text-gris-500 text-center mt-6">
          ¿No tienes cuenta?{" "}
          <Link
            href={registroHref}
            className="text-azul-marino font-medium hover:underline"
          >
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
