type EventName =
  | 'PageView'
  | 'ViewContent'
  | 'Lead'
  | 'Contact'
  | 'InitiateCheckout'
  | string;

/**
 * Envía eventos a TikTok Pixel (ttq) y Google Tag Manager (dataLayer).
 * Los pixels ya están cargados en el root layout — no los reinstalamos.
 */
export function track(event: EventName, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  // TikTok Pixel
  (window as unknown as Record<string, unknown> & { ttq?: { track: (e: string, p?: unknown) => void } }).ttq?.track(event, params);
  // GTM dataLayer
  (window as unknown as Record<string, unknown> & { dataLayer?: unknown[] }).dataLayer?.push({
    event: `landing_${event.toLowerCase()}`,
    ...params,
  });
}
