import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase/admin";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

// ─── Nombres amigables por tipo de escrito ────────────────────────────────────
const NOMBRES_AMIGABLES: Record<string, string> = {
  demanda_alimentos: "Demanda de Alimentos",
  denuncia_mp: "Denuncia ante el Ministerio Público",
  divorcio_voluntario: "Divorcio Voluntario",
  querella: "Querella",
  contestacion_demanda: "Contestación de Demanda",
  amparo_indirecto_penal: "Amparo Indirecto (Atención Médica IMSS)",
  amparo_indirecto_familiar: "Amparo Indirecto Familiar",
  amparo_indirecto_laboral: "Amparo Indirecto Laboral",
  recurso_apelacion: "Recurso de Apelación",
  guardia_custodia: "Guarda y Custodia",
  pension_adulto_mayor: "Pensión para Adulto Mayor",
  recurso_revision_amparo: "Recurso de Revisión de Amparo",
  queja: "Recurso de Queja",
};

// ─── Código de descuento a usar en los emails ─────────────────────────────────
const CODIGO_DESCUENTO = "REGRESA10";

// ─── Formatear precio en centavos a display MXN ───────────────────────────────
function formatPrecio(centavos: number | null): string {
  if (!centavos) return "Ver en sitio";
  const pesos = centavos / 100;
  return `$${pesos.toLocaleString("es-MX", { minimumFractionDigits: 0 })} MXN`;
}

// ─── Formatear fecha a display legible ────────────────────────────────────────
function formatFecha(isoString: string): string {
  return new Date(isoString).toLocaleString("es-MX", {
    timeZone: "America/Mexico_City",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Template HTML del email de recuperación ─────────────────────────────────
function buildEmailHtml(params: {
  nombre: string;
  nombreEscrito: string;
  precioDisplay: string;
  fechaGeneracion: string;
  documentoId: string;
}): string {
  const { nombre, nombreEscrito, precioDisplay, fechaGeneracion, documentoId } = params;
  const urlPago = `https://www.justiciaparaelpueblo.com/pago/${documentoId}`;

  return `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <!-- Header -->
  <div style="background: #1a2744; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 22px;">
      Justic<span style="color: #c41e3a;">IA</span> para el Pueblo
    </h1>
  </div>

  <!-- Body -->
  <div style="padding: 30px; background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; color: #1a2744;">Hola <strong>${nombre}</strong>,</p>
    <p style="color: #555; line-height: 1.6;">
      Tu <strong>${nombreEscrito}</strong> ya está listo y esperándote.
      Solo falta completar el pago para poder descargarlo.
    </p>

    <!-- Caja del documento -->
    <div style="background: #f0f4ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1a2744;">
      <p style="margin: 0; font-weight: bold; color: #1a2744;">${nombreEscrito}</p>
      <p style="margin: 8px 0 0; color: #555;">Precio: ${precioDisplay}</p>
      <p style="margin: 4px 0 0; color: #888; font-size: 13px;">Generado el ${fechaGeneracion}</p>
    </div>

    <!-- Código de descuento -->
    <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center; border: 1px solid #ffc107;">
      <p style="margin: 0; color: #856404; font-weight: bold;">Oferta especial para ti</p>
      <p style="margin: 8px 0; color: #555;">Usa el código y obtén 10% de descuento:</p>
      <p style="margin: 0; font-size: 24px; font-weight: bold; color: #1a2744; letter-spacing: 3px;">${CODIGO_DESCUENTO}</p>
    </div>

    <!-- CTA Button -->
    <div style="text-align: center; margin: 30px 0;">
      <a href="${urlPago}"
         style="background: #c41e3a; color: white; padding: 14px 32px; border-radius: 8px;
                text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;">
        Completar mi pago →
      </a>
    </div>

    <p style="color: #888; font-size: 13px; text-align: center;">
      Este documento estará disponible por tiempo limitado.
    </p>

    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;">
    <p style="font-size: 12px; color: #999; text-align: center;">
      JusticIA para el Pueblo — La justicia en tus manos<br>
      <a href="https://justiciaparaelpueblo.mx" style="color: #1a2744;">justiciaparaelpueblo.mx</a><br><br>
      Si no solicitaste este documento, ignora este mensaje.
    </p>
  </div>
</div>
  `.trim();
}

// ─── Handler principal ────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // 1. Verificar autorización via CRON_SECRET
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    console.warn("[emails-abandonados] Intento de acceso no autorizado");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resend = getResend();
  const admin = supabaseAdmin;

  try {
    // 2. Obtener IDs de documentos que ya recibieron email (deduplicación)
    const { data: yaEnviados, error: errorYaEnviados } = await admin
      .from("emails_recuperacion" as any)
      .select("documento_id")
      .eq("tipo_email", "recuperacion_pago");

    if (errorYaEnviados) {
      console.error("[emails-abandonados] Error al leer emails_recuperacion:", errorYaEnviados);
      return NextResponse.json(
        { error: "Error al consultar deduplicación", detail: errorYaEnviados.message },
        { status: 500 }
      );
    }

    const idsYaEnviados: string[] = (yaEnviados ?? []).map((r: any) => r.documento_id);

    // 3. Obtener candidatos: documentos 'generado', entre 24 y 72 horas, con usuario registrado
    const ahora = new Date();
    const hace24h = new Date(ahora.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const hace72h = new Date(ahora.getTime() - 72 * 60 * 60 * 1000).toISOString();

    let query = admin
      .from("documentos")
      .select(`
        id,
        tipo_escrito,
        precio_cobrado,
        created_at,
        usuarios (
          email,
          nombre
        )
      `)
      .eq("estado", "generado")
      .lte("created_at", hace24h)
      .gte("created_at", hace72h)
      .not("usuario_id", "is", null);

    // Excluir documentos que ya recibieron email
    if (idsYaEnviados.length > 0) {
      query = query.not("id", "in", `(${idsYaEnviados.join(",")})`);
    }

    const { data: candidatos, error: errorCandidatos } = await query;

    if (errorCandidatos) {
      console.error("[emails-abandonados] Error al consultar candidatos:", errorCandidatos);
      return NextResponse.json(
        { error: "Error al consultar candidatos", detail: errorCandidatos.message },
        { status: 500 }
      );
    }

    if (!candidatos || candidatos.length === 0) {
      console.log("[emails-abandonados] Sin candidatos para este ciclo");
      return NextResponse.json({ enviados: 0, omitidos: 0, errores: 0, mensaje: "Sin candidatos" });
    }

    // 4. Enviar emails y registrar
    let enviados = 0;
    let omitidos = 0;
    let errores = 0;
    const detalle: Array<{ id: string; email: string; resultado: string }> = [];

    for (const doc of candidatos) {
      const usuario = Array.isArray(doc.usuarios) ? doc.usuarios[0] : doc.usuarios;

      // Saltar si no hay datos de usuario (no debería ocurrir por el filtro, pero por seguridad)
      if (!usuario?.email || !usuario?.nombre) {
        omitidos++;
        continue;
      }

      const nombreEscrito =
        NOMBRES_AMIGABLES[doc.tipo_escrito] ?? doc.tipo_escrito;
      const precioDisplay = formatPrecio(doc.precio_cobrado);
      const fechaGeneracion = formatFecha(doc.created_at);

      const html = buildEmailHtml({
        nombre: usuario.nombre,
        nombreEscrito,
        precioDisplay,
        fechaGeneracion,
        documentoId: doc.id,
      });

      try {
        // Enviar email
        const { error: resendError } = await resend.emails.send({
          from: "JusticIA para el Pueblo <noreply@justiciaparaelpueblo.mx>",
          to: [usuario.email],
          subject: `Tu ${nombreEscrito} te está esperando — 10% de descuento hoy`,
          html,
        });

        if (resendError) {
          throw new Error(resendError.message);
        }

        // Registrar envío exitoso en tabla de deduplicación
        const { error: insertError } = await admin
          .from("emails_recuperacion" as any)
          .insert({
            documento_id: doc.id,
            email_enviado_a: usuario.email,
            tipo_email: "recuperacion_pago",
          });

        if (insertError) {
          // El email se envió pero falló el registro — loguear, no romper el loop
          console.error(
            `[emails-abandonados] Email enviado a ${usuario.email} pero falló registro en BD:`,
            insertError
          );
        }

        enviados++;
        detalle.push({ id: doc.id, email: usuario.email, resultado: "enviado" });
        console.log(`[emails-abandonados] ✓ Email enviado a ${usuario.email} — doc ${doc.id}`);
      } catch (err) {
        errores++;
        const msg = err instanceof Error ? err.message : String(err);
        detalle.push({ id: doc.id, email: usuario.email, resultado: `error: ${msg}` });
        console.error(`[emails-abandonados] ✗ Error enviando a ${usuario.email}:`, err);
      }
    }

    const resumen = {
      enviados,
      omitidos,
      errores,
      total_candidatos: candidatos.length,
      detalle,
      ejecutado_at: new Date().toISOString(),
    };

    console.log("[emails-abandonados] Resumen:", resumen);
    return NextResponse.json(resumen);
  } catch (err) {
    console.error("[emails-abandonados] Error inesperado:", err);
    return NextResponse.json(
      { error: "Error interno del servidor", detail: String(err) },
      { status: 500 }
    );
  }
}
