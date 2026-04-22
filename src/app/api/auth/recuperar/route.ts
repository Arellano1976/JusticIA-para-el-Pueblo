import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "El correo electrónico es obligatorio." },
        { status: 400 }
      );
    }

    // Check if user exists
    const { data: usuario } = await supabaseAdmin
      .from("usuarios")
      .select("id, email, nombre")
      .eq("email", email.toLowerCase().trim())
      .single();

    if (!usuario) {
      // Don't reveal if the email exists or not for security
      return NextResponse.json({
        exito: true,
        mensaje: "Si el correo está registrado, recibirás instrucciones para recuperar tu contraseña.",
      });
    }

    // Generate a temporary password
    const tempPassword = Math.random().toString(36).slice(-8) + "A1!";
    const passwordHash = await bcrypt.hash(tempPassword, 12);

    // Update the user's password
    const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    await admin
      .from("usuarios")
      .update({ password_hash: passwordHash })
      .eq("id", usuario.id);

    // In production, you would send this via email/SMS
    console.log(`[RECUPERAR] Contraseña temporal para ${email}: ${tempPassword}`);

    return NextResponse.json({
      exito: true,
      mensaje: `Tu nueva contraseña temporal es: ${tempPassword} — Cámbiala después de iniciar sesión.`,
    });
  } catch (error) {
    console.error("Recovery error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
