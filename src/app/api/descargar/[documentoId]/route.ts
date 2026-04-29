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

  // Auth is optional — payment status is the gate for downloads
  const session = await getSession().catch(() => null);

  // Get document by ID only — no auth filter (payment is the access gate)
  const { data } = await (supabaseAdmin as any)
    .from("documentos")
    .select("id, tipo_escrito, estado, texto_generado, descargas_count")
    .eq("id", documentoId)
    .single();

  const documento = data as unknown as Pick<Documentos, "id" | "tipo_escrito" | "estado" | "texto_generado" | "descargas_count"> | null;

  if (!documento) {
    return NextResponse.json(
      { error: "Documento no encontrado." },
      { status: 404 }
    );
  }

  // Admin users can download without payment; everyone else needs payment
  const esAdmin = session ? isAdmin(session.email) : false;
  if (documento.estado !== "pagado" && documento.estado !== "descargado" && !esAdmin) {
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
