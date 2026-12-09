import type { Request, Response, NextFunction } from "express";

/**
 * Abuse protection shared by the free tools:
 *  - a site-wide daily cap on fresh (non-cached) runs, which is what protects
 *    API spend against many different visitors (per-IP limits cannot);
 *  - a honeypot field that real visitors never fill in but simple bots do.
 */

export const DAILY_CAP_MESSAGE = "We are at capacity right now. Please try again tomorrow.";

const DEFAULT_DAILY_CAP = 100;

function dailyCap(): number {
  const fromEnv = Number(process.env.FREE_TOOLS_DAILY_CAP);
  return Number.isFinite(fromEnv) && fromEnv > 0 ? Math.floor(fromEnv) : DEFAULT_DAILY_CAP;
}

export class DailyCapError extends Error {
  constructor() {
    super(DAILY_CAP_MESSAGE);
    this.name = "DailyCapError";
  }
}

// In memory: the counter resets on a server restart or a Render cold start,
// which can only make the cap more lenient, never block visitors by mistake.
let counterDay = "";
let counter = 0;
let capAlertedDay = "";

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function notifyCapReached(tool: string, cap: number) {
  console.warn(`free tools daily cap of ${cap} reached (last tool: ${tool})`);
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return;
  const params = new URLSearchParams({
    type: "cap_reached",
    tool,
    input: `Daily cap of ${cap} reached`,
    ts: new Date().toISOString(),
  });
  fetch(`${webhookUrl}?${params}`).catch(() => {}); // fire-and-forget
}

/**
 * Call once per fresh run, right before the paid work starts (inside the
 * cache compute callback, so cached results never use up the cap).
 * Throws DailyCapError when the day's cap is used up.
 */
export function reserveDailySlot(tool: string): void {
  const day = todayUtc();
  if (day !== counterDay) {
    counterDay = day;
    counter = 0;
  }
  const cap = dailyCap();
  if (counter >= cap) {
    if (capAlertedDay !== day) {
      capAlertedDay = day;
      notifyCapReached(tool, cap);
    }
    throw new DailyCapError();
  }
  counter += 1;
}

// Name chosen to look attractive to form-filling bots; hidden from people.
export const HONEYPOT_FIELD = "company_website";

export function honeypotGuard(req: Request, res: Response, next: NextFunction) {
  const value = req.body?.[HONEYPOT_FIELD];
  if (typeof value === "string" && value.trim() !== "") {
    return res.status(400).json({ message: "Invalid request." });
  }
  next();
}
