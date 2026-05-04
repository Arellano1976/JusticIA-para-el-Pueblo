import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth/session";
import { isAdmin } from "@/config/admin";

type Filtro = "hoy" | "semana" | "mes" | "total";

function getRangoFechas(filtro: Filtro): { inicio: string | null; fin: string } {
  const ahora = new Date();
  const fin = ahora.toISOString();

  if (filtro === "total") return { inicio: null, fin };

  const inicio = new Date(ahora);
  if (filtro === "hoy") {
    inicio.setHours(0, 0, 0, 0);
  } else if (filtro === "semana") {
    inicio.setDate(ahora.getDate() - 7);
    inicio.setHours(0, 0, 0, 0);
  } else if (filtro === "mes") {
    inicio.setDate(1);
    inicio.setHours(0, 0, 0, 0);
  }

  return { inicio: inicio.toISOString(), fin };
}

function getRangoSemanaAnterior(): { inicio: string; fin: string } {
  const ahora = new Date();
  const fin = new Date(ahora);
  fin.setDate(ahora.getDate() - 7);
  fin.setHours(23, 59, 59, 999);

  const inicio = new Date(fin);
  inicio.setDate(fin.getDate() - 7);
  inicio.setHours(0, 0, 0, 0);

  return { inicio: inicio.toISOString(), fin: fin.toISOString() };
}

const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export async function GET(request: NextRequest) {
  const session = await getSession();

  if (!session || !isAdmin(session.email)) {
    return NextResponse.json({ error: "Acceso denegado." }, { status: 403 });
  }

  const filtro = (request.nextUrl.searchParams.get("filtro") || "semana") as Filtro;
  const { inicio, fin } = getRangoFechas(filtro);
  const admin = supabaseAdmin as any;

  try {
    // ── Documentos ─────────────────────────────────────────────────────────────
    let qDocumentos = admin.from("documentos").select("id, tipo_escrito, estado, precio_cobrado, created_at");
    if (inicio) qDocumentos = qDocumentos.gte("created_at", inicio).lte("created_at", fin);

    const { data: documentosData } = await qDocumentos;
    const docs = documentosData || [];

    // Agregados de documentos
    // Docs con AI real = los que tienen texto generado (excluye borradores)
    const docsConIA = docs.filter((d: any) => d.estado !== "borrador");
    const porTipoMap: Record<string, number> = {};
    const porDiaMap: Record<number, number> = {};

    // Solo los docs con IA real cuentan en tipo y día
    docsConIA.forEach((d: any) => {
      porTipoMap[d.tipo_escrito] = (porTipoMap[d.tipo_escrito] || 0) + 1;
      const dia = new Date(d.created_at).getDay();
      porDiaMap[dia] = (porDiaMap[dia] || 0) + 1;
    });

    const pagadosCount = docs.filter((d: any) => d.estado === "pagado" || d.estado === "descargado").length;
    const clientesPotencialesCount = docs.filter((d: any) => d.estado === "borrador").length;
    // Tasa de conversión del embudo: de quienes iniciaron el pago, cuántos completaron
    const tasaConversionEmbudo =
      clientesPotencialesCount + pagadosCount > 0
        ? Math.round((pagadosCount / (clientesPotencialesCount + pagadosCount)) * 100)
        : 0;

    const documentos = {
      // Total = solo docs donde realmente se consumieron tokens de IA
      total: docsConIA.length,
      porTipo: Object.entries(porTipoMap)
        .map(([tipo, cantidad]) => ({ tipo, cantidad }))
        .sort((a, b) => b.cantidad - a.cantidad),
      vistaPrevia: docs.filter((d: any) => d.estado === "generado").length,
      pagados: pagadosCount,
      descargados: docs.filter((d: any) => d.estado === "descargado").length,
      clientesPotenciales: clientesPotencialesCount,
      tasaConversionEmbudo,
      porDia: DIAS_SEMANA.map((dia, i) => ({ dia, cantidad: porDiaMap[i] || 0 })),
    };

    // ── Ingresos ───────────────────────────────────────────────────────────────
    // Usar la tabla 'pagos' para reflejar el monto real cobrado (con descuentos aplicados)
    let qPagos = admin
      .from("pagos")
      .select("monto, documento_id, created_at")
      .in("estado", ["completado", "pagado"]);
    if (inicio) qPagos = qPagos.gte("created_at", inicio).lte("created_at", fin);
    const { data: pagosData } = await qPagos;
    const pagos = pagosData || [];

    const totalIngresos = pagos.reduce((acc: number, p: any) => acc + (p.monto || 0), 0);

    // Relacionar pagos con tipo_escrito para desglose por tipo
    const docIdToTipo: Record<string, string> = {};
    docs.forEach((d: any) => { docIdToTipo[d.id] = d.tipo_escrito; });

    const porTipoIngresosMap: Record<string, number> = {};
    pagos.forEach((p: any) => {
      const tipo = docIdToTipo[p.documento_id] || "otro";
      porTipoIngresosMap[tipo] = (porTipoIngresosMap[tipo] || 0) + (p.monto || 0);
    });

    // Semana anterior — también desde tabla pagos
    const { inicio: inicioSA, fin: finSA } = getRangoSemanaAnterior();
    const { data: pagosSA } = await admin
      .from("pagos")
      .select("monto")
      .in("estado", ["completado", "pagado"])
      .gte("created_at", inicioSA)
      .lte("created_at", finSA);

    const totalSA = (pagosSA || []).reduce((acc: number, p: any) => acc + (p.monto || 0), 0);

    const pagadosDocs = docs.filter((d: any) =>
      d.estado === "pagado" || d.estado === "descargado"
    );

    const ingresos = {
      total: totalIngresos,
      promedio: pagos.length > 0 ? Math.round(totalIngresos / pagos.length) : 0,
      porTipo: Object.entries(porTipoIngresosMap)
        .map(([tipo, total]) => ({ tipo, total }))
        .sort((a, b) => b.total - a.total),
      semanaAnterior: totalSA,
    };

    // ── Usuarios ───────────────────────────────────────────────────────────────
    const { count: totalUsuarios } = await admin
      .from("usuarios")
      .select("*", { count: "exact", head: true });

    let qNuevos = admin
      .from("usuarios")
      .select("*", { count: "exact", head: true });
    if (inicio) qNuevos = qNuevos.gte("created_at", inicio).lte("created_at", fin);
    const { count: nuevosUsuarios } = await qNuevos;

    const { count: planAbogados } = await admin
      .from("usuarios")
      .select("*", { count: "exact", head: true })
      .in("plan", ["abogado", "documentos"]);

    const tasaConversion =
      (totalUsuarios || 0) > 0
        ? ((pagadosDocs.length / (totalUsuarios || 1)) * 100)
        : 0;

    const usuarios = {
      total: totalUsuarios || 0,
      nuevos: nuevosUsuarios || 0,
      planAbogados: planAbogados || 0,
      tasaConversion,
    };

    // ── Quejas ─────────────────────────────────────────────────────────────────
    // Intentar consultar tabla quejas (puede no existir aún)
    let quejasTotales = 0;
    let quejasPendientes = 0;
    let quejasUltimas: any[] = [];

    try {
      let qQuejasTotal = admin.from("quejas").select("*", { count: "exact", head: true });
      if (inicio) qQuejasTotal = qQuejasTotal.gte("created_at", inicio).lte("created_at", fin);
      const { count: total } = await qQuejasTotal;
      quejasTotales = total || 0;

      let qQuejasPend = admin
        .from("quejas")
        .select("*", { count: "exact", head: true })
        .eq("estado", "pendiente");
      if (inicio) qQuejasPend = qQuejasPend.gte("created_at", inicio).lte("created_at", fin);
      const { count: pendientes } = await qQuejasPend;
      quejasPendientes = pendientes || 0;

      const { data: ultimasQuejas } = await admin
        .from("quejas")
        .select("id, folio, nombre, correo, descripcion, estado, created_at")
        .order("created_at", { ascending: false })
        .limit(10);
      quejasUltimas = ultimasQuejas || [];
    } catch {
      // Tabla quejas aún no existe en Supabase — devolvemos valores vacíos
    }

    const quejas = {
      total: quejasTotales,
      pendientes: quejasPendientes,
      ultimas: quejasUltimas,
    };

    // ── Actividad reciente ──────────────────────────────────────────────────────
    const eventos: any[] = [];

    // Últimos documentos
    const { data: ultDocs } = await admin
      .from("documentos")
      .select("id, tipo_escrito, estado, created_at, usuario_id")
      .order("created_at", { ascending: false })
      .limit(7);

    (ultDocs || []).forEach((d: any) => {
      const tipoNombre =
        d.tipo_escrito
          .replace(/_/g, " ")
          .replace(/\b\w/g, (l: string) => l.toUpperCase());
      if (d.estado === "pagado" || d.estado === "descargado") {
        eventos.push({
          id: `pago-${d.id}`,
          tipo: "pago",
          descripcion: `Pago recibido — ${tipoNombre}`,
          created_at: d.created_at,
        });
      } else if (d.estado === "generado") {
        // "generado" = el usuario llegó al formulario y lo envió sin pagar (flujo antiguo).
        // Con los fixes del 2-may-2026 esto ya no debería ocurrir.
        eventos.push({
          id: `doc-${d.id}`,
          tipo: "documento",
          descripcion: `⚠️ Generado sin pago — ${tipoNombre}`,
          created_at: d.created_at,
        });
      } else {
        // "borrador" = usuario inició el flujo (hizo clic en "Pagar y comenzar") pero no pagó.
        // Es un carrito abandonado normal — NO se generó ningún texto de documento.
        eventos.push({
          id: `doc-${d.id}`,
          tipo: "documento",
          descripcion: `Carrito abandonado — ${tipoNombre}`,
          created_at: d.created_at,
        });
      }
    });

    // Últimos usuarios
    const { data: ultUsuarios } = await admin
      .from("usuarios")
      .select("id, nombre, created_at")
      .order("created_at", { ascending: false })
      .limit(5);

    (ultUsuarios || []).forEach((u: any) => {
      eventos.push({
        id: `usr-${u.id}`,
        tipo: "usuario",
        descripcion: `Nuevo usuario registrado — ${u.nombre}`,
        created_at: u.created_at,
      });
    });

    // Últimas quejas
    quejasUltimas.slice(0, 5).forEach((q: any) => {
      eventos.push({
        id: `queja-${q.id}`,
        tipo: "queja",
        descripcion: `Queja recibida #${q.folio} — ${q.nombre}`,
        created_at: q.created_at,
      });
    });

    // Ordenar por fecha descendente y tomar 20
    const actividad = eventos
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 20);

    return NextResponse.json({ documentos, ingresos, usuarios, quejas, actividad });
  } catch (error) {
    console.error("Error en dashboard admin:", error);
    return NextResponse.json({ error: "Error interno del servidor." }, { status: 500 });
  }
}
