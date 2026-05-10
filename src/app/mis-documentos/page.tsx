"use client";

import { useEffect, useState } from "react";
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
}

const nombresEscritos: Record<string, string> = {
  demanda_alimentos: "Pensión alimenticia",
  denuncia_mp: "Denuncia ante Ministerio Público",
  divorcio_voluntario: "Divorcio voluntario",
  querella: "Querella penal",
  contestacion_demanda: "Contestación de demanda",
  amparo_indirecto_penal: "Amparo Indirecto (Atención Médica IMSS)",
  amparo_indirecto_familiar: "Amparo indirecto (familiar)",
  amparo_indirecto_laboral: "Amparo indirecto (laboral)",
};

const estadoBadge: Record<string, { variante: "info" | "exito" | "advertencia" | "neutral"; texto: string }> = {
  borrador: { variante: "neutral", texto: "Borrador" },
  generado: { variante: "info", texto: "Vista previa" },
  pagado: { variante: "exito", texto: "Pagado" },
  descargado: { variante: "exito", texto: "Descargado" },
};

function formatFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function MisDocumentosPage() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarDocumentos() {
      try {
        const res = await fetch("/api/mis-documentos");
        if (res.ok) {
          const data = await res.json();
          setDocumentos(data.documentos || []);
        }
      } catch {
        // Error loading
      } finally {
        setCargando(false);
      }
    }
    cargarDocumentos();
  }, []);

  if (cargando) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gris-900 mb-8">Mis documentos</h1>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-gris-100 rounded-2xl h-28" />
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
            const pagado = doc.estado === "pagado" || doc.estado === "descargado";

            return (
              <Card key={doc.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">&#128196;</span>
                      <h2 className="font-semibold text-gris-900">
                        {nombresEscritos[doc.tipo_escrito] || doc.tipo_escrito}
                      </h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gris-500">
                        {formatFecha(doc.created_at)}
                      </span>
                      <Badge variante={info.variante}>{info.texto}</Badge>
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
                    ) : doc.estado === "generado" ? (
                      <Link
                        href={`/pago/${doc.id}`}
                        className="px-4 py-2 text-sm font-medium rounded-xl bg-rojo-patrio text-white hover:bg-rojo-patrio/90 transition-colors"
                      >
                        Pagar para descargar
                      </Link>
                    ) : (
                      <Link
                        href={`/vista-previa/${doc.id}`}
                        className="px-4 py-2 text-sm font-medium rounded-xl border border-gris-300 text-gris-700 hover:bg-gris-50 transition-colors"
                      >
                        Ver documento
                      </Link>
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
