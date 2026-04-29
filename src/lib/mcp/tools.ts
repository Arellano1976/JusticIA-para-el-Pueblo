import { supabaseAdmin } from "@/lib/supabase/admin";
import { stripe } from "@/lib/stripe/client";
import { construirPrompt, procesarRespuestaIA } from "@/lib/skills/skill-generador-juridico";
import { getPrecio } from "@/config/precios";
import { ESCRITOS } from "@/config/escritos";
import Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "@/lib/anthropic/client";

const APP_URL = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "https://www.justiciaparaelpueblo.com";

// ─── Definiciones de herramientas MCP ────────────────────────────────────────

export function getMCPTools() {
  return [
    {
      name: "listar_tipos_escritos",
      description: "Lista todos los tipos de documentos legales disponibles con su precio en MXN. No requiere autenticación.",
      inputSchema: {
        type: "object",
        properties: {},
        required: [],
      },
    },
    {
      name: "generar_documento",
      description: "Genera un documento legal mexicano con los datos proporcionados. Requiere API key. Devuelve un documento_id y la vista previa con marca de agua.",
      inputSchema: {
        type: "object",
        properties: {
          tipo_escrito: {
            type: "string",
            description: "Tipo de escrito: demanda_alimentos, denuncia_mp, divorcio_voluntario, querella, contestacion_demanda, amparo_indirecto_penal, amparo_indirecto_familiar, amparo_indirecto_laboral",
          },
          estado_republica: {
            type: "string",
            description: "Estado de México donde se presentará el documento (ej: 'Jalisco', 'Ciudad de México')",
          },
          datos_formulario: {
            type: "object",
            description: "Objeto con los datos del caso. Los campos varían por tipo de escrito.",
          },
        },
        required: ["tipo_escrito", "estado_republica", "datos_formulario"],
      },
    },
    {
      name: "obtener_estado_documento",
      description: "Consulta el estado y precio de un documento generado. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {
          documento_id: { type: "string", description: "ID del documento generado" },
        },
        required: ["documento_id"],
      },
    },
    {
      name: "crear_enlace_pago",
      description: "Opción B: Crea un enlace de pago de Stripe para que el usuario pague el documento. Devuelve una URL de checkout. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {
          documento_id: { type: "string", description: "ID del documento a pagar" },
        },
        required: ["documento_id"],
      },
    },
    {
      name: "cobrar_tarjeta_guardada",
      description: "Opción C: Cobra automáticamente con la tarjeta guardada del usuario. El usuario debe haber guardado una tarjeta previamente. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {
          documento_id: { type: "string", description: "ID del documento a pagar" },
        },
        required: ["documento_id"],
      },
    },
    {
      name: "obtener_enlace_descarga",
      description: "Obtiene un enlace de descarga temporal (15 min) del documento en formato Word o PDF. El documento debe estar pagado. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {
          documento_id: { type: "string", description: "ID del documento pagado" },
          formato: { type: "string", enum: ["docx", "pdf"], description: "Formato del archivo" },
        },
        required: ["documento_id", "formato"],
      },
    },
    {
      name: "obtener_enlace_guardar_tarjeta",
      description: "Genera un enlace de Stripe para que el usuario guarde su tarjeta y pueda usar cobro automático (Opción C) en el futuro. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {},
        required: [],
      },
    },
    {
      name: "verificar_tarjeta_guardada",
      description: "Verifica si el usuario tiene una tarjeta guardada para cobro automático. Requiere API key.",
      inputSchema: {
        type: "object",
        properties: {},
        required: [],
      },
    },
  ];
}

// ─── Implementaciones de herramientas ────────────────────────────────────────

export async function callMCPTool(
  name: string,
  args: Record<string, unknown>,
  userId: string | null
): Promise<{ content: Array<{ type: string; text: string }> }> {
  const db = supabaseAdmin as any;

  function ok(text: string) {
    return { content: [{ type: "text", text }] };
  }
  function err(text: string) {
    return { content: [{ type: "text", text: `❌ ${text}` }] };
  }

  switch (name) {
    // ── Listar tipos de escritos ────────────────────────────────────────────
    case "listar_tipos_escritos": {
      const lista = ESCRITOS.map((e) => {
        const precio = getPrecio(e.id) / 100;
        return `• **${e.nombre}** (${e.id}) — $${precio} MXN`;
      }).join("\n");
      return ok(`📄 Documentos legales disponibles en JusticIA para el Pueblo:\n\n${lista}\n\nPara generar un documento usa la herramienta \`generar_documento\`.`);
    }

    // ── Generar documento ───────────────────────────────────────────────────
    case "generar_documento": {
      if (!userId) return err("Se requiere API key.");
      const { tipo_escrito, estado_republica, datos_formulario } = args as any;

      const prompt = construirPrompt({ tipoEscrito: tipo_escrito, estadoRepublica: estado_republica, datosFormulario: datos_formulario });
      // Sonnet 4.7 solo para documentos complejos; todo lo demás usa Haiku (fase de prueba)
      const TIPOS_SONNET = ["contestacion_demanda"];
      const esSonnet = TIPOS_SONNET.includes(tipo_escrito) || tipo_escrito?.startsWith("amparo_");
      const esAmparo = tipo_escrito?.startsWith("amparo_");
      const modeloIA = esSonnet ? "claude-sonnet-4-7" : "claude-haiku-4-5-20251001";
      const maxTokens = esAmparo ? 16000 : 12000;

      const message = await anthropic.messages.create({
        model: modeloIA,
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      });

      const respuestaTexto = message.content
        .filter((b): b is Anthropic.TextBlock => b.type === "text")
        .map((b) => b.text)
        .join("\n\n");

      const documentoGenerado = procesarRespuestaIA(respuestaTexto);
      const precio = getPrecio(tipo_escrito);

      const { data: doc, error } = await db
        .from("documentos")
        .insert({
          usuario_id: userId,
          tipo_escrito,
          estado_republica,
          estado: "generado",
          datos_formulario: datos_formulario,
          texto_generado: documentoGenerado.textoCompleto,
          precio_cobrado: precio,
        })
        .select("id")
        .single();

      if (error) return err("No se pudo guardar el documento.");

      const vistaPrevia = documentoGenerado.textoCompleto.slice(0, 800) + "\n\n[...] ⚠️ Vista previa — documento incompleto sin pago.";

      return ok(
        `✅ Documento generado correctamente.\n\n**ID del documento:** \`${doc.id}\`\n**Precio:** $${precio / 100} MXN\n\n📄 **Vista previa:**\n\n${vistaPrevia}\n\n---\nPara obtener el documento completo sin marca de agua:\n- Usa \`crear_enlace_pago\` para pagar con tarjeta (se abre en el navegador)\n- Usa \`cobrar_tarjeta_guardada\` si ya tienes una tarjeta guardada`
      );
    }

    // ── Estado del documento ────────────────────────────────────────────────
    case "obtener_estado_documento": {
      if (!userId) return err("Se requiere API key.");
      const { documento_id } = args as any;

      const { data: doc } = await db
        .from("documentos")
        .select("id, tipo_escrito, estado, precio_cobrado, created_at")
        .eq("id", documento_id)
        .eq("usuario_id", userId)
        .single();

      if (!doc) return err("Documento no encontrado.");

      const estados: Record<string, string> = {
        borrador: "📝 Borrador",
        generado: "⏳ Generado — pendiente de pago",
        pagado: "✅ Pagado — listo para descargar",
        descargado: "📥 Descargado",
      };

      return ok(
        `📄 **Estado del documento**\n\nID: \`${doc.id}\`\nTipo: ${doc.tipo_escrito}\nEstado: ${estados[doc.estado] || doc.estado}\nPrecio: $${(doc.precio_cobrado || 0) / 100} MXN`
      );
    }

    // ── Crear enlace de pago (Opción B) ─────────────────────────────────────
    case "crear_enlace_pago": {
      if (!userId) return err("Se requiere API key.");
      const { documento_id } = args as any;

      const { data: doc } = await db
        .from("documentos")
        .select("id, tipo_escrito, precio_cobrado, estado")
        .eq("id", documento_id)
        .eq("usuario_id", userId)
        .single();

      if (!doc) return err("Documento no encontrado.");
      if (doc.estado === "pagado" || doc.estado === "descargado") {
        return ok("✅ Este documento ya está pagado. Usa `obtener_enlace_descarga` para descargarlo.");
      }

      const { data: usuario } = await db.from("usuarios").select("email").eq("id", userId).single();

      const nombresEscritos: Record<string, string> = {
        demanda_alimentos: "Demanda de pensión alimenticia",
        denuncia_mp: "Denuncia ante Ministerio Público",
        divorcio_voluntario: "Divorcio voluntario",
        querella: "Querella penal",
        contestacion_demanda: "Contestación de demanda civil",
        amparo_indirecto_penal: "Amparo indirecto (penal)",
        amparo_indirecto_familiar: "Amparo indirecto (familiar)",
        amparo_indirecto_laboral: "Amparo indirecto (laboral)",
      };

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        currency: "mxn",
        line_items: [{
          price_data: {
            currency: "mxn",
            product_data: {
              name: nombresEscritos[doc.tipo_escrito] || "Documento legal",
              description: "Documento legal completo en formato Word y PDF, sin marca de agua.",
            },
            unit_amount: doc.precio_cobrado || 24900,
          },
          quantity: 1,
        }],
        mode: "payment",
        success_url: `${APP_URL}/pago/exito?documento_id=${documento_id}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${APP_URL}/pago/${documento_id}`,
        metadata: { documento_id, usuario_id: userId },
        customer_email: usuario?.email,
      });

      await db.from("pagos").insert({
        documento_id,
        usuario_id: userId,
        monto: doc.precio_cobrado || 24900,
        estado: "pendiente",
        stripe_session: session.id,
      });

      return ok(
        `💳 **Enlace de pago generado**\n\nHaz clic en el siguiente enlace para completar el pago de $${(doc.precio_cobrado || 24900) / 100} MXN:\n\n🔗 ${session.url}\n\n_El enlace expira en 24 horas. Después del pago podrás descargar el documento con \`obtener_enlace_descarga\`._`
      );
    }

    // ── Cobro automático con tarjeta guardada (Opción C) ────────────────────
    case "cobrar_tarjeta_guardada": {
      if (!userId) return err("Se requiere API key.");
      const { documento_id } = args as any;

      const { data: metodoPago } = await db
        .from("stripe_metodos_pago")
        .select("stripe_customer_id, stripe_payment_method_id, ultimo4, marca")
        .eq("usuario_id", userId)
        .eq("activo", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (!metodoPago) {
        return ok(
          `⚠️ No tienes una tarjeta guardada para cobro automático.\n\nUsa \`obtener_enlace_guardar_tarjeta\` para guardar tu tarjeta y la próxima vez el cobro será instantáneo.\n\nAlternativamente, usa \`crear_enlace_pago\` para pagar ahora.`
        );
      }

      const { data: doc } = await db
        .from("documentos")
        .select("id, tipo_escrito, precio_cobrado, estado")
        .eq("id", documento_id)
        .eq("usuario_id", userId)
        .single();

      if (!doc) return err("Documento no encontrado.");
      if (doc.estado === "pagado" || doc.estado === "descargado") {
        return ok("✅ Este documento ya está pagado. Usa `obtener_enlace_descarga` para descargarlo.");
      }

      const monto = doc.precio_cobrado || 24900;

      // Crear PaymentIntent con la tarjeta guardada
      const paymentIntent = await stripe.paymentIntents.create({
        amount: monto,
        currency: "mxn",
        customer: metodoPago.stripe_customer_id,
        payment_method: metodoPago.stripe_payment_method_id,
        confirm: true,
        off_session: true,
        metadata: { documento_id, usuario_id: userId },
      });

      if (paymentIntent.status === "succeeded") {
        // Marcar como pagado
        await db.from("documentos").update({ estado: "pagado" }).eq("id", documento_id);
        await db.from("pagos").insert({
          documento_id,
          usuario_id: userId,
          monto,
          estado: "completado",
          stripe_session: paymentIntent.id,
          stripe_payment: paymentIntent.id,
        });

        return ok(
          `✅ **Pago exitoso**\n\nSe cobró $${monto / 100} MXN a tu tarjeta ${metodoPago.marca?.toUpperCase()} terminada en ${metodoPago.ultimo4}.\n\nUsa \`obtener_enlace_descarga\` con el formato "docx" o "pdf" para descargar tu documento.`
        );
      } else {
        return err(`El pago no se pudo completar (estado: ${paymentIntent.status}). Intenta con \`crear_enlace_pago\` para pagar manualmente.`);
      }
    }

    // ── Enlace de descarga ──────────────────────────────────────────────────
    case "obtener_enlace_descarga": {
      if (!userId) return err("Se requiere API key.");
      const { documento_id, formato = "docx" } = args as any;

      const { data: doc } = await db
        .from("documentos")
        .select("id, estado")
        .eq("id", documento_id)
        .eq("usuario_id", userId)
        .single();

      if (!doc) return err("Documento no encontrado.");
      if (doc.estado !== "pagado" && doc.estado !== "descargado") {
        return err("El documento aún no está pagado. Usa `crear_enlace_pago` o `cobrar_tarjeta_guardada`.");
      }

      const url = `${APP_URL}/api/descargar/${documento_id}?formato=${formato}`;
      return ok(
        `📥 **Enlace de descarga**\n\n🔗 ${url}\n\n_Este enlace requiere que estés autenticado en justiciaparaelpueblo.com._`
      );
    }

    // ── Guardar tarjeta (Setup Intent) ──────────────────────────────────────
    case "obtener_enlace_guardar_tarjeta": {
      if (!userId) return err("Se requiere API key.");

      const { data: usuario } = await db.from("usuarios").select("email, stripe_customer").eq("id", userId).single();
      if (!usuario) return err("Usuario no encontrado.");

      // Obtener o crear customer en Stripe
      let customerId = usuario.stripe_customer;
      if (!customerId) {
        const customer = await stripe.customers.create({ email: usuario.email, metadata: { usuario_id: userId } });
        customerId = customer.id;
        await db.from("usuarios").update({ stripe_customer: customerId }).eq("id", userId);
      }

      const setupIntent = await stripe.setupIntents.create({
        customer: customerId,
        payment_method_types: ["card"],
        metadata: { usuario_id: userId },
      });

      const session = await stripe.checkout.sessions.create({
        mode: "setup",
        customer: customerId,
        payment_method_types: ["card"],
        success_url: `${APP_URL}/cuenta?tarjeta=guardada`,
        cancel_url: `${APP_URL}/cuenta`,
        metadata: { usuario_id: userId },
      });

      return ok(
        `💳 **Guardar tarjeta para cobros automáticos**\n\nHaz clic en el siguiente enlace para registrar tu tarjeta de forma segura con Stripe:\n\n🔗 ${session.url}\n\n_Una vez guardada, podrás usar \`cobrar_tarjeta_guardada\` para pagos instantáneos sin abrir el navegador._`
      );
    }

    // ── Verificar tarjeta guardada ──────────────────────────────────────────
    case "verificar_tarjeta_guardada": {
      if (!userId) return err("Se requiere API key.");

      const { data: metodo } = await db
        .from("stripe_metodos_pago")
        .select("ultimo4, marca, created_at")
        .eq("usuario_id", userId)
        .eq("activo", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (!metodo) {
        return ok("❌ No tienes tarjeta guardada. Usa `obtener_enlace_guardar_tarjeta` para agregar una.");
      }

      return ok(`✅ Tienes una tarjeta guardada: **${metodo.marca?.toUpperCase()}** terminada en **${metodo.ultimo4}**.\n\nPuedes usar \`cobrar_tarjeta_guardada\` para pagos automáticos.`);
    }

    default:
      return err(`Herramienta "${name}" no reconocida.`);
  }
}
