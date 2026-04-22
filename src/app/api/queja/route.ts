import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase/admin";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

// Genera folio: año + mes + número secuencial de 4 dígitos
// Ej: 202604-0001
async function generarFolioQueja(): Promise<string> {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const prefijo = `${anio}${mes}`;

  // Consultar cuántas quejas hay en este mes para el número secuencial
  const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1).toISOString();
  const finMes = new Date(ahora.getFullYear(), ahora.getMonth() + 1, 0, 23, 59, 59).toISOString();

  const { count } = await supabaseAdmin
    .from("quejas")
    .select("*", { count: "exact", head: true })
    .gte("created_at", inicioMes)
    .lte("created_at", finMes);

  const secuencial = String((count || 0) + 1).padStart(4, "0");
  return `${prefijo}-${secuencial}`;
}

export async function POST(request: NextRequest) {
  const resend = getResend();
  try {
    const { nombre, correo, numeroDocumento, descripcion, solucionEsperada } =
      await request.json();

    if (!nombre || !correo || !descripcion || !solucionEsperada) {
      return NextResponse.json(
        { error: "Los campos nombre, correo, descripción y solución esperada son obligatorios." },
        { status: 400 }
      );
    }

    const folio = await generarFolioQueja();

    // Guardar queja en base de datos
    await supabaseAdmin.from("quejas").insert({
      folio,
      nombre,
      correo,
      numero_documento: numeroDocumento || null,
      descripcion,
      solucion_esperada: solucionEsperada,
      estado: "pendiente",
    });

    // Email al equipo con todos los datos
    await resend.emails.send({
      from: "JusticIA para el Pueblo <noreply@justiciaparaelpueblo.mx>",
      to: ["quejas@justiciaparaelpueblo.mx"],
      subject: `Queja formal #${folio} — ${nombre}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #c41e3a; padding: 15px 20px; border-radius: 8px 8px 0 0;">
            <h2 style="color: white; margin: 0;">⚠️ Nueva queja formal recibida</h2>
            <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0; font-size: 14px;">Folio: <strong>#${folio}</strong></p>
          </div>
          <div style="padding: 25px; background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; font-weight: bold; width: 160px; color: #555;">Nombre:</td>
                <td style="padding: 8px;">${nombre}</td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 8px; font-weight: bold; color: #555;">Correo:</td>
                <td style="padding: 8px;"><a href="mailto:${correo}">${correo}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #555;">No. Documento:</td>
                <td style="padding: 8px;">${numeroDocumento || "No proporcionado"}</td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 8px; font-weight: bold; color: #555;">Fecha:</td>
                <td style="padding: 8px;">${new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })}</td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <h3 style="color: #1a2744; margin-bottom: 8px;">Descripción del problema:</h3>
              <div style="padding: 15px; background: #fff8f8; border-left: 3px solid #c41e3a; border-radius: 4px;">
                <p style="margin: 0; line-height: 1.6;">${descripcion.replace(/\n/g, "<br>")}</p>
              </div>
            </div>

            <div style="margin-top: 20px;">
              <h3 style="color: #1a2744; margin-bottom: 8px;">Solución esperada:</h3>
              <div style="padding: 15px; background: #f0f8f0; border-left: 3px solid #22c55e; border-radius: 4px;">
                <p style="margin: 0; line-height: 1.6;">${solucionEsperada.replace(/\n/g, "<br>")}</p>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    // Respuesta automática al usuario con número de folio
    await resend.emails.send({
      from: "JusticIA para el Pueblo <noreply@justiciaparaelpueblo.mx>",
      to: [correo],
      subject: `Queja registrada — Folio #${folio}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1a2744; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">
              Justic<span style="color: #c41e3a;">IA</span> para el Pueblo
            </h1>
          </div>
          <div style="padding: 30px; background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px; color: #1a2744;">Hola <strong>${nombre}</strong>,</p>
            <p style="color: #555; line-height: 1.6;">
              Hemos recibido tu queja formal. La analizaremos con atención y nos comunicaremos contigo
              a la brevedad para darte seguimiento.
            </p>

            <div style="background: #1a2744; color: white; padding: 20px; border-radius: 8px; text-align: center; margin: 25px 0;">
              <p style="margin: 0; font-size: 13px; opacity: 0.8;">Número de folio de tu queja</p>
              <p style="margin: 8px 0 0; font-size: 28px; font-weight: bold; letter-spacing: 2px; font-family: monospace;">#${folio}</p>
              <p style="margin: 8px 0 0; font-size: 12px; opacity: 0.7;">Guarda este número para dar seguimiento</p>
            </div>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 6px; color: #555; font-weight: bold;">Descripción registrada:</td>
              </tr>
              <tr>
                <td style="padding: 6px; color: #666; font-style: italic;">"${descripcion.slice(0, 150)}${descripcion.length > 150 ? "..." : ""}"</td>
              </tr>
            </table>

            <p style="color: #555; margin-top: 20px;">Tiempo de respuesta habitual: 48 a 72 horas hábiles.</p>

            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;">
            <p style="font-size: 12px; color: #999; text-align: center;">
              JusticIA para el Pueblo — La justicia en tus manos<br>
              <a href="https://justiciaparaelpueblo.mx" style="color: #1a2744;">justiciaparaelpueblo.mx</a>
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ exito: true, folio });
  } catch (error) {
    console.error("Error al registrar queja:", error);
    return NextResponse.json(
      { error: "Error al registrar la queja. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
