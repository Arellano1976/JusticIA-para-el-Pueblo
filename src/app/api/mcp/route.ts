import { NextRequest, NextResponse } from "next/server";
import { getMCPTools, callMCPTool } from "@/lib/mcp/tools";
import { validateApiKey } from "@/lib/mcp/auth";

/**
 * Servidor MCP (Model Context Protocol) de JusticIA para el Pueblo.
 * Compatible con Claude, ChatGPT, Gemini y cualquier agente MCP.
 *
 * Autenticación: Bearer token (API key generada en /cuenta)
 * Protocolo: JSON-RPC 2.0 sobre HTTP POST
 */

const SERVER_INFO = {
  name: "justicia-para-el-pueblo",
  version: "1.0.0",
  description: "Generador de documentos legales mexicanos — demandas, denuncias, amparos y más.",
};

// Herramientas que requieren API key
const TOOLS_AUTH = new Set([
  "generar_documento",
  "obtener_estado_documento",
  "crear_enlace_pago",
  "cobrar_tarjeta_guardada",
  "obtener_enlace_descarga",
  "obtener_enlace_guardar_tarjeta",
  "verificar_tarjeta_guardada",
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jsonrpc, method, params, id } = body;

    if (jsonrpc !== "2.0") {
      return rpcError(id, -32600, "Invalid Request — se esperaba jsonrpc: '2.0'");
    }

    // API key desde header Authorization o campo api_key en params
    const authHeader = request.headers.get("Authorization") || "";
    const apiKey = authHeader.replace(/^Bearer\s+/i, "") || (params?.api_key as string);

    switch (method) {
      // ── Inicialización del protocolo ─────────────────────────────────────
      case "initialize":
        return rpcResult(id, {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        });

      // ── Lista de herramientas disponibles ────────────────────────────────
      case "tools/list":
        return rpcResult(id, { tools: getMCPTools() });

      // ── Llamada a una herramienta ────────────────────────────────────────
      case "tools/call": {
        const toolName = params?.name as string;
        const toolArgs = (params?.arguments || {}) as Record<string, unknown>;

        if (!toolName) {
          return rpcError(id, -32602, "Falta el parámetro 'name'");
        }

        let userId: string | null = null;

        if (TOOLS_AUTH.has(toolName)) {
          if (!apiKey) {
            return rpcResult(id, {
              content: [{
                type: "text",
                text: `🔑 Esta herramienta requiere autenticación.\n\nObtén tu API key en: https://www.justiciaparaelpueblo.com/cuenta\n\nLuego inclúyela en el header: Authorization: Bearer <tu-api-key>`,
              }],
            });
          }

          const validation = await validateApiKey(apiKey);
          if (!validation) {
            return rpcResult(id, {
              content: [{
                type: "text",
                text: "❌ API key inválida o inactiva. Verifica tu clave en https://www.justiciaparaelpueblo.com/cuenta",
              }],
            });
          }
          userId = validation.userId;
        }

        const result = await callMCPTool(toolName, toolArgs, userId);
        return rpcResult(id, result);
      }

      // ── Método desconocido ───────────────────────────────────────────────
      default:
        return rpcError(id, -32601, `Método '${method}' no encontrado`);
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("MCP server error:", msg);
    return rpcError(null, -32603, `Error interno: ${msg}`);
  }
}

// ── GET: información del servidor para descubrimiento ───────────────────────
export async function GET() {
  return NextResponse.json({
    name: SERVER_INFO.name,
    description: SERVER_INFO.description,
    version: SERVER_INFO.version,
    mcp_endpoint: "/api/mcp",
    protocol: "JSON-RPC 2.0",
    auth: "Bearer token — obtén tu API key en https://www.justiciaparaelpueblo.com/cuenta",
    tools_count: getMCPTools().length,
    documentation: "https://www.justiciaparaelpueblo.com/aprende",
  });
}

// ── Helpers JSON-RPC ─────────────────────────────────────────────────────────
function rpcResult(id: unknown, result: unknown) {
  return NextResponse.json({ jsonrpc: "2.0", result, id });
}

function rpcError(id: unknown, code: number, message: string) {
  return NextResponse.json({ jsonrpc: "2.0", error: { code, message }, id });
}
