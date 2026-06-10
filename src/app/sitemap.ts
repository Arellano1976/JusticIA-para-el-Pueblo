import type { MetadataRoute } from "next";
import { blogArticles } from "@/lib/blog-articles";
import { ESCRITOS } from "@/config/escritos";
import { ESTADOS_MEXICO } from "@/config/estados-mexico";

const baseUrl = "https://www.justiciaparaelpueblo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();

  // ── Páginas principales ────────────────────────────────────────────
  const principales: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: ahora, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/arellano-law`, lastModified: ahora, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: ahora, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/aprende`, lastModified: ahora, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/blog`, lastModified: ahora, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/abogados`, lastModified: ahora, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contacto`, lastModified: ahora, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/privacidad`, lastModified: ahora, changeFrequency: "yearly", priority: 0.2 },
  ];

  // ── Páginas de servicio /escribir/[tipo] — todas las disponibles ──
  const escritos: MetadataRoute.Sitemap = ESCRITOS.filter((e) => e.disponible).map((e) => ({
    url: `${baseUrl}/escribir/${e.id.replace(/_/g, "-")}`,
    lastModified: ahora,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // ── Páginas educativas /aprende/[tipo] ─────────────────────────────
  const aprende: MetadataRoute.Sitemap = ESCRITOS.filter((e) => e.disponible).map((e) => ({
    url: `${baseUrl}/aprende/${e.id.replace(/_/g, "-")}`,
    lastModified: ahora,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // ── Artículos del blog ─────────────────────────────────────────────
  const blog: MetadataRoute.Sitemap = blogArticles.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // ── Landing pages ──────────────────────────────────────────────────
  const landings: MetadataRoute.Sitemap = [
    "denuncia-sin-abogado",
    "demanda-alimentos",
    "divorcio-voluntario",
    "amparo-indirecto",
    "querella-penal",
  ].map((slug) => ({
    url: `${baseUrl}/lp/${slug}`,
    lastModified: ahora,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // ── Guías de pensión alimenticia por estado ───────────────────────
  const guias: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/guias/pension-alimenticia`,
      lastModified: ahora,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...ESTADOS_MEXICO.map((e) => ({
      url: `${baseUrl}/guias/pension-alimenticia/${e.id.replace(/_/g, "-")}`,
      lastModified: ahora,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...principales, ...escritos, ...aprende, ...blog, ...landings, ...guias];
}
