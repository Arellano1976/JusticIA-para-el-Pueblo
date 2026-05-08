"use client";

/**
 * MetaPixel — componente cliente para Next.js App Router
 *
 * Por qué este enfoque y no un <Script> inline en layout.tsx:
 * - El snippet inline llama fbq('track','PageView') antes de que fbevents.js
 *   cargue (t.async=true). Si hay cualquier problema de red, la cola nunca
 *   se procesa y el Pixel Helper no registra eventos.
 * - onLoad() garantiza que fbq('init') y fbq('track') se llamen DESPUÉS de
 *   que la librería esté completamente disponible — sin queue, sin timing race.
 * - usePathname dispara PageView en cada navegación SPA (Next.js no recarga
 *   la página, así que sin esto solo trackeas la primera visita).
 */

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const PIXEL_ID = "1363011772329384";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fbq: (...args: any[]) => void;
  }
}

export function MetaPixel() {
  const pathname = usePathname();
  const pixelListo = useRef(false);

  // PageView en navegaciones SPA — se salta el mount inicial porque
  // onLoad ya lo dispara en la primera carga.
  useEffect(() => {
    if (!pixelListo.current) return;
    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [pathname]);

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      src="https://connect.facebook.net/en_US/fbevents.js"
      onLoad={() => {
        window.fbq("init", PIXEL_ID);
        window.fbq("track", "PageView"); // Primera carga
        pixelListo.current = true;
      }}
    />
  );
}
