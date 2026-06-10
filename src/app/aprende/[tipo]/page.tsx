import { ESCRITOS as CATALOGO_ESCRITOS } from "@/config/escritos";
import { formatPrecioMXN, getPrecio } from "@/config/precios";
import { VideoExplicativo } from "@/components/VideoExplicativo";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ tipo: string }>;
}

interface ContenidoEducativo {
  quees: string;
  cuando: string;
  donde: string;
  necesitas: string[];
}

const contenidoEducativo: Record<string, ContenidoEducativo> = {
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
  querella: {
    quees:
      "Una querella es una denuncia especial para delitos que solo se investigan si tú lo pides. A diferencia de otros delitos que se persiguen de oficio, estos necesitan que tú presentes la queja formalmente.",
    cuando:
      "Cuando eres víctima de delitos como amenazas, fraude, abuso de confianza, daño a tu propiedad o difamación.",
    donde:
      "En la Fiscalía o Agencia del Ministerio Público más cercana.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Comprobante de domicilio",
      "Evidencias del delito: mensajes, recibos, fotos",
      "Datos del acusado (si los conoces)",
      "Testigos (si los hay)",
    ],
  },
  contestacion_demanda: {
    quees:
      "La contestación de demanda es el documento con el que respondes formalmente cuando alguien te demandó. Es tu oportunidad de dar tu versión de los hechos y defenderte ante el juez.",
    cuando:
      "Cuando recibes una notificación del juzgado informándote que alguien presentó una demanda en tu contra. Tienes un plazo para contestar (generalmente 9 días hábiles).",
    donde:
      "En el mismo juzgado que te notificó la demanda.",
    necesitas: [
      "La copia de la demanda que te notificaron",
      "Tu identificación oficial (INE)",
      "Pruebas que respalden tu defensa",
      "Comprobante de domicilio",
      "Cualquier documento mencionado en la demanda",
    ],
  },
  amparo_indirecto_penal: {
    quees:
      "El amparo indirecto en materia penal es un recurso que presentas ante un Juez de Distrito federal para proteger tus derechos cuando una autoridad penal actúa de forma injusta.",
    cuando:
      "Cuando una autoridad penal (juez, ministerio público, policía) viola tus derechos: detención ilegal, auto de vinculación injusto, negativa a otorgar libertad, etc.",
    donde:
      "En el Juzgado de Distrito en Materia Penal que corresponda a tu domicilio o al lugar de los hechos.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Copia del acto que reclamas (orden de aprehensión, auto de vinculación, etc.)",
      "Constancia de notificación (si aplica)",
      "Pruebas de la violación a tus derechos",
      "Comprobante de domicilio",
    ],
  },
  amparo_indirecto_familiar: {
    quees:
      "El amparo indirecto en materia familiar protege tus derechos cuando un juez familiar o una autoridad toma una decisión que viola tus garantías constitucionales en asuntos de familia.",
    cuando:
      "Cuando un juez familiar dicta una resolución que consideras injusta sobre custodia, pensión alimenticia, visitas, o cualquier asunto de familia que afecte tus derechos.",
    donde:
      "En el Juzgado de Distrito en Materia Civil que corresponda.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Copia de la resolución que reclamas",
      "Constancia de notificación de la resolución",
      "Pruebas de la violación a tus derechos",
      "Expediente o número de caso familiar",
    ],
  },
  amparo_indirecto_laboral: {
    quees:
      "El amparo indirecto en materia laboral protege tus derechos como trabajador cuando una autoridad del trabajo (Junta de Conciliación, tribunal laboral) o tu patrón, con apoyo de alguna autoridad, viola tus garantías.",
    cuando:
      "Cuando te despiden injustamente con apoyo de autoridades, una Junta de Conciliación no respeta el procedimiento, o cualquier autoridad laboral viola tus derechos.",
    donde:
      "En el Juzgado de Distrito en Materia de Trabajo que corresponda.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Contrato de trabajo o recibos de nómina",
      "Copia de la resolución o acto que reclamas",
      "Pruebas de la relación laboral",
      "Comprobante de domicilio",
    ],
  },
  guardia_custodia: {
    quees:
      "La guarda y custodia es el derecho y la obligación de un padre o madre de tener a sus hijos viviendo con ellos, cuidarlos, alimentarlos, educarlos y protegerlos. Cuando los padres se separan, el juez decide con quién vivirán los hijos, siempre buscando lo mejor para los niños.",
    cuando:
      "Cuando te separaste de tu pareja y necesitas que un juez determine legalmente que tus hijos vivan contigo. También cuando el otro padre/madre no cuida bien a los niños, los pone en riesgo, o no respeta los acuerdos de convivencia.",
    donde:
      "En el Juzgado Familiar de tu distrito judicial.",
    necesitas: [
      "Tu identificación oficial (INE)",
      "Actas de nacimiento de tus hijos",
      "Acta de matrimonio o prueba de concubinato (si aplica)",
      "Comprobante de domicilio",
      "Comprobantes de que tú cuidas a los hijos (recibos escolares, médicos)",
      "Cualquier prueba de riesgo si lo hay (denuncias, fotos, mensajes)",
    ],
  },
  recurso_apelacion: {
    quees:
      "La apelación es un recurso legal que te permite pedirle a un tribunal superior que revise una sentencia o resolución de un juez de primera instancia cuando consideras que se equivocó. Es como pedir una 'segunda opinión' judicial.",
    cuando:
      "Cuando un juez dictó una sentencia o resolución en tu contra y consideras que cometió errores: no valoró tus pruebas, aplicó mal la ley, no escuchó tus argumentos, o la resolución es injusta.",
    donde:
      "Se presenta ante el mismo juzgado que dictó la resolución, pero lo resuelve el Tribunal Superior de Justicia (Sala Civil, Penal o Familiar según la materia).",
    necesitas: [
      "Copia de la sentencia o resolución que impugnas",
      "Constancia de notificación (para calcular el plazo)",
      "Número de expediente",
      "Identificación oficial",
      "Argumentos claros de por qué la resolución es incorrecta",
    ],
  },
  recurso_revision_amparo: {
    quees:
      "El recurso de revisión en amparo es el medio para impugnar la sentencia de un Juzgado de Distrito ante un Tribunal Colegiado de Circuito. Si el Juez de Distrito negó tu amparo o lo concedió de forma insuficiente, la revisión te permite que un tribunal superior lo revise.",
    cuando:
      "Cuando el Juzgado de Distrito negó tu amparo, lo sobreseyó, o lo concedió para efectos que no resuelven tu problema. El plazo es de 10 días hábiles después de que te notifiquen la sentencia.",
    donde:
      "Se presenta ante el mismo Juzgado de Distrito que dictó la sentencia, pero lo resuelve el Tribunal Colegiado de Circuito competente.",
    necesitas: [
      "Copia de la sentencia del Juzgado de Distrito",
      "Número de expediente de amparo",
      "Constancia de notificación",
      "Identificación oficial",
      "Argumentos técnicos (agravios) de por qué la sentencia es incorrecta",
    ],
  },
  queja: {
    quees:
      "El recurso de queja es un medio de impugnación especial dentro del juicio de amparo. Sirve para combatir decisiones procesales específicas que no pueden ser apeladas ni revisadas por otra vía: desechamientos, decisiones sobre suspensión, excesos o defectos en el cumplimiento de sentencias.",
    cuando:
      "Cuando te desechan la demanda de amparo, te niegan o revocan la suspensión, o la autoridad no cumple correctamente la sentencia de amparo. El plazo es muy corto: 5 días hábiles.",
    donde:
      "Se presenta ante el Tribunal Colegiado de Circuito competente.",
    necesitas: [
      "Copia del auto o resolución que impugnas",
      "Número de expediente de amparo",
      "Constancia de notificación",
      "Identificación oficial",
      "Argumentos de por qué la resolución es incorrecta",
    ],
  },
  pension_adulto_mayor: {
    quees:
      "La pensión alimenticia para adulto mayor es un derecho que tienen las personas de 60 años o más para recibir apoyo económico de sus hijos u otros familiares. La ley reconoce a los adultos mayores como un grupo vulnerable con protección especial, y obliga a los hijos a sostener a sus padres cuando éstos no pueden mantenerse por sí mismos.",
    cuando:
      "Cuando tienes 60 años o más y tus hijos o familiares se niegan a apoyarte económicamente, te sacaron de tu casa, no te dan dinero para comida o medicinas, o simplemente te abandonaron. También aplica cuando recibes una pensión del gobierno (IMSS, ISSSTE, Bienestar) pero no te alcanza para cubrir tus necesidades básicas.",
    donde:
      "En el Juzgado Familiar de tu distrito judicial. Si no puedes ir personalmente por tu edad o estado de salud, puedes pedir que alguien de tu confianza te represente, o solicitar que el juzgado te atienda en tu domicilio.",
    necesitas: [
      "Tu identificación oficial (INE) o credencial del INAPAM",
      "Acta de nacimiento tuya (acredita tu edad)",
      "Actas de nacimiento de tus hijos (acreditan el parentesco)",
      "Constancia del IMSS o ISSSTE si recibes pensión",
      "Recetas médicas y comprobantes de gastos en medicamentos",
      "Comprobante de domicilio",
      "Cualquier prueba de que tus hijos tienen ingresos (si la tienes)",
    ],
  },
};

const BASE_URL = "https://www.justiciaparaelpueblo.com";

/** Pre-renderiza estáticamente todas las páginas educativas con contenido */
export function generateStaticParams() {
  return Object.keys(contenidoEducativo).map((id) => ({
    tipo: id.replace(/_/g, "-"),
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tipo } = await params;
  const tipoId = tipo.replace(/-/g, "_");
  const escrito = CATALOGO_ESCRITOS.find((e) => e.id === tipoId);
  const contenido = contenidoEducativo[tipoId];
  if (!escrito || !contenido) return {};

  const title = `${escrito.nombre}: qué es, cuándo y dónde tramitarlo | JusticIA para el Pueblo`;
  const description = contenido.quees.slice(0, 155).replace(/\s+\S*$/, "") + "…";
  const url = `${BASE_URL}/aprende/${tipo}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "es_MX",
      siteName: "JusticIA para el Pueblo",
      images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function AprendeTipoPage({ params }: PageProps) {
  const { tipo } = await params;
  const tipoId = tipo.replace(/-/g, "_");
  const escrito = CATALOGO_ESCRITOS.find((e) => e.id === tipoId);
  const contenido = contenidoEducativo[tipoId];

  if (!escrito || !contenido) {
    notFound();
  }

  const precioRaw = getPrecio(escrito.id);
  const precio = precioRaw > 0 ? formatPrecioMXN(precioRaw) : null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `¿Qué es ${escrito.nombre.toLowerCase()}?`,
        acceptedAnswer: { "@type": "Answer", text: contenido.quees },
      },
      {
        "@type": "Question",
        name: "¿Cuándo se utiliza?",
        acceptedAnswer: { "@type": "Answer", text: contenido.cuando },
      },
      {
        "@type": "Question",
        name: "¿Dónde se presenta?",
        acceptedAnswer: { "@type": "Answer", text: contenido.donde },
      },
      {
        "@type": "Question",
        name: "¿Qué documentos necesito?",
        acceptedAnswer: { "@type": "Answer", text: contenido.necesitas.join("; ") },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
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
            Crear mi documento{precio ? ` por ${precio}` : ""}
          </Link>
        </div>
      )}
    </div>
  );
}
