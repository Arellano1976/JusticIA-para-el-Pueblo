import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, getArticleBySlug } from "@/lib/blog-articles";
import { renderMarkdown } from "@/lib/markdown-renderer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

const BASE_URL = "https://www.justiciaparaelpueblo.com";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const url = `${BASE_URL}/blog/${article.slug}`;
  return {
    title: `${article.title} | JusticIA para el Pueblo`,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url,
      type: "article",
      locale: "es_MX",
      siteName: "JusticIA para el Pueblo",
      publishedTime: article.publishedAt,
      authors: ["Mtro. Arturo Arellano Guzmán"],
      images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const htmlContent = renderMarkdown(article.content);

  const publishedDate = new Date(article.publishedAt).toLocaleDateString(
    "es-MX",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "es-MX",
    mainEntityOfPage: `${BASE_URL}/blog/${article.slug}`,
    image: `${BASE_URL}/og-image.png`,
    author: {
      "@type": "Person",
      name: "Arturo Arellano Guzmán",
      honorificPrefix: "Mtro.",
      url: `${BASE_URL}/arellano-law`,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Cédula Profesional SEP México",
        value: "5399015",
      },
    },
    publisher: {
      "@type": "Organization",
      name: "JusticIA para el Pueblo",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/og-image.png`,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${BASE_URL}/blog/${article.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-gris-50 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gris-500 mb-8">
          <Link href="/" className="hover:text-azul-marino transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-azul-marino transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-gris-700 truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Article container */}
        <article className="bg-white rounded-2xl shadow-sm border border-gris-200 p-6 md:p-10">
          {/* Meta tag */}
          <div className="mb-4">
            <span className="inline-block bg-gris-100 text-azul-marino text-xs font-semibold px-3 py-1 rounded-full">
              {article.keyword}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-azul-marino leading-tight mb-4">
            {article.title}
          </h1>

          {/* Published date */}
          <p className="text-gris-500 text-sm mb-8">
            Publicado el {publishedDate}
          </p>

          {/* Article content */}
          <div
            className="article-content"
            style={
              {
                "--article-h2": "text-xl font-bold",
              } as React.CSSProperties
            }
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </article>

        {/* CTA Box */}
        <div className="mt-10 bg-azul-marino rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">
            ¿Listo para generar tu documento legal?
          </h2>
          <p className="text-gris-200 mb-6">
            Sin abogado, sin citas, sin complicaciones. Desde $498 MXN.
          </p>
          <Link
            href="/"
            className="inline-block bg-rojo-patrio text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Genera tu documento ahora
          </Link>
        </div>

        {/* Back to blog */}
        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="text-azul-marino font-semibold hover:underline"
          >
            ← Volver al Blog Legal
          </Link>
        </div>
      </div>

      <style>{`
        .article-content h1 {
          display: none;
        }
        .article-content h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--azul-marino);
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .article-content h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--gris-900);
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .article-content p {
          color: var(--gris-700);
          line-height: 1.75;
          margin-bottom: 1rem;
        }
        .article-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          color: var(--gris-700);
          margin-bottom: 1rem;
        }
        .article-content ul li {
          margin-bottom: 0.25rem;
          line-height: 1.6;
        }
        .article-content ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
          color: var(--gris-700);
          margin-bottom: 1rem;
        }
        .article-content ol li {
          margin-bottom: 0.25rem;
          line-height: 1.6;
        }
        .article-content hr {
          border: none;
          border-top: 1px solid var(--gris-200);
          margin: 1.5rem 0;
        }
        .article-content strong {
          font-weight: 600;
          color: var(--gris-900);
        }
        .article-content em {
          font-style: italic;
        }
        .article-content code {
          background: var(--gris-100);
          padding: 0.125rem 0.375rem;
          border-radius: 0.25rem;
          font-size: 0.875em;
        }
        .article-content a {
          color: var(--azul-marino);
          text-decoration: underline;
        }
        .article-content a:hover {
          opacity: 0.8;
        }
      `}</style>
    </main>
  );
}
