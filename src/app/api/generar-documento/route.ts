import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "@/lib/anthropic/client";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { construirPromptConDrive, procesarRespuestaIA } from "@/lib/skills/skill-generador-juridico";
import { getPrecio } from "@/config/precios";
import { getSession } from "@/lib/auth/session";
import { isAdmin } from "@/config/admin";

// Vercel: permitir hasta 5 minutos para generación con IA
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  try {
    const { tipoEscrito, estadoRepublica, datosFormulario, documentoId: existingDocId } =
      await request.json();

    if (!tipoEscrito || !estadoRepublica || !datosFormulario) {
      return NextResponse.json(
        { error: "Faltan datos requeridos." },
        { status: 400 }
      );
    }

    const session = await getSession();

    // Los usuarios anónimos pueden generar documentos; el registro es
    // obligatorio solo antes del pago.
    const esAdmin = session ? isAdmin(session.email) : false;

    // Check subscription status for authenticated, non-admin users
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = supabaseAdmin as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let usuario: any = null;

    if (session) {
      const { data: usuarioData } = await admin
        .from("usuarios")
        .select("plan, plan_tipo, documentos_mes_actual, mes_conteo, plan_inicio, plan_fin")
        .eq("id", session.userId)
        .single();
      usuario = usuarioData;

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
    }

    // ── Pay-first enforcement (server-side) ──────────────────────────────────
    // Non-admin users MUST provide a documentoId that is already in "pagado" state.
    // This prevents document generation without payment regardless of frontend state.
    if (!esAdmin) {
      if (!existingDocId) {
        return NextResponse.json(
          { error: "Se requiere completar el pago antes de generar el documento." },
          { status: 402 }
        );
      }
      const { data: docPago } = await supabaseAdmin
        .from("documentos")
        .select("estado")
        .eq("id", existingDocId)
        .single();
      if (!docPago || (docPago.estado !== "pagado" && docPago.estado !== "descargado")) {
        return NextResponse.json(
          { error: "El pago de este documento no ha sido confirmado. Completa el pago primero." },
          { status: 402 }
        );
      }
    }
    // ─────────────────────────────────────────────────────────────────────────

    // Build the prompt for the AI — tries Google Drive first, falls back to web_search
    const { prompt, tieneContextoDrive } = await construirPromptConDrive({
      tipoEscrito,
      estadoRepublica,
      datosFormulario,
      planUsuario: "gratuito",
    });

    // Si Drive proporcionó la legislación, reducir búsquedas web a 2
    const maxBusquedasWeb = tieneContextoDrive ? 2 : 5;

    if (tieneContextoDrive) {
      console.log(`[API] Legislación Drive cargada — búsquedas web limitadas a ${maxBusquedasWeb}`);
    } else {
      console.log(`[API] Sin contexto Drive — usando hasta ${maxBusquedasWeb} búsquedas web`);
    }

    // Sonnet para documentos complejos (amparos y contestaciones); Haiku para el resto
    const TIPOS_SONNET = ["contestacion_demanda", "amparo_indirecto_penal", "amparo_indirecto_familiar", "amparo_indirecto_laboral"];
    const esSonnet = TIPOS_SONNET.includes(tipoEscrito);
    const esAmparo = tipoEscrito.startsWith("amparo_");
    const modeloIA = esSonnet ? "claude-sonnet-4-6" : "claude-haiku-4-5-20251001";
    // ── Configuración de tokens y herramientas por tipo ──────────────────────
    // Para amparo_indirecto_penal (IMSS): el prompt especializado ya contiene
    // toda la legislación → no necesita web_search. Sin ese tool el SDK no agrega
    // el header "web-search-2025-03-05", evitando conflicto con "output-128k".
    // Para todos los demás tipos: web_search habilitado, tokens estándar.
    const esAmparoIMSS = tipoEscrito === "amparo_indirecto_penal";
    const maxTokens = esAmparo ? 32000 : 8000;

    const webSearchTool = {
      type: "web_search_20250305" as const,
      name: "web_search" as const,
      max_uses: maxBusquedasWeb,
      allowed_domains: [
        "sjf2.scjn.gob.mx",
        "legislacion.scjn.gob.mx",
        "www.diputados.gob.mx",
        "vlex.com.mx",
        "mexico.justia.com",
        "www.gob.mx",
        "dof.gob.mx",
        "congresojal.gob.mx",
        "legislacion.edomex.gob.mx",
      ],
    };

    const mensajeParams = {
      model: modeloIA,
      max_tokens: maxTokens,
      // Amparo IMSS no necesita web_search → evita conflicto de betas
      ...(esAmparoIMSS ? {} : { tools: [webSearchTool] }),
      messages: [
        {
          role: "user" as const,
          content: tieneContextoDrive
            ? `Genera el documento legal completo. La legislación aplicable ya está incluida en las instrucciones del sistema — úsala para fundar el documento. Solo usa la búsqueda web para verificar el nombre oficial del juzgado y las autoridades responsables.`
            : prompt,
        },
      ],
      system: tieneContextoDrive
        ? prompt
        : "Eres un abogado mexicano experto con más de 20 años de experiencia litigando en tribunales mexicanos. Tu única función en esta conversación es generar el documento jurídico formal completo. REGLA ABSOLUTA: tu respuesta debe comenzar directamente con el epígrafe del documento (línea que empieza con 'Quejoso:', 'Expediente:', 'Carpeta de Investigación:', 'Actor:', 'Denunciante:', o directamente con la autoridad destinataria). NUNCA incluyas: resultados de búsquedas web, análisis previos, 'RESULTADO DEL PASO', comentarios sobre lo que encontraste, ni ningún texto introductorio. Ejecuta tus búsquedas en silencio y escribe solo el documento.",
    };

    // claude-sonnet-4-6 soporta hasta 64 000 tokens de salida de forma nativa.
    // El SDK lanza error si timeout >= 600 s (10 min), requiriendo streaming.
    // Pasando timeout: 290 000 ms (< 10 min) se bypasea esa validación y
    // la llamada procede de forma sincrónica dentro del maxDuration de Vercel (300 s).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const message = await anthropic.messages.create(mensajeParams as any, {
      timeout: 290_000,
    });

    const respuestaTexto = message.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n\n");

    const documentoGenerado = procesarRespuestaIA(respuestaTexto);

    // Save to database
    const precio = esAdmin ? 0 : getPrecio(tipoEscrito);
    let documento: { id: string } | null = null;
    let dbError: any = null;

    if (existingDocId) {
      // Pay-first flow: update existing document record with generated text
      const { error: updateErr } = await supabaseAdmin
        .from("documentos")
        .update({
          datos_formulario: datosFormulario,
          texto_generado: documentoGenerado.textoCompleto,
          estado: "pagado", // Ya pagado antes del formulario, mantener como pagado
        })
        .eq("id", existingDocId);
      dbError = updateErr;
      documento = updateErr ? null : { id: existingDocId };
    } else {
      // Original flow: create new document record
      const { data: doc, error: insertErr } = await supabaseAdmin
        .from("documentos")
        .insert({
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          usuario_id: (session ? session.userId : null) as any,
          tipo_escrito: tipoEscrito,
          estado_republica: estadoRepublica,
          estado: esAdmin ? "pagado" : "generado",
          datos_formulario: datosFormulario,
          texto_generado: documentoGenerado.textoCompleto,
          precio_cobrado: precio,
        })
        .select("id")
        .single();
      dbError = insertErr;
      documento = doc;
    }

    if (dbError) {
      return NextResponse.json(
        { error: "Error al guardar el documento." },
        { status: 500 }
      );
    }

    // Increment monthly document counter for authenticated plan users (skip for admins)
    if (session && !esAdmin && usuario && (usuario.plan_tipo === "mensual" || usuario.plan_tipo === "diamante")) {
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
      documentoId: documento!.id,
      exito: true,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    const stack = error instanceof Error ? error.stack : "";
    // Log completo para diagnóstico en Vercel
    console.error("GENERAR_DOC_ERROR:", JSON.stringify({ msg, stack: stack?.slice(0, 500) }));
    return NextResponse.json(
      // Exponer msg directamente para diagnóstico — revertir después de solucionar
      { error: msg || "Error interno del servidor.", detalle: msg },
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

  // Build query — authenticated users can only access their own documents;
  // anonymous users can access documents that have no owner (usuario_id IS NULL).
  // Service role (supabaseAdmin) bypasses RLS, so we enforce access control here.
  let query = supabaseAdmin
    .from("documentos")
    .select("id, tipo_escrito, texto_generado, precio_cobrado, estado, estado_republica, datos_formulario")
    .eq("id", id);

  if (session) {
    // Authenticated: either it's their document, or it's anonymous (will be claimed)
    query = query.or(`usuario_id.eq.${session.userId},usuario_id.is.null`);
  } else {
    // Anonymous: only show documents that have no owner yet
    query = query.is("usuario_id", null);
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
