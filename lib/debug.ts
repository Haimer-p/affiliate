import type { AppConfig } from "./config";

export function maskUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const path =
      parsed.pathname.length > 12
        ? `${parsed.pathname.slice(0, 8)}…`
        : parsed.pathname;
    return `${parsed.hostname}${path}`;
  } catch {
    return "invalid-url";
  }
}

export function debugLog(
  enabled: boolean,
  message: string,
  payload?: Record<string, unknown>,
): void {
  if (!enabled) return;
  if (payload) {
    console.debug(`[affiliate-landing] ${message}`, payload);
  } else {
    console.debug(`[affiliate-landing] ${message}`);
  }
}

export function logPopupShown(config: AppConfig): void {
  debugLog(config.debug, "Popup shown", {
    delayMs: config.popupDelayMs,
    affiliate: maskUrl(config.affiliateUrl),
  });
}

export function logTimerStart(config: AppConfig): void {
  debugLog(config.debug, "Popup timer started", {
    delayMs: config.popupDelayMs,
  });
}
