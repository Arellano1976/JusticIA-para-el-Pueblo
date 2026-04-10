import { BrandName } from "@/components/BrandName";
import Link from "next/link";

export default function AbogadosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-4xl font-bold text-gris-900 mb-4">
          Plan Abogados
        </h1>
        <p className="text-lg text-gris-600 max-w-xl mx-auto">
          Genera documentos legales ilimitados para tus clientes con la calidad
          y formato que exigen los tribunales mexicanos.
        </p>
      </div>

      <div className="bg-white border-2 border-azul-marino rounded-2xl p-8 md:p-10 max-w-lg mx-auto mb-12">
        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-azul-marino mb-1">
            $499 <span className="text-lg font-normal text-gris-500">MXN/mes</span>
          </div>
          <p className="text-sm text-gris-500">Cancela cuando quieras</p>
        </div>

        <ul className="space-y-4 mb-8">
          {[
            "Documentos ilimitados sin marca de agua",
            "Tu logo del despacho en cada documento",
            "Historial completo de documentos generados",
            "Descarga en Word y PDF",
            "Todos los tipos de escrito disponibles",
            "Soporte prioritario",
          ].map((beneficio, i) => (
            <li key={i} className="flex items-start gap-3 text-gris-700">
              <span className="text-dorado font-bold mt-0.5">&#10003;</span>
              {beneficio}
            </li>
          ))}
        </ul>

        <Link
          href="/auth/registro"
          className="flex items-center justify-center w-full px-8 py-4 rounded-xl bg-azul-marino text-white font-semibold text-lg hover:bg-azul-marino/90 transition-colors min-h-[56px]"
        >
          Comenzar ahora
        </Link>
      </div>

      <div className="text-center">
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
