export type AnalyticsPayload =
  | { event: "click_whatsapp" }
  | { event: "click_whatsapp_service"; service: string }
  | { event: "click_booking"; service?: string }
  | { event: "click_instagram" };

const GA_ID_PATTERN = /^G-[A-Z0-9]{4,24}$/;
const ADS_ID_PATTERN = /^AW-[0-9]{6,20}$/;
const ADS_LABEL_PATTERN = /^[A-Za-z0-9_-]{1,80}$/;

const CONVERSION_EVENTS = new Set<AnalyticsPayload["event"]>([
  "click_booking",
  "click_whatsapp",
  "click_whatsapp_service",
]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __LB_TRACKING_ID__?: string;
    __LB_ADS_SEND_TO__?: string;
  }
}

/** Aceita só ID de GA4. Valor vazio ou inválido desliga a tag sem quebrar o site. */
export function readMeasurementId(value: string | undefined): string | null {
  const id = value?.trim() ?? "";
  return GA_ID_PATTERN.test(id) ? id : null;
}

/** Os dois valores precisam existir e ser válidos. Não há ID padrão. */
export function readAdsSendTo(id: string | undefined, label: string | undefined): string | null {
  const conversionId = id?.trim() ?? "";
  const conversionLabel = label?.trim() ?? "";
  if (!ADS_ID_PATTERN.test(conversionId) || !ADS_LABEL_PATTERN.test(conversionLabel)) {
    return null;
  }
  return `${conversionId}/${conversionLabel}`;
}

export function trackEvent(payload: AnalyticsPayload): void {
  if (typeof window === "undefined") return;
  if (!window.__LB_TRACKING_ID__) return;

  window.dataLayer = window.dataLayer ?? [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  const { event, ...params } = payload;
  window.gtag("event", event, params);

  if (window.__LB_ADS_SEND_TO__ && CONVERSION_EVENTS.has(event)) {
    window.gtag("event", "conversion", {
      send_to: window.__LB_ADS_SEND_TO__,
      ...params,
    });
  }
}
