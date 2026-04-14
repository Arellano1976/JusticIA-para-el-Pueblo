import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic/client";
import { createClient } from "@/lib/supabase/server";
import {
  clasificarEscrito,
  construirPrompt,
  procesarRespuestaIA,
  validarRequisitos,
} from "@/lib/skills/skill-generador-juridico";
import { getPrecio } from "@/config/precios";

export async function POST(request: NextRequest) {
  try {
    const { tipoEscrito, estadoRepublica, datosFormulario } =
      await request.json();

    if (!tipoEscrito || !estadoRepublica || !datosFormulario) {
      return NextResponse.json(
        { error: "Faltan datos requeridos." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Necesitas iniciar sesión." },
        { status: 401 }
      );
    }

    // Validar campos requeridos
    const validacion = validarRequisitos(tipoEscrito, datosFormulario);
    if (!validacion.valido) {
      return NextResponse.json(
        {
          error: `Faltan datos requeridos: ${validacion.faltantes.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // ── PASO 1: Clasificar (Skill 4) ──────────────────────
    // Determinar plan del usuario para seleccionar módulo A o B
    const planUsuario = "gratuito"; // TODO: leer de la tabla usuarios
    const clasificacion = clasificarEscrito(
      tipoEscrito,
      estadoRepublica,
      planUsuario
    );

    // ── PASO 2: Construir prompt (Skill 5A) ───────────────
    const prompt = construirPrompt({
      tipoEscrito,
      estadoRepublica,
      datosFormulario,
      planUsuario,
    });

    // ── PASO 3: Generar con IA (Anthropic API) ────────────
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6-20250514",
      max_tokens: 12000,
      messages: [{ role: "user", content: prompt }],
    });

    const respuestaTexto =
      message.content[0].type === "text" ? message.content[0].text : "";

    // ── PASO 4: Procesar respuesta (Skills 6+7) ──────────
    const documentoGenerado = procesarRespuestaIA(respuestaTexto);

    // Guardar en base de datos
    const precio = getPrecio(tipoEscrito);
    const { data: documento, error: dbError } = await supabase
      .from("documentos")
      .insert({
        usuario_id: user.id,
        tipo_escrito: tipoEscrito,
        estado_republica: estadoRepublica,
        estado: "generado",
        datos_formulario: datosFormulario,
        texto_generado: documentoGenerado.textoCompleto,
        precio_cobrado: precio,
      })
      .select("id")
      .single();

    if (dbError) {
      return NextResponse.json(
        { error: "Error al guardar el documento." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      documentoId: documento.id,
      exito: true,
    });
  } catch (error) {
    console.error("Error generating document:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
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

  if (!user) {
    return NextResponse.json(
      { error: "Necesitas iniciar sesión." },
      { status: 401 }
    );
  }

  const { data: documento } = await supabase
    .from("documentos")
    .select("id, tipo_escrito, texto_generado, precio_cobrado, estado")
    .eq("id", id)
    .eq("usuario_id", user.id)
    .single();

  if (!documento) {
    return NextResponse.json(
      { error: "Documento no encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json(documento);
}
