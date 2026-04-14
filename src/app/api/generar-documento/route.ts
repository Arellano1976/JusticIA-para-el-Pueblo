import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic/client";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  construirPrompt,
  procesarRespuestaIA,
  validarRequisitos,
} from "@/lib/skills/skill-generador-juridico";
import { getPrecio } from "@/config/precios";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tipoEscrito, estadoRepublica, datosFormulario } = body;

    if (!tipoEscrito || !estadoRepublica || !datosFormulario) {
      return NextResponse.json(
        { error: "Faltan datos requeridos." },
        { status: 400 }
      );
    }

    // Check auth — optional for generation (user can preview without login)
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Validar campos requeridos
    const validacion = validarRequisitos(tipoEscrito, datosFormulario);
    if (!validacion.valido) {
      return NextResponse.json(
        {
          error: `Nos faltan algunos datos: ${validacion.faltantes.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // ── PASO 1: Clasificar (Skill 4) ──────────────────────
    const planUsuario = "gratuito"; // Default; will read from DB when user is logged in

    // ── PASO 2: Construir prompt (Skill 5A/5B) ───────────
    const prompt = construirPrompt({
      tipoEscrito,
      estadoRepublica,
      datosFormulario,
      planUsuario,
    });

    // ── PASO 3: Generar con IA (Anthropic API) ────────────
    let respuestaTexto = "";
    try {
      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-6-20250514",
        max_tokens: 12000,
        messages: [{ role: "user", content: prompt }],
      });

      respuestaTexto =
        message.content[0].type === "text" ? message.content[0].text : "";
    } catch (aiError: any) {
      console.error("Anthropic API error:", aiError?.message || aiError);
      return NextResponse.json(
        { error: "Error al generar el documento con IA. Verifica tu API key." },
        { status: 502 }
      );
    }

    if (!respuestaTexto) {
      return NextResponse.json(
        { error: "La IA no generó contenido. Intenta de nuevo." },
        { status: 500 }
      );
    }

    // ── PASO 4: Procesar respuesta (Skills 6+7) ──────────
    const documentoGenerado = procesarRespuestaIA(respuestaTexto);

    // Guardar en base de datos
    const precio = getPrecio(tipoEscrito);

    // Use admin client to bypass RLS — document belongs to user if logged in,
    // or to a placeholder if not. This allows preview without auth.
    const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any

    const insertData: Record<string, any> = {
      tipo_escrito: tipoEscrito,
      estado_republica: estadoRepublica,
      estado: "generado",
      datos_formulario: datosFormulario,
      texto_generado: documentoGenerado.textoCompleto,
      precio_cobrado: precio,
    };

    // If user is authenticated, associate the document with them
    if (user) {
      insertData.usuario_id = user.id;
    }

    const { data: documento, error: dbError } = await admin
      .from("documentos")
      .insert(insertData)
      .select("id")
      .single();

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      // If DB save fails, still return the generated text so user can see preview
      // Generate a temporary ID
      const tempId = crypto.randomUUID();
      return NextResponse.json({
        documentoId: tempId,
        textoGenerado: documentoGenerado.textoCompleto,
        guardado: false,
        exito: true,
      });
    }

    return NextResponse.json({
      documentoId: documento.id,
      exito: true,
    });
  } catch (error: any) {
    console.error("Error generating document:", error?.message || error);
    return NextResponse.json(
      { error: "Error interno del servidor. Intenta de nuevo." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID requerido." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Try to get document — if user is logged in, filter by user_id
  // If not logged in, try to get by ID only (for preview)
  const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
  let query = admin
    .from("documentos")
    .select("id, tipo_escrito, texto_generado, precio_cobrado, estado")
    .eq("id", id);

  if (user) {
    query = query.eq("usuario_id", user.id);
  }

  const { data: documento } = await query.single();

  if (!documento) {
    return NextResponse.json(
      { error: "Documento no encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json(documento);
}
