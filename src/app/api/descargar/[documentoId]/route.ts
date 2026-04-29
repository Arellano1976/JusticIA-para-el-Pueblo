import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { generarDocx } from "@/lib/documentos/generar-docx";
import { generarPdf } from "@/lib/documentos/generar-pdf";
import { isAdmin } from "@/config/admin";
import type { Documentos } from "@/types/database";

interface RouteParams {
  params: Promise<{ documentoId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { documentoId } = await params;
  const { searchParams } = new URL(request.url);
  const formato = searchParams.get("formato") || "docx";

  // Sesión opcional — la descarga es accesible sin cuenta
  const session = await getSession();

  // Buscar el documento por ID. Si el usuario tiene sesión, aceptar documentos
  // suyos o anónimos; si no hay sesión, aceptar solo documentos anónimos.
  const query = supabaseAdmin
    .from("documentos")
    .select("id, tipo_escrito, estado, texto_generado, descargas_count")
    .eq("id", documentoId);

  const { data } = session
    ? await query.or(`usuario_id.eq.${session.userId},usuario_id.is.null`).single()
    : await query.is("usuario_id", null).single();

  const documento = data as unknown as Pick<Documentos, "id" | "tipo_escrito" | "estado" | "texto_generado" | "descargas_count"> | null;

  if (!documento) {
    return NextResponse.json(
      { error: "Documento no encontrado." },
      { status: 404 }
    );
  }

  // Admin users can download without payment; anonymous users need to have paid
  if (documento.estado !== "pagado" && documento.estado !== "descargado" && !(session && isAdmin(session.email))) {
    return NextResponse.json(
      { error: "Este documento no ha sido pagado." },
      { status: 403 }
    );
  }

  if (!documento.texto_generado) {
    return NextResponse.json(
      { error: "El documento no tiene contenido." },
      { status: 500 }
    );
  }

  // Update download count
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabaseAdmin as any)
    .from("documentos")
    .update({
      estado: "descargado",
      descargas_count: (documento.descargas_count || 0) + 1,
      ultima_descarga: new Date().toISOString(),
    })
    .eq("id", documentoId);

  const nombreArchivo = `documento-${documento.tipo_escrito.replace(/_/g, "-")}`;

  if (formato === "pdf") {
    const pdfBuffer = await generarPdf(documento.texto_generado);
    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${nombreArchivo}.pdf"`,
      },
    });
  }

  // Default: Word
  const docxBuffer = await generarDocx(documento.texto_generado);
  return new NextResponse(new Uint8Array(docxBuffer), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${nombreArchivo}.docx"`,
    },
  });
}
