// CTA blocks shared by the pillar guides (/geo-guide and /ai-content-guide).
import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, Rocket, type LucideIcon } from "lucide-react";

function CtaLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return href.startsWith("http")
    ? <a href={href} className={className}>{children}</a>
    : <Link href={href} className={className}>{children}</Link>;
}

export default function GuideCta({ icon: Icon, eyebrow, title, highlight, body, href, label, note }: { icon: LucideIcon; eyebrow: string; title: string; highlight: string; body: string; href: string; label: string; note: string }) {
  return (
    <aside className="not-prose my-12 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-violet-500" aria-hidden="true" />
      <div className="flex flex-col items-center gap-6 p-6 text-center sm:p-8 md:flex-row md:text-left">
        <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600" aria-hidden="true">
          <Icon className="h-7 w-7" />
        </span>
        <div className="flex-1">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-700">{eyebrow}</div>
          <h3 className="m-0 mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
            {title}{' '}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">{highlight}</span>
          </h3>
          <p className="m-0 text-base text-gray-600">{body}</p>
        </div>
        <div className="flex flex-shrink-0 flex-col items-center gap-2">
          <CtaLink href={href} className="inline-flex items-center whitespace-nowrap rounded-xl px-6 py-3 font-semibold text-white no-underline shadow-md transition-opacity hover:opacity-90 gradient-cta">
            {label}
            <ArrowRight className="ml-2 h-4 w-4" />
          </CtaLink>
          <span className="text-xs text-gray-500">{note}</span>
        </div>
      </div>
    </aside>
  );
}

export function GuideFinalCta() {
  return (
    <div className="not-prose mt-12 gradient-cta rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      <div className="relative z-10">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/80">Ready to start</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Ready to Improve Your AI Visibility?
        </h2>
        <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
          Start tracking how ChatGPT, Google AI Search and Perplexity describe your brand. No credit card required.
        </p>
        <a href="https://dashboard.georankers.co/register" className="inline-flex items-center bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-2xl font-semibold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg no-underline">
          <Rocket className="w-5 h-5 mr-3" />
          Try for Free
        </a>
      </div>
    </div>
  );
}
