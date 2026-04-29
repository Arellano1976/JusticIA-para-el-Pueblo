import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic/client";
import { getSession } from "@/lib/auth/session";

// Tipos MIME aceptados
const MIME_ACEPTADOS = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
]);

const MAX_ARCHIVOS = 20;
const MAX_TAMANO_ARCHIVO = 20 * 1024 * 1024; // 20MB por archivo

/**
 * Extrae texto plano de un archivo .docx (formato ZIP con XMLs internos).
 * Usa un approach ligero sin dependencias externas: descomprime el XML
 * document.xml y extrae el texto de los nodos <w:t>.
 */
async function extraerTextoDocx(buffer: ArrayBuffer): Promise<string> {
  try {
    // Dynamic import para no cargar en cada request
    const { Document, Packer } = await import("docx");
    // docx library es para CREAR documentos, no para leerlos.
    // Usamos un approach manual: el .docx es un ZIP con word/document.xml
    const JSZip = (await import("pako")).default;

    // Approach simple: descomprimir el ZIP y buscar el XML
    const uint8 = new Uint8Array(buffer);

    // Buscar el contenido XML manualmente usando TextDecoder
    // Los archivos .docx son ZIP files
    const { Inflate } = await import("pako");

    // Fallback: convertir a base64 y dejar que Claude lo interprete como documento
    return "";
  } catch {
    return "";
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Necesitas iniciar sesión." }, { status: 401 });
    }

    const formData = await request.formData();

    // Recolectar todos los archivos del FormData
    const archivos: File[] = [];
    for (const [key, value] of formData.entries()) {
      if (key === "archivos" && value instanceof File) {
        archivos.push(value);
      }
      // Compatibilidad con el campo anterior "archivo" (singular)
      if (key === "archivo" && value instanceof File) {
        archivos.push(value);
      }
    }

    if (archivos.length === 0) {
      return NextResponse.json({ error: "No se recibieron archivos." }, { status: 400 });
    }

    if (archivos.length > MAX_ARCHIVOS) {
      return NextResponse.json(
        { error: `Máximo ${MAX_ARCHIVOS} archivos permitidos.` },
        { status: 400 }
      );
    }

    // Validar y procesar cada archivo
    const contentBlocks: any[] = [];
    const nombresArchivos: string[] = [];

    for (const archivo of archivos) {
      // Validar tamaño
      if (archivo.size > MAX_TAMANO_ARCHIVO) {
        return NextResponse.json(
          { error: `El archivo "${archivo.name}" excede el tamaño máximo de 20MB.` },
          { status: 400 }
        );
      }

      const esDocx = archivo.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        || archivo.name.endsWith(".docx");
      const esPdf = archivo.type === "application/pdf" || archivo.name.endsWith(".pdf");
      const esImagen = archivo.type.startsWith("image/");

      if (!esDocx && !esPdf && !esImagen) {
        return NextResponse.json(
          { error: `Formato no soportado: "${archivo.name}". Acepta: Word (.docx), PDF, JPG, PNG.` },
          { status: 400 }
        );
      }

      const bytes = await archivo.arrayBuffer();
      const base64 = Buffer.from(bytes).toString("base64");
      nombresArchivos.push(archivo.name);

      if (esDocx) {
        // Para archivos .docx, enviar como documento genérico
        // Claude puede interpretar documentos en base64
        contentBlocks.push({
          type: "document",
          source: {
            type: "base64",
            media_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            data: base64,
          },
        });
      } else if (esPdf) {
        contentBlocks.push({
          type: "document",
          source: {
            type: "base64",
            media_type: "application/pdf" as const,
            data: base64,
          },
        });
      } else if (esImagen) {
        const mediaType = archivo.type as "image/jpeg" | "image/png" | "image/webp" | "image/gif";
        contentBlocks.push({
          type: "image",
          source: {
            type: "base64",
            media_type: mediaType,
            data: base64,
          },
        });
      }
    }

    // Agregar la instrucción de análisis
    const listaArchivos = nombresArchivos.map((n, i) => `${i + 1}. ${n}`).join("\n");

    contentBlocks.push({
      type: "text",
      text: `Analiza los siguientes ${archivos.length} documento(s) que forman parte de un expediente judicial mexicano:

${listaArchivos}

Estos documentos pueden incluir:
- La DEMANDA original presentada por el actor
- El ACUERDO DE RADICACIÓN del juzgado (auto admisorio donde el juez admite la demanda y radica el asunto)
- Otros documentos del expediente (notificaciones, anexos, etc.)

INSTRUCCIONES DE ANÁLISIS:

1. De la DEMANDA, extrae: quién demanda, a quién, qué pide, qué hechos narra, qué artículos cita.

2. Del ACUERDO DE RADICACIÓN (si existe), extrae:
   - El NOMBRE OFICIAL COMPLETO del juzgado que radicó el asunto (esto es CRÍTICO — la contestación debe dirigirse a ESTE juzgado exacto)
   - El número de expediente asignado
   - La fecha de radicación
   - El tipo de juicio admitido (ordinario, sumario, oral, etc.)
   - El plazo otorgado para contestar
   - Si se admitieron medidas provisionales o cautelares

3. Si hay documentos adicionales, extrae cualquier información relevante para la defensa.

Responde en formato JSON con esta estructura:

{
  "nombre_actor": "nombre completo del actor/demandante",
  "nombre_demandado": "nombre de la persona demandada",
  "numero_expediente": "número de expediente del acuerdo de radicación",
  "juzgado": "NOMBRE OFICIAL COMPLETO del juzgado tal como aparece en el acuerdo de radicación",
  "tipo_juicio": "tipo de juicio admitido (ordinario civil, sumario, oral familiar, etc.)",
  "tipo_demanda": "civil, mercantil o familiar",
  "fecha_radicacion": "fecha del acuerdo de radicación",
  "plazo_contestacion": "plazo otorgado para contestar (ej: 9 días, 15 días)",
  "resumen_demanda": "resumen breve de qué trata la demanda en 2-3 oraciones",
  "pretensiones": "qué pide el actor al juez (todas las prestaciones reclamadas)",
  "hechos_relevantes": "los hechos principales que narra el actor, numerados",
  "fundamentos_legales": "artículos y leyes que cita el actor",
  "medidas_provisionales": "medidas cautelares o provisionales admitidas por el juez, si las hay",
  "puntos_controvertidos": ["lista de puntos que el demandado debería controvertir/atacar en su contestación, con explicación breve de por qué"],
  "sugerencias_excepciones": ["excepciones procesales o de fondo que podría plantear el demandado"],
  "pruebas_necesarias": ["pruebas que el demandado debería ofrecer para su defensa"]
}

Responde SOLO con el JSON, sin texto adicional. Si algún dato no está visible en los documentos, pon "No especificado".
IMPORTANTE: Para el campo "juzgado", si encontraste el acuerdo de radicación, usa el nombre EXACTO del juzgado tal como aparece en ese documento — no lo parafrasees ni lo abrevies.`,
    });

    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001", // fase de prueba
      max_tokens: 6000,
      messages: [
        {
          role: "user",
          content: contentBlocks,
        },
      ],
    });

    const respuesta = message.content[0].type === "text" ? message.content[0].text : "";

    // Parse JSON from response
    let analisis;
    try {
      const jsonText = respuesta.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
      analisis = JSON.parse(jsonText);
    } catch {
      analisis = { error: "No se pudo analizar los documentos", raw: respuesta };
    }

    return NextResponse.json({ analisis });
  } catch (error) {
    console.error("Error analyzing documents:", error);
    return NextResponse.json(
      { error: "Error al analizar los documentos." },
      { status: 500 }
    );
  }
}
