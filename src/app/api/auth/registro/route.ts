import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createSession, setSessionCookie } from "@/lib/auth/session";

export async function POST(request: NextRequest) {
  try {
    const { email, nombre, password, plan } = await request.json();

    if (!email || !nombre || !password) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const { data: existingUser } = await supabaseAdmin
      .from("usuarios")
      .select("id")
      .eq("email", email.toLowerCase().trim())
      .single();

    if (existingUser) {
      // If user exists and wants to upgrade plan, redirect to login instead
      return NextResponse.json(
        { error: "Ya tienes una cuenta. Inicia sesión para cambiar de plan.", redirigirLogin: true },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Determine plan
    const userPlan = plan === "mensual" || plan === "diamante" ? "abogado" : "gratuito";

    // Create user
    const { data: newUser, error: dbError } = await supabaseAdmin
      .from("usuarios")
      .insert({
        email: email.toLowerCase().trim(),
        nombre: nombre.trim(),
        password_hash: passwordHash,
        plan: userPlan,
      })
      .select("id, email, nombre")
      .single();

    if (dbError || !newUser) {
      console.error("Error creating user:", dbError);
      return NextResponse.json(
        { error: "Error al crear la cuenta. Intenta de nuevo." },
        { status: 500 }
      );
    }

    // Create session
    const token = await createSession({
      userId: newUser.id,
      email: newUser.email,
      nombre: newUser.nombre,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      exito: true,
      usuario: {
        id: newUser.id,
        email: newUser.email,
        nombre: newUser.nombre,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
