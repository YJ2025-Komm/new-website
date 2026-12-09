import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Waits for `promise` but never resolves faster than `ms` — a cache hit
 * that returns in milliseconds would otherwise flash past a "Analyzing…"
 * loading state almost instantly, which reads as suspicious on its own
 * even without a cache date, since it looks like nothing was actually
 * analyzed. Rejections still reject immediately, not delayed.
 */
export function withMinDelay<T>(promise: Promise<T>, ms: number): Promise<T> {
  const delay = new Promise<void>((resolve) => setTimeout(resolve, ms));
  return promise.then(async (value) => {
    await delay;
    return value;
  });
}

/** Accepts "yourcompany.com" as well as full URLs; adds https:// when missing. */
export function normalizeUrl(raw: string): string {
  const value = raw.trim();
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export const INVALID_SITE_URL_MESSAGE = "Please enter a valid website address, like yourcompany.com.";

/** True when the text looks like a real website address (a host with at least one dot). */
export function isValidSiteUrl(raw: string): boolean {
  try {
    const { hostname } = new URL(normalizeUrl(raw));
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(hostname);
  } catch {
    return false;
  }
}

/**
 * Free tools retry once after a failure. A 400/403/404/422 means the server
 * rejected the input itself (bad, blocked or unreachable URL), so a retry
 * cannot help and only makes the visitor wait.
 */
export function shouldRetryToolError(err: unknown): boolean {
  const status = (err as { status?: number } | null)?.status;
  return !(typeof status === "number" && [400, 403, 404, 422, 429].includes(status));
}

/** Current value of the hidden honeypot field (empty for real visitors). */
export function honeypotValue(): string {
  const el = document.querySelector<HTMLInputElement>('input[name="company_website"]');
  return el?.value ?? "";
}
