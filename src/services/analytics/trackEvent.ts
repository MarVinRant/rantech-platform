export type AnalyticsEventName =
  | "page_view"
  | "cta_click"
  | "diagnostic_start"
  | "diagnostic_step_complete"
  | "diagnostic_complete"
  | "lead_saved"
  | "whatsapp_click"
  | "portfolio_case_click";

type AnalyticsEventPayload = Record<string, string | number | boolean | null>;

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsEventPayload = {}
) {
  window.dispatchEvent(
    new CustomEvent("rantech:analytics", { detail: { eventName, payload } })
  );
  if (import.meta.env.DEV) console.info("[analytics]", eventName, payload);
}
