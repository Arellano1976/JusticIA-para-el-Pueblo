import type { NextConfig } from "next";

const APP_ORIGIN = "https://www.justiciaparaelpueblo.com";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {},
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/tiktok",
        destination: "/arellano-law?utm_source=tiktok&utm_medium=bio",
        permanent: false,
      },
      {
        source: "/abogado",
        destination: "/arellano-law",
        permanent: false,
      },
      {
        source: "/firma",
        destination: "/arellano-law",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      // ── Security Headers — todas las rutas ────────────────────────────────
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Analítica permitida: GTM, Clarity, TikTok Pixel, Meta Pixel
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.youtube.com https://js.stripe.com https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://analytics.tiktok.com https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https://img.youtube.com https://i.ytimg.com https://www.googletagmanager.com https://www.google-analytics.com https://www.facebook.com https://analytics.tiktok.com",
              "font-src 'self'",
              "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://js.stripe.com https://hooks.stripe.com https://www.googletagmanager.com",
              `connect-src 'self' ${APP_ORIGIN} https://xcwkzxflubnfhobskldj.supabase.co https://api.anthropic.com https://api.stripe.com https://api.resend.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.clarity.ms https://analytics.tiktok.com https://*.facebook.com`,
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },

      // ── CORS — solo rutas de API ──────────────────────────────────────────
      {
        source: "/api/(.*)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: APP_ORIGIN },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, PATCH, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization, X-Requested-With" },
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Max-Age", value: "86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
