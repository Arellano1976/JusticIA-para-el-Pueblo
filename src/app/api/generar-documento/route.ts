import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "@/lib/anthropic/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { construirPromptConDrive, procesarRespuestaIA } from "@/lib/skills/skill-generador-juridico";
import { getPrecio } from "@/config/precios";
import { getSession } from "@/lib/auth/session";
import { isAdmin } from "@/config/admin";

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

    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "Necesitas iniciar sesión." },
        { status: 401 }
      );
    }

    // Admin users bypass all subscription/payment checks
    const esAdmin = isAdmin(session.email);

    // Check subscription status for plan users (skip for admins)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = supabaseAdmin as any;
    let { data: usuario } = await admin
      .from("usuarios")
      .select("plan, plan_tipo, documentos_mes_actual, mes_conteo, plan_inicio, plan_fin")
      .eq("id", session.userId)
      .single();

    // Safety net: if the user has a Supabase Auth session but no profile row,
    // create it on the fly so the FK constraint on documentos.usuario_id never fails.
    if (!usuario) {
      await admin.from("usuarios").insert({
        id: session.userId,
        email: session.email,
        nombre: session.nombre || session.email.split("@")[0] || "Usuario",
        password_hash: "",
        plan: "gratuito",
        plan_tipo: "gratuito",
      }).select("plan, plan_tipo, documentos_mes_actual, mes_conteo, plan_inicio, plan_fin").single()
        .then(({ data }: { data: typeof usuario }) => { usuario = data; });
    }

    if (usuario && !esAdmin) {
      const mesActual = new Date().toISOString().slice(0, 7); // "2026-04"

      // Reset counter if new month
      if (usuario.mes_conteo !== mesActual) {
        await admin
          .from("usuarios")
          .update({ documentos_mes_actual: 0, mes_conteo: mesActual })
          .eq("id", session.userId);
        usuario.documentos_mes_actual = 0;
      }

      // Verify subscription is active for plan users
      if (usuario.plan_tipo === "mensual" || usuario.plan_tipo === "diamante") {
        if (usuario.plan_fin && new Date(usuario.plan_fin) < new Date()) {
          return NextResponse.json(
            { error: "Tu suscripción ha vencido. Renueva tu plan para continuar." },
            { status: 403 }
          );
        }
      }
    }

    // Build the prompt for the AI — tries Google Drive first, falls back to web_search
    const { prompt, tieneContextoDrive } = await construirPromptConDrive({
      tipoEscrito,
      estadoRepublica,
      datosFormulario,
      planUsuario: "gratuito",
    });

    // Si Drive proporcionó la legislación, reducir búsquedas web a 2
    // (solo para verificar nombre oficial del juzgado y autoridades).
    // Sin Drive, se usan hasta 5 búsquedas para localizar artículos vigentes.
    const maxBusquedasWeb = tieneContextoDrive ? 2 : 5;

    if (tieneContextoDrive) {
      console.log(
        `[API] Legislación Drive cargada — búsquedas web limitadas a ${maxBusquedasWeb}`
      );
    } else {
      console.log(
        `[API] Sin contexto Drive — usando hasta ${maxBusquedasWeb} búsquedas web`
      );
    }

    // Selección de modelo según tipo de escrito:
    // - Documentos simples (denuncia, querella): Haiku 4.5 (menor costo)
    // - Documentos complejos (alimentos, divorcio, contestación, amparo): Sonnet 4.6
    const TIPOS_SIMPLES = ["denuncia_mp", "querella"];
    const esSimple = TIPOS_SIMPLES.includes(tipoEscrito);
    const esAmparo = tipoEscrito.startsWith("amparo_");
    const modeloIA = esSimple ? "claude-haiku-4-5-20251001" : "claude-sonnet-4-6";
    const maxTokens = esAmparo ? 16000 : 12000;

    const message = await anthropic.messages.create({
      model: modeloIA,
      max_tokens: maxTokens,
      tools: [
        {
          type: "web_search_20250305" as const,
          name: "web_search" as const,
          max_uses: maxBusquedasWeb,
          // Restringir dominios a fuentes jurídicas mexicanas confiables
          allowed_domains: [
            "sjf2.scjn.gob.mx",           // Semanario Judicial de la Federación
            "legislacion.scjn.gob.mx",      // Legislación federal SCJN
            "www.diputados.gob.mx",         // Leyes federales vigentes
            "vlex.com.mx",                  // Base jurídica mexicana
            "mexico.justia.com",            // Justia México (legislación)
            "www.gob.mx",                   // Gobierno de México
            "dof.gob.mx",                   // Diario Oficial de la Federación
            "congresojal.gob.mx",           // Congreso de Jalisco (ejemplo estatal)
            "legislacion.edomex.gob.mx",    // Legislación Estado de México
          ],
        },
      ],
      messages: [
        {
          role: "user",
          content: tieneContextoDrive
            ? `Genera el documento legal completo. La legislación aplicable ya está incluida en las instrucciones del sistema — úsala para fundar el documento. Solo usa la búsqueda web para verificar el nombre oficial del juzgado y las autoridades responsables.`
            : prompt,
        },
      ],
      system: tieneContextoDrive ? prompt : undefined,
    });

    // Extract text from response — with web_search tool, there may be multiple
    // content blocks (text, web_search_tool_result, etc.). Concatenate all text blocks.
    const respuestaTexto = message.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n\n");

    // Process the AI response
    const documentoGenerado = procesarRespuestaIA(respuestaTexto);

    // Save to database — admin documents are free and marked as paid immediately
    const precio = esAdmin ? 0 : getPrecio(tipoEscrito);
    const { data: documento, error: dbError } = await supabaseAdmin
      .from("documentos")
      .insert({
        usuario_id: session.userId,
        tipo_escrito: tipoEscrito,
        estado_republica: estadoRepublica,
        estado: esAdmin ? "pagado" : "generado",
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

    // Increment monthly document counter for plan users (skip for admins)
    if (!esAdmin && usuario && (usuario.plan_tipo === "mensual" || usuario.plan_tipo === "diamante")) {
      const mesActual = new Date().toISOString().slice(0, 7);
      await admin
        .from("usuarios")
        .update({
          documentos_mes_actual: (usuario.documentos_mes_actual || 0) + 1,
          mes_conteo: mesActual,
        })
        .eq("id", session.userId);
    }

    return NextResponse.json({
      documentoId: documento.id,
      exito: true,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    const stack = error instanceof Error ? error.stack : "";
    console.error("Error generating document:", msg, stack);
    return NextResponse.json(
      { error: "Error interno del servidor.", detalle: msg },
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

  const session = await getSession();

  if (!session) {
    return NextResponse.json(
      { error: "Necesitas iniciar sesión." },
      { status: 401 }
    );
  }

  const { data: documento } = await supabaseAdmin
    .from("documentos")
    .select("id, tipo_escrito, texto_generado, precio_cobrado, estado")
    .eq("id", id)
    .eq("usuario_id", session.userId)
    .single();

  if (!documento) {
    return NextResponse.json(
      { error: "Documento no encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json(documento);
}
