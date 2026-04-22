import { Card } from "@/components/ui/Card";

export default function RevisionAbogadoPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-16">
      {/* Próximamente banner */}
      <div className="mb-8 rounded-2xl border-2 border-dorado bg-dorado/10 px-6 py-4 text-center">
        <span className="text-lg md:text-xl font-bold text-dorado">
          Próximamente
        </span>
        <p className="text-sm text-gris-600 mt-1">
          Estamos preparando este servicio. Pronto estará disponible.
        </p>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-4xl font-bold text-gris-900 mb-4">
          Servicios profesionales de abogados
        </h1>
        <p className="text-lg text-gris-600 max-w-2xl mx-auto">
          Complementa tu documento generado por IA con el apoyo de abogados
          titulados con cédula profesional. Tú eliges el servicio que necesitas.
        </p>
      </div>

      {/* Two service cards side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Revisión por Abogado */}
        <div className="relative bg-white border-2 border-dorado rounded-2xl p-8 opacity-60 pointer-events-none select-none">
          <div className="absolute inset-0 bg-white/40 rounded-2xl z-10" />
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-dorado/10 text-dorado px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Revisión de documento
            </div>
            <div className="text-4xl font-bold text-azul-marino mb-1">
              $30 <span className="text-lg font-normal text-gris-500">MXN / página</span>
            </div>
            <p className="text-sm text-gris-500">
              El costo se calcula según el número de páginas
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {[
              "Revisión completa por un abogado titulado con cédula profesional",
              "Verificación de requisitos legales de forma y fondo",
              "Corrección de errores si los hubiera",
              "Sugerencias para fortalecer tu documento",
              "Respuesta en máximo 48 horas hábiles",
              "Constancia de revisión firmada por el abogado",
            ].map((beneficio, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gris-700">
                <span className="text-dorado font-bold mt-0.5">&#10003;</span>
                {beneficio}
              </li>
            ))}
          </ul>

          <button
            disabled
            className="flex items-center justify-center w-full px-6 py-4 rounded-xl bg-gris-300 text-gris-500 font-semibold cursor-not-allowed min-h-[52px]"
          >
            Solicitar revisión
          </button>
        </div>

        {/* Asesoría Virtual */}
        <div className="relative bg-white border-2 border-azul-marino rounded-2xl p-8 opacity-60 pointer-events-none select-none">
          <div className="absolute inset-0 bg-white/40 rounded-2xl z-10" />
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-azul-marino/10 text-azul-marino px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Asesoría virtual en vivo
            </div>
            <div className="text-4xl font-bold text-azul-marino mb-1">
              $200 <span className="text-lg font-normal text-gris-500">MXN / 45 min</span>
            </div>
            <p className="text-sm text-gris-500">
              Sesión por videollamada con un abogado especialista
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {[
              "Videollamada privada de 45 minutos con un abogado titulado",
              "Resolución de dudas sobre tu caso en particular",
              "Orientación sobre los pasos a seguir después de tu documento",
              "El abogado revisa tu documento contigo en tiempo real",
              "Puedes preguntar sobre cualquier tema legal",
              "Agenda en el horario que más te convenga",
            ].map((beneficio, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gris-700">
                <span className="text-azul-marino font-bold mt-0.5">&#10003;</span>
                {beneficio}
              </li>
            ))}
          </ul>

          <button
            disabled
            className="flex items-center justify-center w-full px-6 py-4 rounded-xl bg-gris-300 text-gris-500 font-semibold cursor-not-allowed min-h-[52px]"
          >
            Agendar asesoría virtual
          </button>
        </div>
      </div>

      {/* How it works - Revisión */}
      <section className="mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-8 text-center">
          ¿Cómo funciona la revisión?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              paso: "1",
              titulo: "Genera tu documento",
              desc: "Crea tu documento con nuestra plataforma de IA como lo harías normalmente.",
            },
            {
              paso: "2",
              titulo: "Solicita la revisión",
              desc: "Selecciona la opción 'Revisión por Abogado' al momento de descargar. El costo es de $30 MXN por página.",
            },
            {
              paso: "3",
              titulo: "Recibe tu documento revisado",
              desc: "En máximo 48 horas hábiles, un abogado con cédula profesional revisará y, si es necesario, corregirá tu documento.",
            },
          ].map((item) => (
            <Card key={item.paso}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-dorado/10 text-dorado flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.paso}
                </div>
                <h3 className="text-base font-semibold text-gris-900 mb-2">
                  {item.titulo}
                </h3>
                <p className="text-sm text-gris-600">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works - Asesoría */}
      <section className="mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-8 text-center">
          ¿Cómo funciona la asesoría virtual?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              paso: "1",
              titulo: "Agenda tu cita",
              desc: "Elige el día y horario que mejor te acomode. Puedes agendar desde tu celular.",
            },
            {
              paso: "2",
              titulo: "Conéctate a la videollamada",
              desc: "Te enviaremos un enlace por correo electrónico para conectarte con tu abogado a la hora programada.",
            },
            {
              paso: "3",
              titulo: "Resuelve tus dudas",
              desc: "Durante 45 minutos, un abogado especialista te orientará sobre tu caso, revisará tu documento y te dirá los pasos a seguir.",
            },
          ].map((item) => (
            <Card key={item.paso}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-azul-marino/10 text-azul-marino flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.paso}
                </div>
                <h3 className="text-base font-semibold text-gris-900 mb-2">
                  {item.titulo}
                </h3>
                <p className="text-sm text-gris-600">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-xl md:text-2xl font-bold text-gris-900 mb-6 text-center">
          Preguntas sobre estos servicios
        </h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            {
              p: "¿Quién revisa mi documento o me asesora?",
              r: "Un abogado titulado con cédula profesional vigente expedida por la Dirección General de Profesiones de la SEP.",
            },
            {
              p: "¿Cuánto cuesta la revisión de documento?",
              r: "El costo es de $30 MXN por cada página del documento generado. Por ejemplo, si tu documento tiene 5 páginas, el costo sería de $150 MXN.",
            },
            {
              p: "¿Cuánto cuesta la asesoría virtual?",
              r: "$200 MXN por una sesión de 45 minutos por videollamada con un abogado especialista. Si necesitas más tiempo, puedes agendar sesiones adicionales.",
            },
            {
              p: "¿Cuánto tarda la revisión del documento?",
              r: "El abogado revisará tu documento en un máximo de 48 horas hábiles a partir del pago.",
            },
            {
              p: "¿Qué pasa si el abogado encuentra errores en mi documento?",
              r: "El abogado corregirá los errores que encuentre y te entregará el documento corregido listo para presentar, sin costo adicional.",
            },
            {
              p: "¿Es obligatorio contratar estos servicios?",
              r: "No. Ambos servicios son completamente opcionales. Puedes presentar tu documento sin revisión ni asesoría si así lo prefieres. Sin embargo, para trámites complejos como amparos, recomendamos al menos la revisión profesional.",
            },
            {
              p: "¿Puedo agendar la asesoría en fin de semana?",
              r: "Las asesorías están disponibles de lunes a viernes en horario de 9:00 a 19:00 horas (hora del centro de México).",
            },
          ].map((faq, i) => (
            <div key={i} className="border border-gris-200 rounded-xl p-4">
              <h3 className="font-medium text-gris-900 mb-1">{faq.p}</h3>
              <p className="text-sm text-gris-600">{faq.r}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
