"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { VistaPrevia } from "@/components/VistaPrevia";
import Link from "next/link";

interface DocumentoPreview {
  id: string;
  tipo_escrito: string;
  texto_generado: string;
  precio_cobrado: number;
  estado: string;
}

export default function VistaPreviaPage() {
  const params = useParams();
  const router = useRouter();
  const documentoId = params.documentoId as string;
  const [documento, setDocumento] = useState<DocumentoPreview | null>(null);
  const [cargando, setCargando] = useState(true);
  const [esAdmin, setEsAdmin] = useState(false);
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);
  const [descargando, setDescargando] = useState(false);

  useEffect(() => {
    async function cargarDocumento() {
      try {
        const [docRes, meRes] = await Promise.all([
          fetch(`/api/generar-documento?id=${documentoId}`),
          fetch("/api/auth/me"),
        ]);
        if (docRes.ok) {
          const data = await docRes.json();
          setDocumento(data);
        }
        if (meRes.ok) {
          const { usuario } = await meRes.json();
          if (usuario) {
            setUsuarioLogueado(true);
            if (usuario.esAdmin) setEsAdmin(true);
          }
        }
      } catch {
        // Error loading document
      } finally {
        setCargando(false);
      }
    }
    cargarDocumento();
  }, [documentoId]);

  async function handleDescargarGratis(formato: "docx" | "pdf") {
    setDescargando(true);
    try {
      const res = await fetch(`/api/descargar/${documentoId}?formato=${formato}`);
      if (!res.ok) throw new Error("Error al descargar");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `documento.${formato}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      // Error downloading
    } finally {
      setDescargando(false);
    }
  }

  if (cargando) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gris-200 rounded w-64 mx-auto mb-4" />
          <div className="h-96 bg-gris-100 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!documento) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gris-900 mb-4">
          Documento no encontrado
        </h1>
        <Link href="/" className="text-azul-marino font-medium hover:underline">
          &larr; Volver al inicio
        </Link>
      </div>
    );
  }

  // El documento existe pero aún no fue generado por la IA (borrador sin texto)
  if (!documento.texto_generado) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <h1 className="text-xl font-bold text-yellow-900 mb-2">
            Documento en proceso
          </h1>
          <p className="text-sm text-yellow-800">
            Este documento aún no ha sido generado. Si eres administrador, regresa al
            formulario y completa el proceso de generación.
          </p>
        </div>
        <Link href="/" className="text-azul-marino font-medium hover:underline">
          &larr; Volver al inicio
        </Link>
      </div>
    );
  }

  const precioFormateado = documento.precio_cobrado
    ? `$${(documento.precio_cobrado / 100).toFixed(0)} MXN`
    : "";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* Banner de éxito */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
        <h1 className="text-xl font-bold text-green-900 mb-1">
          ¡Tu documento está listo!
        </h1>
        <p className="text-sm text-green-700">
          Esta es una vista previa. Para descargar el documento completo sin
          marca de agua, realiza el pago.
        </p>
      </div>

      {/* Banner de registro opcional para usuarios no logueados */}
      {!usuarioLogueado && (
        <div className="bg-azul-marino/5 border border-azul-marino/20 rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-azul-marino">
              💡 ¿Quieres guardar tu historial de documentos?
            </p>
            <p className="text-xs text-gris-600 mt-1">
              Crea una cuenta gratis para acceder a tus documentos desde
              cualquier dispositivo. Es opcional — puedes continuar sin registrarte.
            </p>
          </div>
          <Link
            href={`/auth/registro?redirect=/vista-previa/${documentoId}`}
            className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl border border-azul-marino text-azul-marino text-sm font-medium hover:bg-azul-marino hover:text-white transition-colors min-h-[40px]"
          >
            Crear cuenta gratis
          </Link>
        </div>
      )}

      <VistaPrevia textoDocumento={documento.texto_generado} />

      {esAdmin ? (
        <div className="mt-8 bg-white border border-green-200 rounded-xl p-6 text-center">
          <p className="text-green-700 font-semibold mb-4">
            Documento gratuito (cuenta administrador)
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              variante="primario"
              tamano="lg"
              onClick={() => handleDescargarGratis("docx")}
              cargando={descargando}
            >
              Descargar gratis (Word)
            </Button>
            <Button
              variante="primario"
              tamano="lg"
              onClick={() => handleDescargarGratis("pdf")}
              cargando={descargando}
            >
              Descargar gratis (PDF)
            </Button>
          </div>
          <p className="text-xs text-gris-400 mt-3">
            Archivo sin marca de agua, listo para usar
          </p>
        </div>
      ) : (
        <div className="mt-8 bg-white border border-gris-200 rounded-xl p-6 text-center">
          <p className="text-gris-600 mb-4">
            Para descargar el documento completo sin marca de agua:
          </p>
          <Button
            variante="primario"
            tamano="lg"
            onClick={() => router.push(`/pago/${documentoId}`)}
          >
            Descargar por {precioFormateado} &rarr;
          </Button>
          <p className="text-xs text-gris-400 mt-3">
            Recibes archivo Word editable + PDF listo para imprimir
          </p>
        </div>
      )}
    </div>
  );
}
