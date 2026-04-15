"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface Documento {
  id: string;
  tipo_escrito: string;
  estado: string;
  precio_cobrado: number | null;
  created_at: string;
  fuente?: "db" | "local";
}

const nombresEscritos: Record<string, string> = {
  demanda_alimentos: "Pensión alimenticia",
  denuncia_mp: "Denuncia ante Ministerio Público",
  divorcio_voluntario: "Divorcio voluntario",
  querella: "Querella penal",
  contestacion_demanda: "Contestación de demanda",
  amparo_indirecto_penal: "Amparo indirecto (penal)",
  amparo_indirecto_familiar: "Amparo indirecto (familiar)",
  amparo_indirecto_laboral: "Amparo indirecto (laboral)",
  pension_adulto_mayor: "Pensión alimenticia (adulto mayor)",
  guardia_custodia: "Guarda y custodia",
  recurso_apelacion: "Recurso de apelación",
  recurso_revision_amparo: "Revisión en amparo",
  queja: "Recurso de queja",
};

const estadoBadge: Record<
  string,
  { variante: "info" | "exito" | "advertencia" | "neutral"; texto: string }
> = {
  borrador: { variante: "neutral", texto: "Borrador" },
  generado: { variante: "info", texto: "Vista previa" },
  pagado: { variante: "exito", texto: "Pagado" },
  descargado: { variante: "exito", texto: "Descargado" },
};

function formatFecha(fecha: string): string {
  try {
    return new Date(fecha).toLocaleDateString("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return fecha;
  }
}

function cargarDocumentosLocales(): Documento[] {
  try {
    const docs: Documento[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("doc_")) {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.texto_generado) {
            docs.push({
              id: parsed.id || key.replace("doc_", ""),
              tipo_escrito: parsed.tipo_escrito || "desconocido",
              estado: parsed.estado || "generado",
              precio_cobrado: parsed.precio_cobrado || null,
              created_at: parsed.created_at || new Date().toISOString(),
              fuente: "local",
            });
          }
        }
      }
    }
    return docs.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  } catch {
    return [];
  }
}

export default function MisDocumentosPage() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarDocumentos() {
      const docsLocales = cargarDocumentosLocales();
      let docsDB: Documento[] = [];

      // Try to load from Supabase
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data } = await supabase
            .from("documentos")
            .select("id, tipo_escrito, estado, precio_cobrado, created_at")
            .eq("usuario_id", user.id)
            .order("created_at", { ascending: false });

          if (data) {
            docsDB = data.map((d) => ({ ...d, fuente: "db" as const }));
          }
        }
      } catch {
        // Supabase not available — use localStorage only
      }

      // Merge: DB docs take priority, add local-only docs
      const idsDB = new Set(docsDB.map((d) => d.id));
      const docsLocalesSinDuplicados = docsLocales.filter(
        (d) => !idsDB.has(d.id)
      );
      const merged = [...docsDB, ...docsLocalesSinDuplicados].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setDocumentos(merged);
      setCargando(false);
    }
    cargarDocumentos();
  }, []);

  if (cargando) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gris-900 mb-8">
          Mis documentos
        </h1>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-gris-100 rounded-2xl h-28"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-gris-900 mb-8">
        Mis documentos
      </h1>

      {documentos.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">&#128196;</div>
          <h2 className="text-lg font-semibold text-gris-700 mb-2">
            Aún no tienes documentos
          </h2>
          <p className="text-sm text-gris-500 mb-6">
            Cuando generes tu primer documento aparecerá aquí.
          </p>
          <Link href="/">
            <Button variante="primario">Crear mi primer documento</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {documentos.map((doc) => {
            const info = estadoBadge[doc.estado] || estadoBadge.borrador;
            const pagado =
              doc.estado === "pagado" || doc.estado === "descargado";

            return (
              <Card key={doc.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">&#128196;</span>
                      <h2 className="font-semibold text-gris-900">
                        {nombresEscritos[doc.tipo_escrito] ||
                          doc.tipo_escrito.replace(/_/g, " ")}
                      </h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gris-500">
                        {formatFecha(doc.created_at)}
                      </span>
                      <Badge variante={info.variante}>{info.texto}</Badge>
                      {doc.fuente === "local" && (
                        <Badge variante="advertencia">Solo en este dispositivo</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {pagado ? (
                      <>
                        <a
                          href={`/api/descargar/${doc.id}?formato=docx`}
                          className="px-4 py-2 text-sm font-medium rounded-xl bg-azul-marino text-white hover:bg-azul-marino/90 transition-colors"
                        >
                          Word
                        </a>
                        <a
                          href={`/api/descargar/${doc.id}?formato=pdf`}
                          className="px-4 py-2 text-sm font-medium rounded-xl border border-azul-marino text-azul-marino hover:bg-azul-marino/5 transition-colors"
                        >
                          PDF
                        </a>
                      </>
                    ) : (
                      <div className="flex gap-2">
                        <Link
                          href={`/vista-previa/${doc.id}`}
                          className="px-4 py-2 text-sm font-medium rounded-xl border border-azul-marino text-azul-marino hover:bg-azul-marino/5 transition-colors"
                        >
                          Ver
                        </Link>
                        <Link
                          href={`/pago/${doc.id}`}
                          className="px-4 py-2 text-sm font-medium rounded-xl bg-rojo-patrio text-white hover:bg-rojo-patrio/90 transition-colors"
                        >
                          Pagar
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
