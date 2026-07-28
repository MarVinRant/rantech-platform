type AnalyticsEventPayload = Record<string, string | number | boolean | null>;

export function trackEvent(eventName: string, payload: AnalyticsEventPayload = {}) {
  if (import.meta.env.DEV) {
    console.info("[analytics]", eventName, payload);
  }
}
