import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Inicializar Resend dentro del handler para evitar errores en build time
function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function POST(request: NextRequest) {
  const resend = getResend();
  try {
    const { nombre, correo, asunto, mensaje } = await request.json();

    if (!nombre || !correo || !asunto || !mensaje) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    // Email para el equipo de JusticIA
    await resend.emails.send({
      from: "JusticIA para el Pueblo <noreply@justiciaparaelpueblo.mx>",
      to: ["contacto@justiciaparaelpueblo.mx"],
      subject: `Contacto: ${asunto}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a2744; border-bottom: 2px solid #c41e3a; padding-bottom: 10px;">
            Nuevo mensaje de contacto
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 8px; font-weight: bold; width: 120px; color: #555;">Nombre:</td>
              <td style="padding: 8px;">${nombre}</td>
            </tr>
            <tr style="background: #f9f9f9;">
              <td style="padding: 8px; font-weight: bold; color: #555;">Correo:</td>
              <td style="padding: 8px;"><a href="mailto:${correo}">${correo}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #555;">Asunto:</td>
              <td style="padding: 8px;">${asunto}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 8px;">
            <strong style="color: #555;">Mensaje:</strong>
            <p style="margin-top: 10px; line-height: 1.6;">${mensaje.replace(/\n/g, "<br>")}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #999;">
            Recibido el ${new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })}
          </p>
        </div>
      `,
    });

    // Respuesta automática al usuario
    await resend.emails.send({
      from: "JusticIA para el Pueblo <noreply@justiciaparaelpueblo.mx>",
      to: [correo],
      subject: "Hemos recibido tu mensaje — JusticIA para el Pueblo",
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
              Hemos recibido tu mensaje con el asunto <strong>"${asunto}"</strong>.
              Nuestro equipo lo revisará y te responderemos a la brevedad posible.
            </p>
            <div style="background: #f0f4ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; color: #555;"><strong>Tu mensaje:</strong></p>
              <p style="margin: 10px 0 0; color: #666; font-style: italic;">"${mensaje.slice(0, 200)}${mensaje.length > 200 ? "..." : ""}"</p>
            </div>
            <p style="color: #555;">Tiempo de respuesta habitual: 24 a 48 horas hábiles.</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;">
            <p style="font-size: 12px; color: #999; text-align: center;">
              JusticIA para el Pueblo — La justicia en tus manos<br>
              <a href="https://justiciaparaelpueblo.mx" style="color: #1a2744;">justiciaparaelpueblo.mx</a>
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ exito: true });
  } catch (error) {
    console.error("Error al enviar correo de contacto:", error);
    return NextResponse.json(
      { error: "Error al enviar el mensaje. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
