import { useState } from "react";
import { withMinDelay, normalizeUrl, isValidSiteUrl, shouldRetryToolError, honeypotValue, INVALID_SITE_URL_MESSAGE } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const TOOL = "brand_visibility";

export interface Competitor {
  name: string;
  count: number;
}

export interface Snippet {
  query: string;
  excerpt: string;
}

export interface QueryResult {
  query: string;
  mentioned: boolean;
  competitors: string[];
}

export interface BrandVisibilityResult {
  brand: string;
  category: string;
  confidence: "full" | "limited";
  successful: number;
  attempted: number;
  mentionCount: number;
  presencePercent: number;
  presenceLevel: "high" | "medium" | "low" | "not_visible";
  sampleStatus: "full" | "limited";
  topCompetitors: Competitor[];
  snippets: Snippet[];
  queryResults: QueryResult[];
  awareness: "recognized" | "unclear" | "mismatched" | "not_assessed";
  observations: string[];
  thingsToExplore: string[];
  summary: string[];
  generatedAt: string;
}

/**
 * Shared logic for the AI Brand Visibility Snapshot (free tool page and home
 * hero). `source` is only used to tell the entry points apart in analytics.
 */
export function useBrandVisibility(source: string) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [result, setResult] = useState<BrandVisibilityResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runFetch() {
    const res = await fetch("/api/tools/brand-visibility", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: normalizeUrl(url), company_website: honeypotValue() }),
    });
    const text = await res.text();
    let data: any;
    try { data = JSON.parse(text); } catch { throw new Error("Analysis failed. Please try again."); }
    if (!res.ok) {
      const err: Error & { status?: number } = new Error(data.message || "Analysis failed. Please try again.");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    if (!isValidSiteUrl(url)) {
      setResult(null);
      setError(INVALID_SITE_URL_MESSAGE);
      return;
    }
    trackEvent("tool_run", { tool: TOOL, source });
    setLoading(true);
    setRetrying(false);
    setResult(null);
    setError(null);
    try {
      const data = await withMinDelay(runFetch(), 5000);
      setResult(data);
      trackEvent("tool_result", { tool: TOOL, source, status: "success", retried: 0 });
    } catch (firstErr: any) {
      // Input rejected by the server (bad or unreachable URL): retrying cannot help.
      if (!shouldRetryToolError(firstErr)) {
        trackEvent("tool_result", { tool: TOOL, source, status: "error", retried: 0 });
        setError(firstErr.message);
        return;
      }
      setRetrying(true);
      await new Promise(r => setTimeout(r, 5000));
      try {
        const data = await runFetch();
        setResult(data);
        trackEvent("tool_result", { tool: TOOL, source, status: "success", retried: 1 });
      } catch (err: any) {
        trackEvent("tool_result", { tool: TOOL, source, status: "error", retried: 1 });
        setError(err.message ?? "Server is taking too long to respond. Please try again in a moment.");
      } finally {
        setRetrying(false);
      }
    } finally {
      setLoading(false);
    }
  }

  return { url, setUrl, loading, retrying, result, error, submit };
}
