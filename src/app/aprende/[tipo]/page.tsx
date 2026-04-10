import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import { VideoExplicativo } from "@/components/VideoExplicativo";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ tipo: string }>;
}

const contenidoEducativo: Record<string, { quees: string; cuando: string; donde: string; necesitas: string[] }> = {
  demanda_alimentos: {
    quees:
      "Una demanda de alimentos es un documento legal que presentas ante un juez para pedirle que obligue a otra persona a darte dinero para cubrir tus necesidades básicas: comida, vivienda, ropa, educación y salud.",
    cuando:
      "Cuando tu ex pareja, papá, mamá u otra persona obligada por ley no te da dinero para mantenerte a ti o a tus hijos.",
    donde:
      "En el Juzgado Familiar de tu distrito judicial. Si no sabes cuál es, pregunta en el Palacio de Justicia de tu ciudad.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Acta de nacimiento tuya y de tus hijos",
      "Acta de matrimonio (si aplica)",
      "Comprobante de domicilio",
      "Cualquier prueba de los ingresos de la otra persona",
    ],
  },
  denuncia_mp: {
    quees:
      "Una denuncia es el documento que presentas ante el Ministerio Público para reportar que fuiste víctima de un delito. Con esto, la fiscalía inicia una investigación.",
    cuando:
      "Inmediatamente después de que seas víctima de un delito: robo, fraude, amenazas, lesiones, daño en propiedad, etc.",
    donde:
      "En la Fiscalía o Agencia del Ministerio Público más cercana a donde ocurrieron los hechos.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Comprobante de domicilio",
      "Cualquier evidencia: fotos, videos, recibos, mensajes",
      "Datos del agresor (si los conoces)",
      "Nombre de testigos (si los hay)",
    ],
  },
  divorcio_voluntario: {
    quees:
      "El divorcio voluntario es cuando tú y tu pareja están de acuerdo en separarse legalmente. Es más rápido y sencillo que un divorcio donde hay conflicto.",
    cuando:
      "Cuando ambos cónyuges quieren terminar su matrimonio de manera pacífica y están de acuerdo en cómo repartir bienes y la custodia de los hijos.",
    donde:
      "En el Juzgado Familiar de tu distrito judicial, o ante un notario público si no tienen hijos menores ni bienes.",
    necesitas: [
      "Identificación oficial de ambos cónyuges",
      "Acta de matrimonio original",
      "Actas de nacimiento de los hijos (si hay)",
      "Convenio sobre custodia, alimentos y bienes",
      "Comprobante de domicilio",
    ],
  },
};

export default async function AprendeTipoPage({ params }: PageProps) {
  const { tipo } = await params;
  const tipoId = tipo.replace(/-/g, "_");
  const escrito = CATALOGO_ESCRITOS.find((e) => e.id === tipoId);
  const contenido = contenidoEducativo[tipoId];

  if (!escrito || !contenido) {
    notFound();
  }

  const precio = formatPrecioMXN(getPrecio(escrito.id));

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
      <Link
        href="/aprende"
        className="inline-flex items-center text-sm text-gris-500 hover:text-azul-marino mb-6 transition-colors"
      >
        &larr; Volver a Aprende
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl">{escrito.icono}</span>
        <h1 className="text-2xl md:text-3xl font-bold text-gris-900">
          {escrito.nombre}
        </h1>
      </div>

      <VideoExplicativo videoId={escrito.videoId} titulo={escrito.nombre} />

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="text-lg font-semibold text-azul-marino mb-2">
            ¿Qué es?
          </h2>
          <p className="text-gris-700 leading-relaxed">{contenido.quees}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-azul-marino mb-2">
            ¿Cuándo lo necesitas?
          </h2>
          <p className="text-gris-700 leading-relaxed">{contenido.cuando}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-azul-marino mb-2">
            ¿Dónde lo presentas?
          </h2>
          <p className="text-gris-700 leading-relaxed">{contenido.donde}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-azul-marino mb-2">
            ¿Qué documentos necesitas llevar?
          </h2>
          <ul className="space-y-2">
            {contenido.necesitas.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-gris-700"
              >
                <span className="text-green-600 mt-1">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {escrito.disponible && (
        <div className="mt-10 bg-gris-50 rounded-2xl p-6 text-center">
          <p className="text-gris-700 mb-4">
            ¿Listo(a) para crear tu documento?
          </p>
          <Link
            href={`/escribir/${tipo}`}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-azul-marino text-white font-semibold hover:bg-azul-marino/90 transition-colors min-h-[48px]"
          >
            Crear mi documento por {precio}
          </Link>
        </div>
      )}
    </div>
  );
}
