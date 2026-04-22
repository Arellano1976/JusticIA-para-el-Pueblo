// ─────────────────────────────────────────────────────────────────────────────
// lector-legislacion.ts
// Módulo para leer legislación desde carpetas de Google Drive.
// Úsalo SÓLO en el servidor (API routes / Server Components).
// ─────────────────────────────────────────────────────────────────────────────

import { google } from 'googleapis';
import {
  DRIVE_FOLDERS,
  FILTROS_MATERIA,
  FILTROS_FEDERAL,
  normalizarEstado,
} from '@/config/drive-folders';

// ── Tipos internos ────────────────────────────────────────────────────────────

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}

// ── Autenticación ─────────────────────────────────────────────────────────────

/**
 * Retorna un cliente autenticado de Google.
 * Prioriza cuenta de servicio (GOOGLE_SERVICE_ACCOUNT_KEY).
 * Si la variable no está configurada lanza un error descriptivo.
 */
export function getGoogleAuth() {
  const keyEnv = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;

  if (!keyEnv || keyEnv.trim() === '' || keyEnv === '{}') {
    throw new Error(
      'GOOGLE_SERVICE_ACCOUNT_KEY no está configurada. ' +
        'Agrega el JSON de la cuenta de servicio en .env.local'
    );
  }

  let credentials: object;
  try {
    credentials = JSON.parse(keyEnv);
  } catch {
    throw new Error(
      'GOOGLE_SERVICE_ACCOUNT_KEY no es un JSON válido. ' +
        'Verifica el valor en .env.local'
    );
  }

  return new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/drive.readonly'],
  });
}

// ── Listado de archivos ───────────────────────────────────────────────────────

/**
 * Lista todos los archivos (no carpetas) dentro de una carpeta de Drive.
 * Retorna array de { id, name, mimeType }.
 */
export async function listarArchivosCarpeta(
  folderId: string
): Promise<DriveFile[]> {
  const auth = getGoogleAuth();
  const drive = google.drive({ version: 'v3', auth });

  const resp = await drive.files.list({
    q: `'${folderId}' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder'`,
    fields: 'files(id, name, mimeType)',
    pageSize: 100,
  });

  return (resp.data.files ?? []) as DriveFile[];
}

// ── Descarga y extracción de texto ────────────────────────────────────────────

/**
 * Descarga el contenido de un archivo de Drive y lo devuelve como texto plano.
 * - PDF   → pdf-parse
 * - DOCX  → mammoth
 * - Texto → directo
 */
export async function descargarContenidoArchivo(
  fileId: string,
  mimeType: string
): Promise<string> {
  const auth = getGoogleAuth();
  const drive = google.drive({ version: 'v3', auth });

  // Google Docs nativos: exportar como texto plano
  const isGoogleDoc = mimeType === 'application/vnd.google-apps.document';
  const isPdf =
    mimeType === 'application/pdf' ||
    mimeType === 'application/x-pdf';
  const isDocx =
    mimeType ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimeType === 'application/msword';

  let buffer: Buffer;

  if (isGoogleDoc) {
    // Exportar Google Doc como texto plano
    const resp = await drive.files.export(
      { fileId, mimeType: 'text/plain' },
      { responseType: 'arraybuffer' }
    );
    buffer = Buffer.from(resp.data as ArrayBuffer);
    return buffer.toString('utf-8');
  }

  // Descargar archivo binario
  const resp = await drive.files.get(
    { fileId, alt: 'media' },
    { responseType: 'arraybuffer' }
  );
  buffer = Buffer.from(resp.data as ArrayBuffer);

  if (isPdf) {
    // Usar pdf-parse para extraer texto de PDF
    // La versión ESM exporta la función directamente (sin .default)
    const pdfParseModule = await import('pdf-parse');
    const pdfParse =
      typeof pdfParseModule === 'function'
        ? pdfParseModule
        : (pdfParseModule as any).default ?? pdfParseModule;
    const data = await pdfParse(buffer);
    return data.text;
  }

  if (isDocx) {
    // Usar mammoth para extraer texto de Word
    const mammoth = await import('mammoth');
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  // Texto plano u otros formatos
  return buffer.toString('utf-8');
}

// ── Función principal ─────────────────────────────────────────────────────────

/**
 * Obtiene el texto de la legislación relevante para un estado y materia dados.
 *
 * Busca en:
 *   1. Carpeta del estado en Drive → archivos que coincidan con FILTROS_MATERIA
 *   2. Carpeta federal → archivos que coincidan con FILTROS_FEDERAL
 *
 * Retorna un bloque de texto listo para inyectar al system prompt.
 * Si no hay carpeta para el estado, o falla la conexión, retorna ''.
 */
export async function obtenerLegislacion(
  estado: string,
  materia: string
): Promise<string> {
  try {
    // 1. Normalizar llave del estado
    const estadoKey = normalizarEstado(estado);
    const folderId = DRIVE_FOLDERS[estadoKey];

    if (!folderId) {
      console.warn(
        `[Drive] Sin carpeta configurada para estado: "${estado}" (clave: "${estadoKey}")`
      );
      return '';
    }

    // 2. Filtros por materia
    const filtrosEstatal = FILTROS_MATERIA[materia] ?? [];
    const filtrosFederal = FILTROS_FEDERAL[materia] ?? [];

    // 3. Listar archivos del estado y federal en paralelo
    const [archivosEstado, archivosFedera] = await Promise.all([
      listarArchivosCarpeta(folderId),
      listarArchivosCarpeta(DRIVE_FOLDERS['federal']),
    ]);

    // 4. Filtrar por materia
    const relevantesEstado = archivosEstado
      .filter((a) =>
        filtrosEstatal.some((f) => a.name.toLowerCase().includes(f))
      )
      .slice(0, 2); // Máx 2 para no saturar el contexto

    const relevantesFederal = archivosFedera
      .filter((a) =>
        filtrosFederal.some((f) => a.name.toLowerCase().includes(f))
      )
      .slice(0, 1); // Máx 1 federal

    // 5. Descargar y extraer texto
    const textos: string[] = [];

    for (const archivo of relevantesEstado) {
      try {
        const texto = await descargarContenidoArchivo(
          archivo.id,
          archivo.mimeType
        );
        if (texto.trim()) {
          textos.push(
            `=== ${archivo.name} (${estado}) ===\n${texto.slice(0, 15_000)}`
          );
        }
      } catch (e: any) {
        console.warn(`[Drive] Error leyendo ${archivo.name}:`, e?.message);
      }
    }

    for (const archivo of relevantesFederal) {
      try {
        const texto = await descargarContenidoArchivo(
          archivo.id,
          archivo.mimeType
        );
        if (texto.trim()) {
          textos.push(
            `=== ${archivo.name} (Federal) ===\n${texto.slice(0, 10_000)}`
          );
        }
      } catch (e: any) {
        console.warn(
          `[Drive] Error leyendo federal ${archivo.name}:`,
          e?.message
        );
      }
    }

    if (textos.length === 0) {
      console.warn(
        `[Drive] Sin archivos relevantes para estado="${estado}" materia="${materia}"`
      );
      return '';
    }

    // 6. Armar bloque de contexto legal
    return `
══════════════════════════════════════════════════════════════
LEGISLACIÓN VERIFICADA DESDE GOOGLE DRIVE
Estado: ${estado} | Materia: ${materia}
══════════════════════════════════════════════════════════════
INSTRUCCIÓN CRÍTICA: Usa ÚNICAMENTE los artículos que
aparezcan en este texto para fundar el documento legal.
NO cites artículos que no estén aquí.
NO inventes artículos. Si un artículo no aparece en esta
legislación, simplemente no lo cites en el documento.
══════════════════════════════════════════════════════════════
${textos.join('\n\n')}
══════════════════════════════════════════════════════════════
FIN DE LEGISLACIÓN VERIFICADA DESDE GOOGLE DRIVE
══════════════════════════════════════════════════════════════
`.trim();
  } catch (error: any) {
    // Falla silenciosa — el generador usará web_search como respaldo
    console.warn('[Drive] Error general al leer legislación:', error?.message);
    return '';
  }
}
