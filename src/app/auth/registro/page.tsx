"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BrandName } from "@/components/BrandName";
import Link from "next/link";

export default function RegistroPage() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);
  const [loginHref, setLoginHref] = useState("/auth/login");
  const [redirectParam, setRedirectParam] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    if (redirect) {
      setRedirectParam(redirect);
      setLoginHref(`/auth/login?redirect=${encodeURIComponent(redirect)}`);
    }
  }, []);

  async function handleRegistro(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setError("");

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      setCargando(false);
      return;
    }

    const supabase = createClient();
    // Incluir el redirect original en el callback para volver al pago tras confirmar email
    const nextAfterConfirm = redirectParam
      ? `/auth/callback?next=${encodeURIComponent(redirectParam)}`
      : "/auth/callback";
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nombre },
        emailRedirectTo: `${window.location.origin}${nextAfterConfirm}`,
      },
    });

    if (authError) {
      setError("No pudimos crear tu cuenta. Intenta con otro correo.");
      setCargando(false);
      return;
    }

    setExito(true);
    setCargando(false);
  }

  if (exito) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">&#9993;</span>
          </div>
          <h1 className="text-xl font-bold text-gris-900 mb-2">
            Revisa tu correo
          </h1>
          <p className="text-sm text-gris-600">
            Te enviamos un enlace de confirmación a <strong>{email}</strong>.
            Haz clic en él para activar tu cuenta.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <BrandName size="lg" />
          <p className="text-sm text-gris-500 mt-2">
            Crea tu cuenta para guardar tus documentos
          </p>
        </div>

        <form onSubmit={handleRegistro} className="space-y-4">
          <Input
            type="text"
            label="Tu nombre"
            placeholder="¿Cómo te llamas?"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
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
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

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
            Crear mi cuenta
          </Button>
        </form>

        <p className="text-sm text-gris-500 text-center mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link
            href={loginHref}
            className="text-azul-marino font-medium hover:underline"
          >
            Entra aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
