import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic/client";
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

    // ── PASO 1 + 2: Clasificar y construir prompt ─────────
    const planUsuario = "gratuito";
    let prompt: string;
    try {
      prompt = construirPrompt({
        tipoEscrito,
        estadoRepublica,
        datosFormulario,
        planUsuario,
      });
    } catch (promptError: any) {
      console.error("Error building prompt:", promptError?.message);
      return NextResponse.json(
        { error: `Error al preparar el documento: ${promptError?.message}` },
        { status: 500 }
      );
    }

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
      const errorMsg = aiError?.message || String(aiError);
      console.error("Anthropic API error:", errorMsg);

      if (errorMsg.includes("auth") || errorMsg.includes("API key") || errorMsg.includes("401")) {
        return NextResponse.json(
          { error: "La API key de Anthropic no es válida. Revisa tu archivo .env.local." },
          { status: 502 }
        );
      }
      if (errorMsg.includes("model")) {
        return NextResponse.json(
          { error: "El modelo de IA solicitado no está disponible. Contacta soporte." },
          { status: 502 }
        );
      }
      return NextResponse.json(
        { error: `Error al conectar con la IA: ${errorMsg}` },
        { status: 502 }
      );
    }

    if (!respuestaTexto) {
      return NextResponse.json(
        { error: "La IA no generó contenido. Intenta de nuevo." },
        { status: 500 }
      );
    }

    // ── PASO 4: Procesar respuesta ────────────────────────
    const documentoGenerado = procesarRespuestaIA(respuestaTexto);
    const precio = getPrecio(tipoEscrito);

    // ── Intentar guardar en Supabase (opcional) ───────────
    let documentoId: string | null = null;
    try {
      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();

      const { supabaseAdmin } = await import("@/lib/supabase/admin");
      const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any

      const insertData: Record<string, any> = {
        tipo_escrito: tipoEscrito,
        estado_republica: estadoRepublica,
        estado: "generado",
        datos_formulario: datosFormulario,
        texto_generado: documentoGenerado.textoCompleto,
        precio_cobrado: precio,
      };

      if (user) {
        insertData.usuario_id = user.id;
      }

      const { data: doc, error: dbError } = await admin
        .from("documentos")
        .insert(insertData)
        .select("id")
        .single();

      if (!dbError && doc) {
        documentoId = doc.id;
      } else {
        console.error("DB save failed (non-blocking):", dbError?.message);
      }
    } catch (dbErr: any) {
      console.error("DB connection failed (non-blocking):", dbErr?.message);
    }

    // Return the generated text always — the frontend will store it
    return NextResponse.json({
      documentoId: documentoId || crypto.randomUUID(),
      textoGenerado: documentoGenerado.textoCompleto,
      tipoEscrito,
      precioCobrado: precio,
      guardadoEnBD: !!documentoId,
      exito: true,
    });
  } catch (error: any) {
    console.error("Unhandled error in generar-documento:", error?.message || error);
    return NextResponse.json(
      { error: `Error inesperado: ${error?.message || "Intenta de nuevo."}` },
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

  // Try to load from Supabase
  try {
    const { supabaseAdmin } = await import("@/lib/supabase/admin");
    const admin = supabaseAdmin as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    const { data: documento } = await admin
      .from("documentos")
      .select("id, tipo_escrito, texto_generado, precio_cobrado, estado")
      .eq("id", id)
      .single();

    if (documento) {
      return NextResponse.json(documento);
    }
  } catch {
    // DB not available — frontend will use localStorage
  }

  return NextResponse.json(
    { error: "Documento no encontrado en la base de datos." },
    { status: 404 }
  );
}
