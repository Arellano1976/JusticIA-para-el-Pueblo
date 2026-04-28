import type { Metadata } from "next";
import Link from "next/link";
import { blogArticles } from "@/lib/blog-articles";

export const metadata: Metadata = {
  title: "Blog Legal Gratuito | JusticIA para el Pueblo",
  description:
    "Guías legales gratuitas para mexicanos. Aprende tus derechos y cómo ejercerlos sin necesidad de abogado.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gris-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-azul-marino mb-4">
            Blog Legal Gratuito
          </h1>
          <p className="text-lg text-gris-700 max-w-2xl mx-auto">
            Aprende tus derechos y cómo ejercerlos sin necesidad de abogado
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {blogArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="bg-white border border-gris-200 rounded-xl p-6 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="mb-3">
                <span className="inline-block bg-gris-100 text-azul-marino text-xs font-semibold px-3 py-1 rounded-full">
                  {article.keyword}
                </span>
              </div>
              <h2 className="text-lg font-bold text-gris-900 mb-2 leading-snug">
                {article.title}
              </h2>
              <p className="text-gris-700 text-sm leading-relaxed flex-1">
                {article.metaDescription.length > 120
                  ? article.metaDescription.slice(0, 120) + "…"
                  : article.metaDescription}
              </p>
              <div className="mt-4 text-azul-marino text-sm font-semibold">
                Leer artículo →
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-white border border-gris-200 rounded-2xl shadow-sm p-8">
          <p className="text-gris-700 text-lg mb-4">
            ¿Listo para generar tu documento?
          </p>
          <Link
            href="/"
            className="inline-block bg-rojo-patrio text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Genera tu documento legal ahora
          </Link>
        </div>
      </div>
    </main>
  );
}
