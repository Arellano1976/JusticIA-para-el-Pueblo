import Link from "next/link";

export default function AbogadosPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-4xl font-bold text-gris-900 mb-4">
          Planes para Abogados
        </h1>
        <p className="text-lg text-gris-600 max-w-2xl mx-auto">
          Genera documentos legales profesionales para tus clientes con la
          calidad y formato que exigen los tribunales mexicanos. Elige el plan
          que mejor se adapte a tu práctica.
        </p>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
        {/* Plan Platino */}
        <div className="bg-white border-2 border-gris-300 rounded-2xl p-8 relative">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-gris-100 text-gris-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Plan Platino
            </div>
            <div className="text-4xl font-bold text-azul-marino mb-1">
              $350 <span className="text-lg font-normal text-gris-500">MXN/mes</span>
            </div>
            <p className="text-sm text-gris-500">Hasta 20 documentos al mes</p>
          </div>

          <ul className="space-y-3 mb-8">
            {[
              "Hasta 20 documentos al mes sin marca de agua",
              "Tu logo del despacho en cada documento",
              "Historial completo de documentos generados",
              "Descarga en Word y PDF",
              "Todos los tipos de escrito disponibles",
              "Soporte por correo electrónico",
            ].map((beneficio, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gris-700">
                <span className="text-gris-400 font-bold mt-0.5">&#10003;</span>
                {beneficio}
              </li>
            ))}
          </ul>

          <Link
            href="/auth/registro"
            className="flex items-center justify-center w-full px-8 py-4 rounded-xl border-2 border-azul-marino text-azul-marino font-semibold text-lg hover:bg-azul-marino/5 transition-colors min-h-[56px]"
          >
            Elegir Platino
          </Link>
        </div>

        {/* Plan Diamante */}
        <div className="bg-white border-2 border-dorado rounded-2xl p-8 relative shadow-lg">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="bg-dorado text-white text-xs font-bold px-4 py-1 rounded-full">
              Más popular
            </span>
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-dorado/10 text-dorado px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Plan Diamante
            </div>
            <div className="text-4xl font-bold text-azul-marino mb-1">
              $499 <span className="text-lg font-normal text-gris-500">MXN/mes</span>
            </div>
            <p className="text-sm text-gris-500">Documentos ilimitados</p>
          </div>

          <ul className="space-y-3 mb-8">
            {[
              "Documentos ilimitados sin marca de agua",
              "Tu logo del despacho en cada documento",
              "Historial completo de documentos generados",
              "Descarga en Word y PDF",
              "Todos los tipos de escrito disponibles",
              "Soporte prioritario",
            ].map((beneficio, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gris-700">
                <span className="text-dorado font-bold mt-0.5">&#10003;</span>
                {beneficio}
              </li>
            ))}
          </ul>

          <Link
            href="/auth/registro"
            className="flex items-center justify-center w-full px-8 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
          >
            Elegir Diamante
          </Link>
        </div>
      </div>

      {/* Comparison */}
      <div className="max-w-3xl mx-auto mb-12">
        <h2 className="text-xl font-bold text-gris-900 mb-6 text-center">
          Compara los planes
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gris-200">
                <th className="text-left py-3 pr-4 font-medium text-gris-500">Característica</th>
                <th className="text-center py-3 px-4 font-semibold text-gris-700">Platino</th>
                <th className="text-center py-3 pl-4 font-semibold text-dorado">Diamante</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Precio mensual", platino: "$350 MXN", diamante: "$499 MXN" },
                { feature: "Documentos por mes", platino: "20", diamante: "Ilimitados" },
                { feature: "Sin marca de agua", platino: "&#10003;", diamante: "&#10003;" },
                { feature: "Logo del despacho", platino: "&#10003;", diamante: "&#10003;" },
                { feature: "Historial de documentos", platino: "&#10003;", diamante: "&#10003;" },
                { feature: "Word + PDF", platino: "&#10003;", diamante: "&#10003;" },
                { feature: "Todos los tipos de escrito", platino: "&#10003;", diamante: "&#10003;" },
                { feature: "Soporte prioritario", platino: "—", diamante: "&#10003;" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gris-100">
                  <td className="py-3 pr-4 text-gris-700">{row.feature}</td>
                  <td className="text-center py-3 px-4 text-gris-600" dangerouslySetInnerHTML={{ __html: row.platino }} />
                  <td className="text-center py-3 pl-4 text-gris-600" dangerouslySetInnerHTML={{ __html: row.diamante }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm text-gris-500 mb-2">
          Ambos planes se pueden cancelar en cualquier momento.
        </p>
        <h2 className="text-lg font-semibold text-gris-900 mb-4">
          ¿Tienes preguntas?
        </h2>
        <p className="text-sm text-gris-600">
          Escríbenos a{" "}
          <span className="font-medium text-azul-marino">
            soporte@justiciaparaelpueblo.mx
          </span>
        </p>
      </div>
    </div>
  );
}
