import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useBrandVisibility } from "@/hooks/useBrandVisibility";
import HoneypotField from "@/components/HoneypotField";
import BrandVisibilityResults, { BrandVisibilityError } from "@/components/BrandVisibilityResults";

export default function BrandVisibilityPage() {
  useSEO({
    title: "AI Brand Visibility Snapshot: Free GEO Tool | GeoRankers",
    description: "See how ChatGPT and Google AI Search describe your brand. Free instant AI presence snapshot with no sign-up required.",
    canonical: "https://georankers.ai/free-geo-tools/brand-visibility",
    schemaId: "schema-brand-visibility",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "name": "AI Brand Visibility Snapshot",
          "url": "https://georankers.ai/free-geo-tools/brand-visibility",
          "description": "Free tool that analyzes how often your brand appears in AI-generated answers across ChatGPT, Google AI Search, and Perplexity. Enter your website URL to get an instant AI presence snapshot.",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "provider": { "@type": "Organization", "name": "GeoRankers", "url": "https://georankers.ai" },
          "featureList": ["AI brand presence scoring", "Competitor benchmark", "Visibility improvement recommendations"],
          "audience": { "@type": "Audience", "audienceType": "B2B SaaS marketers, Content teams, SEO professionals" }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "GeoRankers", "item": "https://georankers.ai" },
            { "@type": "ListItem", "position": 2, "name": "AI Brand Visibility Snapshot", "item": "https://georankers.ai/free-geo-tools/brand-visibility" }
          ]
        }
      ]
    },
  });

  const { url, setUrl, loading, retrying, result, error, submit } = useBrandVisibility("tool_page");

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 to-white pt-28 pb-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-bold text-blue-700 uppercase tracking-widest mb-4 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Free Tool
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4 text-slate-900">
              AI Brand Visibility Snapshot
            </h1>
            <p className="text-slate-600 text-lg">
              See how AI answers currently describe your brand, and why competitors get mentioned instead.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            <form onSubmit={submit} className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 sm:p-8 space-y-4">
              <HoneypotField />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Website URL</label>
                <Input
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={253}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="yourwebsite.com"
                  required
                  className="border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500"
                />
                <p className="text-slate-400 text-xs mt-1.5">We'll auto-detect your brand name and category from the page.</p>
              </div>
              <Button type="submit" disabled={loading} className="w-full gradient-cta text-white font-semibold h-11">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {retrying ? "Warming up, please wait…" : "Analyzing AI responses…"}
                  </span>
                ) : "Run AI Brand Snapshot"}
              </Button>
            </form>

            {error && <BrandVisibilityError message={error} />}
          </div>
        </section>

        {/* Results */}
        {result && (
          <section className="pb-20 px-4 sm:px-6 lg:px-8">
            <BrandVisibilityResults result={result} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
