import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso de Privacidad — JusticIA para el Pueblo",
  description:
    "Aviso de Privacidad Integral de JusticIA para el Pueblo conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-gris-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gris-200 p-6 md:p-10 lg:p-12">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-azul-marino mb-3">
              Aviso de Privacidad Integral
            </h1>
            <p className="text-gris-500 text-sm">
              Última actualización: 16 de abril de 2026
            </p>
          </div>

          <div className="prose prose-gris max-w-none space-y-8 text-gris-700 text-sm md:text-base leading-relaxed">
            {/* I. Identidad del Responsable */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                I. Identidad y Domicilio del Responsable
              </h2>
              <p>
                <strong>JusticIA para el Pueblo</strong> (en lo sucesivo, el
                &quot;Responsable&quot;), con domicilio para efectos del presente
                aviso de privacidad en: correo electrónico{" "}
                <a
                  href="mailto:abogadostlajomulco@gmail.com"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  abogadostlajomulco@gmail.com
                </a>
                , es el responsable del uso y protección de sus datos personales,
                y al respecto le informa lo siguiente:
              </p>
            </section>

            {/* II. Datos Personales Recabados */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                II. Datos Personales que se Recaban
              </h2>
              <p>
                Para las finalidades señaladas en el presente aviso de
                privacidad, podemos recabar sus datos personales de las
                siguientes maneras: cuando usted nos los proporciona
                directamente a través de nuestro sitio web, formularios de
                registro, y durante el proceso de generación de documentos
                legales.
              </p>

              <h3 className="text-lg font-semibold text-gris-800 mt-4 mb-2">
                Datos personales ordinarios:
              </h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Nombre completo</li>
                <li>Correo electrónico</li>
                <li>Número telefónico</li>
                <li>Domicilio</li>
                <li>Datos de identificación (CURP, RFC, en su caso)</li>
                <li>
                  Información de pago (procesada de forma segura a través de
                  Stripe; el Responsable no almacena números de tarjeta)
                </li>
              </ul>

              <h3 className="text-lg font-semibold text-gris-800 mt-4 mb-2">
                Datos personales sensibles:
              </h3>
              <p>
                Para la generación de ciertos documentos legales, podemos
                recabar datos que se consideran sensibles conforme a la LFPDPPP,
                tales como:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Datos familiares y estado civil (relaciones de parentesco,
                  datos de cónyuge, hijos, dependientes)
                </li>
                <li>
                  Información relacionada con procedimientos legales (hechos,
                  circunstancias de denuncias o demandas)
                </li>
                <li>
                  Datos patrimoniales (ingresos, bienes, para efectos de
                  demandas de alimentos o divorcios)
                </li>
              </ul>
              <p className="mt-3">
                Al proporcionar estos datos sensibles, usted otorga su
                consentimiento expreso para su tratamiento conforme a las
                finalidades descritas en este aviso. El Responsable se
                compromete a que los mismos serán tratados bajo las medidas de
                seguridad más estrictas para garantizar su confidencialidad.
              </p>
            </section>

            {/* III. Finalidades del tratamiento */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                III. Finalidades del Tratamiento de Datos
              </h2>

              <h3 className="text-lg font-semibold text-gris-800 mt-4 mb-2">
                Finalidades primarias (necesarias):
              </h3>
              <ol className="list-decimal pl-6 space-y-1">
                <li>
                  Crear y administrar su cuenta de usuario en la plataforma.
                </li>
                <li>
                  Generar documentos legales personalizados (demandas,
                  denuncias, divorcios, amparos, querellas, contestaciones de
                  demanda y otros escritos jurídicos).
                </li>
                <li>Procesar pagos por los servicios contratados.</li>
                <li>
                  Prestar los servicios solicitados y dar seguimiento a los
                  mismos.
                </li>
                <li>
                  Contactar al usuario para asuntos relacionados con los
                  servicios contratados.
                </li>
                <li>
                  Cumplir con obligaciones legales y requerimientos de
                  autoridades competentes.
                </li>
              </ol>

              <h3 className="text-lg font-semibold text-gris-800 mt-4 mb-2">
                Finalidades secundarias (no necesarias):
              </h3>
              <ol className="list-decimal pl-6 space-y-1">
                <li>
                  Enviar comunicaciones informativas sobre cambios en el
                  servicio, nuevas funcionalidades o contenido educativo legal.
                </li>
                <li>
                  Realizar análisis estadísticos y de uso de la plataforma para
                  mejorar nuestros servicios.
                </li>
                <li>
                  Enviar encuestas de satisfacción sobre el servicio prestado.
                </li>
              </ol>
              <p className="mt-3">
                Si usted no desea que sus datos personales sean tratados para
                las finalidades secundarias, puede enviar un correo electrónico
                a{" "}
                <a
                  href="mailto:abogadostlajomulco@gmail.com"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  abogadostlajomulco@gmail.com
                </a>{" "}
                indicando expresamente las finalidades secundarias para las que
                no otorga su consentimiento. La negativa para el uso de sus
                datos personales para estas finalidades no será motivo para que
                le neguemos los servicios que solicita o contrata con nosotros.
              </p>
            </section>

            {/* IV. Transferencias de datos */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                IV. Transferencias de Datos Personales a Terceros
              </h2>
              <p>
                Le informamos que sus datos personales pueden ser transferidos y
                tratados dentro y fuera del país, por las siguientes personas,
                empresas, organizaciones o autoridades distintas al Responsable:
              </p>

              <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm border-collapse border border-gris-300">
                  <thead>
                    <tr className="bg-gris-100">
                      <th className="border border-gris-300 px-4 py-2 text-left font-semibold text-gris-800">
                        Destinatario
                      </th>
                      <th className="border border-gris-300 px-4 py-2 text-left font-semibold text-gris-800">
                        Finalidad
                      </th>
                      <th className="border border-gris-300 px-4 py-2 text-left font-semibold text-gris-800">
                        Consentimiento
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gris-300 px-4 py-2">
                        <strong>Stripe, Inc.</strong>
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Procesamiento seguro de pagos con tarjeta de
                        crédito/débito.
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Necesario para la prestación del servicio (Art. 37,
                        fracción II, LFPDPPP).
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gris-300 px-4 py-2">
                        <strong>Supabase, Inc.</strong>
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Almacenamiento seguro de datos y autenticación de
                        usuarios.
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Necesario para la prestación del servicio (Art. 37,
                        fracción II, LFPDPPP).
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gris-300 px-4 py-2">
                        <strong>Anthropic, PBC</strong>
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Generación de documentos legales mediante inteligencia
                        artificial. Los datos proporcionados para la creación del
                        documento son enviados al modelo de IA para su
                        procesamiento.
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Necesario para la prestación del servicio (Art. 37,
                        fracción II, LFPDPPP).
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gris-300 px-4 py-2">
                        <strong>Autoridades competentes</strong>
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        Cuando sea requerido por ley o por resolución de
                        autoridad competente.
                      </td>
                      <td className="border border-gris-300 px-4 py-2">
                        No requiere consentimiento (Art. 37, fracción IV,
                        LFPDPPP).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3">
                Le informamos que los terceros receptores de datos personales
                asumen las mismas obligaciones y responsabilidades previstas en
                la LFPDPPP. El Responsable tomará las medidas necesarias para
                garantizar que las transferencias se realicen conforme a la
                legislación aplicable.
              </p>
            </section>

            {/* V. Derechos ARCO */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                V. Derechos ARCO (Acceso, Rectificación, Cancelación y
                Oposición)
              </h2>
              <p>
                Usted tiene derecho a conocer qué datos personales tenemos de
                usted, para qué los utilizamos y las condiciones del uso que les
                damos (Acceso). Asimismo, es su derecho solicitar la corrección
                de su información personal en caso de que esté desactualizada,
                sea inexacta o incompleta (Rectificación); que la eliminemos de
                nuestros registros o bases de datos cuando considere que la misma
                no está siendo utilizada adecuadamente (Cancelación); así como
                oponerse al uso de sus datos personales para fines específicos
                (Oposición). Estos derechos se conocen como derechos ARCO.
              </p>

              <h3 className="text-lg font-semibold text-gris-800 mt-4 mb-2">
                Procedimiento para ejercer sus derechos ARCO:
              </h3>
              <p>
                Para ejercer cualquiera de los derechos ARCO, usted deberá
                enviar una solicitud al correo electrónico{" "}
                <a
                  href="mailto:abogadostlajomulco@gmail.com"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  abogadostlajomulco@gmail.com
                </a>{" "}
                con la siguiente información:
              </p>
              <ol className="list-decimal pl-6 space-y-1 mt-2">
                <li>
                  Nombre completo del titular de los datos y correo electrónico
                  registrado en la plataforma.
                </li>
                <li>
                  Copia de identificación oficial vigente (INE, pasaporte) para
                  acreditar su identidad.
                </li>
                <li>
                  Descripción clara y precisa de los datos personales respecto de
                  los cuales se busca ejercer alguno de los derechos ARCO.
                </li>
                <li>
                  El derecho que desea ejercer (Acceso, Rectificación,
                  Cancelación u Oposición) y la razón de su solicitud.
                </li>
                <li>
                  Cualquier otro elemento o documento que facilite la
                  localización de los datos personales.
                </li>
              </ol>
              <p className="mt-3">
                El Responsable comunicará al titular, en un plazo máximo de{" "}
                <strong>20 (veinte) días hábiles</strong>, contados desde la
                fecha en que se recibió la solicitud, la determinación adoptada,
                a efecto de que, si resulta procedente, se haga efectiva la misma
                dentro de los <strong>15 (quince) días hábiles</strong>{" "}
                siguientes a la fecha en que se comunique la respuesta. Los
                plazos antes referidos podrán ser ampliados una sola vez por un
                periodo igual, siempre y cuando así lo justifiquen las
                circunstancias del caso, conforme al artículo 32 de la LFPDPPP.
              </p>
            </section>

            {/* VI. Revocación del consentimiento */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                VI. Revocación del Consentimiento
              </h2>
              <p>
                Usted puede revocar el consentimiento que, en su caso, nos haya
                otorgado para el tratamiento de sus datos personales. Sin
                embargo, es importante que tenga en cuenta que no en todos los
                casos podremos atender su solicitud o concluir el uso de forma
                inmediata, ya que es posible que por alguna obligación legal
                requiramos seguir tratando sus datos personales. Asimismo, usted
                deberá considerar que, para ciertos fines, la revocación de su
                consentimiento implicará que no le podamos seguir prestando el
                servicio que nos solicitó, o la conclusión de su relación con
                nosotros.
              </p>
              <p className="mt-3">
                Para revocar su consentimiento deberá enviar su solicitud al
                correo electrónico{" "}
                <a
                  href="mailto:abogadostlajomulco@gmail.com"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  abogadostlajomulco@gmail.com
                </a>{" "}
                siguiendo el mismo procedimiento descrito para el ejercicio de
                los derechos ARCO.
              </p>
            </section>

            {/* VII. Limitación al uso o divulgación */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                VII. Limitación al Uso o Divulgación de sus Datos Personales
              </h2>
              <p>
                Si usted desea limitar el uso o divulgación de su información
                personal, podrá enviar su solicitud al correo{" "}
                <a
                  href="mailto:abogadostlajomulco@gmail.com"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  abogadostlajomulco@gmail.com
                </a>
                . La solicitud deberá contener su nombre completo, correo
                registrado y la descripción clara de los datos cuyo uso desea
                limitar.
              </p>
            </section>

            {/* VIII. Uso de cookies */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                VIII. Uso de Cookies y Tecnologías de Rastreo
              </h2>
              <p>
                Le informamos que nuestro sitio web utiliza cookies y otras
                tecnologías de rastreo (web beacons, pixels) para los siguientes
                fines:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>
                  <strong>Cookies esenciales:</strong> necesarias para el
                  funcionamiento del sitio web, la autenticación de su sesión y
                  la seguridad de su cuenta.
                </li>
                <li>
                  <strong>Cookies funcionales:</strong> permiten recordar sus
                  preferencias y personalizar su experiencia en la plataforma.
                </li>
                <li>
                  <strong>Cookies analíticas:</strong> nos ayudan a comprender
                  cómo interactúan los usuarios con el sitio web, a fin de
                  mejorar nuestros servicios.
                </li>
              </ul>
              <p className="mt-3">
                Usted puede deshabilitar el uso de cookies a través de la
                configuración de su navegador de internet. Sin embargo, al
                deshabilitar las cookies esenciales, algunas funcionalidades del
                sitio web podrían no estar disponibles.
              </p>
            </section>

            {/* IX. Cambios al aviso */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                IX. Cambios al Aviso de Privacidad
              </h2>
              <p>
                El presente aviso de privacidad puede sufrir modificaciones,
                cambios o actualizaciones derivadas de nuevos requerimientos
                legales, de nuestras propias necesidades por los servicios que
                ofrecemos, de nuestras prácticas de privacidad, de cambios en
                nuestro modelo de negocio, o por otras causas.
              </p>
              <p className="mt-3">
                Nos comprometemos a mantenerlo informado sobre los cambios que
                pueda sufrir el presente aviso de privacidad, a través de la
                publicación de la versión actualizada en nuestro sitio web en
                esta misma dirección:{" "}
                <strong>
                  <Link
                    href="/privacidad"
                    className="text-azul-marino underline hover:text-azul-marino/80"
                  >
                    justiciaporelpueblo.com/privacidad
                  </Link>
                </strong>
                .
              </p>
            </section>

            {/* X. Consentimiento */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                X. Consentimiento
              </h2>
              <p>
                Al registrarse en la plataforma y/o hacer uso de los servicios
                de <strong>JusticIA para el Pueblo</strong>, usted manifiesta
                que ha leído, entendido y acepta los términos y condiciones de
                este aviso de privacidad, otorgando su consentimiento para el
                tratamiento de sus datos personales conforme a lo aquí descrito.
              </p>
              <p className="mt-3">
                En caso de que proporcione datos personales sensibles, se
                entenderá que otorga su consentimiento expreso al momento de
                ingresarlos en los formularios de la plataforma, salvo que
                indique lo contrario.
              </p>
            </section>

            {/* XI. Ante quién puede presentar quejas */}
            <section>
              <h2 className="text-xl font-bold text-azul-marino mb-3">
                XI. Autoridad para Presentar Quejas o Denuncias
              </h2>
              <p>
                Si usted considera que su derecho a la protección de datos
                personales ha sido lesionado por alguna conducta u omisión de
                nuestra parte, o presume alguna violación a las disposiciones
                previstas en la LFPDPPP y demás ordenamientos aplicables, podrá
                interponer su queja o denuncia ante el Instituto Nacional de
                Transparencia, Acceso a la Información y Protección de Datos
                Personales (INAI). Para mayor información, visite{" "}
                <a
                  href="https://home.inai.org.mx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-azul-marino underline hover:text-azul-marino/80"
                >
                  www.inai.org.mx
                </a>
                .
              </p>
            </section>

            {/* Fundamento Legal */}
            <section className="bg-gris-50 rounded-xl p-5 mt-8 border border-gris-200">
              <h2 className="text-lg font-bold text-gris-800 mb-2">
                Fundamento Legal
              </h2>
              <p className="text-xs md:text-sm text-gris-600">
                El presente Aviso de Privacidad se emite en cumplimiento de los
                artículos 15, 16 y demás aplicables de la Ley Federal de
                Protección de Datos Personales en Posesión de los Particulares
                (LFPDPPP), así como de los artículos 23 al 30 de su Reglamento y
                de los Lineamientos del Aviso de Privacidad publicados en el
                Diario Oficial de la Federación.
              </p>
            </section>

            {/* Contacto */}
            <section className="text-center mt-8 pt-6 border-t border-gris-200">
              <p className="text-gris-500 text-sm">
                Para cualquier duda o aclaración respecto de este aviso de
                privacidad, puede contactarnos en:
              </p>
              <a
                href="mailto:abogadostlajomulco@gmail.com"
                className="text-azul-marino font-semibold text-lg underline hover:text-azul-marino/80 mt-2 inline-block"
              >
                abogadostlajomulco@gmail.com
              </a>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
