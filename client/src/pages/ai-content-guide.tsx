import { useEffect, useState, type ReactNode } from 'react';
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { ArrowRight, BarChart3, FileSearch, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuideCta, { GuideFinalCta } from "@/components/GuideCta";
import FAQSection, { type FAQ } from "@/components/FAQSection";
import {
  CitationPositionChart,
  FanOutChart,
  FrameworkChart,
  PlatformChart,
  SpecificityChart,
  SurfaceChart,
} from "@/components/AiContentGuideCharts";

const faqs: FAQ[] = [
  {
    question: 'What is AI-citable content?',
    answer: 'AI-citable content is content an AI assistant can find, understand and quote with a link back. It answers a specific question directly, names its sources, stays accurate and can be read without the rest of the page for context. No format guarantees a citation.',
  },
  {
    question: 'How does clarity of writing affect AI citation rates?',
    answer: 'There is no reliable figure for the effect of clarity on its own. A clear sentence that states one claim, with its subject and source, is easier for a system to match to a question and to quote accurately. In the 2024 GEO study, adding statistics, quotations and source citations improved visibility by 30 to 40% on its main metric, which points to the value of precise, checkable writing.',
  },
  {
    question: 'Can I improve AI citation rates without publishing new content?',
    answer: 'You can often improve existing pages: add missing evidence, rewrite vague answers, cover follow-up buyer questions and correct outdated product details. Then re-run the same prompts and compare the results with your earlier baseline. Improvement is not guaranteed.',
  },
  {
    question: 'What is the difference between writing for SEO and writing for AI search?',
    answer: 'SEO writing aims to earn a place in a list of results. Writing for AI search also aims to be quoted or cited inside a generated answer. The foundations are the same: pages must be crawlable, indexable and useful. AI answers put more weight on clear, self-contained statements that can be checked.',
  },
  {
    question: 'Does content length matter for AI citation?',
    answer: 'Answering the question completely matters more than word count. Cover the main question and the follow-up questions a buyer would ask, support each claim and cut the padding.',
  },
  {
    question: 'How often should content be updated for AI visibility?',
    answer: 'There is no universal schedule. An Ahrefs analysis of about 17 million cited URLs found that AI assistants cited pages that were 25.7% fresher on average than organic search results, but Google AI Overviews did not follow that pattern and the average cited page was still years old. Update a page when its facts, prices, features or buyer questions change.',
  },
  {
    question: 'Does schema markup help with AI citation?',
    answer: 'Treat it as an aid to machine understanding, not a citation lever. A 2026 Ahrefs study of 1,885 pages that added JSON-LD found no major change in citations on AI Overviews, AI Mode or ChatGPT. Google says no special schema is needed to appear in its AI features. Accurate schema is still good practice for search.',
  },
  {
    question: 'How do I write content that gets cited in ChatGPT?',
    answer: 'Make sure OAI-SearchBot can crawl your pages, put a direct answer near the top, support claims with named sources and keep product facts current. Then test real buyer prompts to see which sources ChatGPT uses.',
  },
  {
    question: 'How do I get content cited by Claude and Microsoft Copilot?',
    answer: 'For Claude, do not block Claude-SearchBot or Claude-User in robots.txt. For Microsoft Copilot, make sure bingbot can crawl your site and your pages are in the Bing index, then use the AI Performance report in Bing Webmaster Tools to see which pages are cited. The writing principles are the same as for other assistants.',
  },
  {
    question: 'What is an extractable assertion?',
    answer: 'An extractable assertion is a self-contained sentence or short passage that makes sense on its own. It states a specific claim, names the subject and, where needed, the source and conditions. "Content quality matters" is not one. "Google says no special schema markup is required to appear in AI Overviews" is.',
  },
  {
    question: 'How do I structure B2B content for AI search?',
    answer: 'Use headings that name the question, answer it in the first sentences, keep each section understandable on its own, use tables and lists for comparisons and steps, and add a short FAQ where buyers have real follow-up questions.',
  },
];

const toc: [string, string][] = [
  ['ai-search-shift', 'Why This Matters Now'],
  ['machine-logic', 'How AI Search Retrieves and Cites'],
  ['extractable-assertions', 'What Makes Content AI-Citable?'],
  ['content-framework', 'Writing Framework and Brief Template'],
  ['citable-sentences', 'Practical Examples'],
  ['structure-retrieval', 'How to Structure Content'],
  ['specificity-citation', 'Specificity and Clarity'],
  ['freshness-problem', 'Improve Existing Content'],
  ['authority-signals', 'Authority and Platforms'],
  ['what-this-means', 'What This Means'],
  ['faq', 'Frequently Asked Questions'],
];

const linkClass = "text-blue-600 hover:text-blue-800 underline";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a>;
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-3xl font-bold text-gray-900 mb-6">{children}</h2>;
}

function H3({ id, children }: { id?: string; children: ReactNode }) {
  return <h3 id={id} className="text-xl font-semibold text-gray-900 mb-3 scroll-mt-24">{children}</h3>;
}

function Callout({ children }: { children: ReactNode }) {
  return <p className="border-l-4 border-blue-500 pl-4 text-lg font-medium text-gray-900 mb-6">{children}</p>;
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
      <table className="table-stack min-w-full text-sm text-left">
        <thead className="bg-gray-50">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-3 py-3 sm:px-4 font-semibold text-gray-900 border-b border-gray-200">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row" data-label={head[0] === "Weak" ? head[0] : undefined} className="px-3 py-3 sm:px-4 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">{first}</th>
              {rest.map((cell, i) => <td key={cell} data-label={head[i + 1]} className="px-3 py-3 sm:px-4 align-top text-gray-700 border-b border-gray-100">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AiContentGuide() {
  const [activeSection, setActiveSection] = useState('');

  useSEO({
    title: "How to Write AI-Citable Content: A Practical Guide",
    description:
      "Learn how to write and structure content for AI citations across ChatGPT, Google AI Search, Claude and Copilot, with examples, a template and a checklist.",
    canonical: "https://georankers.ai/ai-content-guide",
    ogTitle: "How to Write Content That AI Actually Cites",
    ogDescription:
      "A practical guide to AI-citable content writing for B2B brands, with examples, a content brief template and a checklist.",
    ogUrl: "https://georankers.ai/ai-content-guide",
    schemaId: "ai-content-guide-schema",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "How to Write Content That AI Actually Cites",
      "description": "A practical guide to AI-citable content writing for B2B brands: how AI assistants retrieve and cite content, worked examples, a content brief template and a checklist.",
      "image": { "@type": "ImageObject", "url": "https://georankers.ai/og-image.png", "width": 1200, "height": 630 },
      "inLanguage": "en-US",
      "author": { "@type": "Organization", "name": "GeoRankers", "url": "https://georankers.ai" },
      "publisher": {
        "@type": "Organization",
        "name": "GeoRankers",
        "url": "https://georankers.ai",
        "logo": { "@type": "ImageObject", "url": "https://georankers.ai/og-image.png" },
      },
      "datePublished": "2026-04-30",
      "dateModified": "2026-12-28",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://georankers.ai/ai-content-guide" },
      "articleSection": "AI Search Marketing",
      "keywords": [
        "AI-citable content", "AI citation content writing", "write content AI cites",
        "content structure for AI citations", "AI content writing framework", "generative engine optimization",
      ],
    },
  });

  // Standalone BreadcrumbList. Check before create prevents duplication on prerender + hydration.
  useEffect(() => {
    const ID = 'ai-content-guide-breadcrumb-schema';
    let el = document.querySelector(`script#${ID}`) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = ID;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://georankers.ai/" },
        { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://georankers.ai/geo-guide" },
        { "@type": "ListItem", "position": 3, "name": "How to Write Content That AI Actually Cites", "item": "https://georankers.ai/ai-content-guide" },
      ],
    });
    return () => { el?.remove(); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setActiveSection(best.target.id);
      },
      { rootMargin: '-10% 0px -60% 0px', threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative py-20 pt-28 min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/90 to-violet-50/80"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm text-blue-600 font-medium mb-4 uppercase tracking-wide">Practical Guide</div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-[1.15]">
                How to Write Content That AI Actually Cites
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">
                A Practical Guide to AI-Citable Content Writing for B2B Brands
              </h2>
              <p className="text-xs text-gray-400 mb-6 font-medium">Last updated: December 2026 | GeoRankers, AI search visibility platform for B2B SaaS teams</p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                Learn how to research, write, structure and improve content that AI assistants can find,
                understand and cite, with practical examples and a step by step approach for B2B content teams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://dashboard.georankers.co/register"
                  className="inline-flex items-center gradient-cta hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg no-underline"
                >
                  Sign Up Free to Track AI Citations
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </div>
            </div>

            {/* Decorative card stack */}
            <div className="relative hidden lg:block" aria-hidden="true">
              <div className="relative p-8">
                <div className="relative bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl shadow-2xl p-8 transform rotate-6 hover:rotate-3 transition-transform duration-300">
                  <div className="text-white">
                    <div className="text-xs uppercase tracking-wider opacity-90 mb-2">Practical Guide 2026</div>
                    <div className="text-2xl font-bold mb-4 leading-tight">Write Content AI Cites</div>
                    <div className="space-y-2 text-sm opacity-90">
                      <p>• Content brief template</p>
                      <p>• Before and after example</p>
                      <p>• Platform by platform access</p>
                      <p>• 4-stage writing framework</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/20">
                      <div className="text-xs">GeoRankers Research Team</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-0 bg-white rounded-lg shadow-xl p-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300 w-52 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">Covers</div>
                  <div className="space-y-1 text-sm font-semibold text-gray-700">
                    <div className="text-green-600">ChatGPT</div>
                    <div className="text-blue-600">Google AI Search</div>
                    <div className="text-purple-600">Perplexity</div>
                    <div className="text-orange-600">Claude</div>
                    <div className="text-teal-700">Microsoft Copilot</div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-4 bg-white rounded-lg shadow-lg p-3 transform rotate-12 hover:rotate-6 transition-transform duration-300 w-44 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">What Helps</div>
                  <div className="space-y-1 text-xs text-gray-700">
                    <div className="flex items-center"><div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>Direct answers</div>
                    <div className="flex items-center"><div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>Named sources</div>
                    <div className="flex items-center"><div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>Accurate facts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guide content */}
      <main id="main-content" className="flex max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 gap-4 lg:gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-16 h-fit max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h3>
            <nav className="space-y-0">
              {toc.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`group block px-2 py-1.5 rounded transition-all duration-200 transform hover:translate-x-1 ${
                    activeSection === id
                      ? 'text-blue-600 bg-blue-50 translate-x-1'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <span className="text-sm font-medium">{label}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="flex-1 min-w-0 max-w-4xl lg:ml-0">
          <article className="prose prose-lg max-w-none px-2 sm:px-0">

            {/* Introduction */}
            <section id="ai-search-shift" className="mb-12">
              <div className="not-prose bg-blue-50/60 border border-blue-100 rounded-2xl p-6 sm:p-8 mb-8">
                <div className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">Key Takeaway</div>
                <p className="text-lg text-gray-800 leading-relaxed m-0">
                  AI-citable content answers a specific question directly, supports its claims and can be understood
                  without the rest of the page. AI citation content writing is the practice of producing it: choose a
                  real buyer question, answer it early, name your sources, make the page accessible to search crawlers
                  and keep it accurate. None of this guarantees a citation.
                </p>
              </div>

              <p className="mb-6">
                Buyers increasingly ask ChatGPT, Google AI Search, Perplexity, Claude or Microsoft Copilot to explain
                a problem or shortlist a tool. In G2's <Ext href="https://learn.g2.com/g2-2026-ai-search-insight-report">2026 AI Search Insight Report</Ext>,
                based on a March 2026 survey of more than 1,000 B2B software buyers, 51% said they start research with
                an AI chatbot. Clicks are under pressure too: a <Ext href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/">Pew Research Center study</Ext>{' '}
                of 900 US adults found that people clicked a result in 8% of Google visits with an AI summary, against
                15% without one.
              </p>
              <p className="mb-6">
                This guide covers how to research, write and improve content for that environment. For strategy,
                planning and measurement across your whole program, see{' '}
                <Link href="/geo-guide" className={linkClass}>The Complete GEO Playbook</Link>.
              </p>
            </section>

            {/* CTA 1 */}
            <GuideCta
              icon={Search}
              eyebrow="Free tool"
              title="Is your brand showing up in"
              highlight="AI answers?"
              body="Check how ChatGPT, Google AI Search and Perplexity describe your brand."
              href="/free-geo-tools/brand-visibility"
              label="Try AI Brand Snapshot"
              note="Free, no account needed"
            />

            {/* Retrieval */}
            <section id="machine-logic" className="mb-12">
              <H2>How AI Search Engines Retrieve and Cite Content</H2>
              <p className="mb-6">
                An assistant can answer from what its model learned in training, or it can search the web first and
                write from what it finds. Your writing affects the second route most directly, because that is where
                a page can be retrieved and linked.
              </p>
              <p className="mb-6">
                Search may not run a buyer's question as a single query. Google describes{' '}
                <Ext href="https://developers.google.com/search/docs/appearance/ai-features">query fan-out</Ext> as a set
                of concurrent, related queries generated by the model. A page can therefore be found for a sub-question
                that the buyer never typed. Our <Ext href="https://blog.georankers.ai/query-fan-out-saas/">query fan-out guide</Ext>{' '}
                shows how to plan for this.
              </p>

              <FanOutChart />

              <p className="mb-6">
                Retrieval methods differ between products and are only partly documented. Do not assume that every
                engine reads or ranks passages the same way. What vendors do document is how to let them in and how
                they show sources:
              </p>

              <PlatformChart />

              <Table
                head={['Assistant', 'Web results come from', 'Crawler to allow', 'Where to check visibility']}
                rows={[
                  ['ChatGPT', 'ChatGPT search', 'OAI-SearchBot', 'Prompt tests and referral traffic'],
                  ['Google AI Search and Gemini', 'Google Search index', 'Googlebot, plus Google-Extended for Gemini apps', 'Search Console'],
                  ['Perplexity', 'Live web search', 'PerplexityBot', 'Prompt tests and referral traffic'],
                  ['Claude', 'Web search', 'Claude-SearchBot and Claude-User', 'Prompt tests and referral traffic'],
                  ['Microsoft Copilot', 'Bing search results', 'bingbot', 'Bing Webmaster Tools'],
                ]}
              />
              <p className="mb-6 text-sm text-gray-600">
                Documentation: <Ext href="https://developers.openai.com/api/docs/bots">OpenAI crawlers</Ext>,{' '}
                <Ext href="https://developers.google.com/search/docs/appearance/ai-features">Google AI features</Ext>,{' '}
                <Ext href="https://docs.perplexity.ai/guides/bots">Perplexity crawlers</Ext>,{' '}
                <Ext href="https://support.claude.com/en/articles/8896518-what-is-claudebot">Anthropic crawlers</Ext>,{' '}
                <Ext href="https://learn.microsoft.com/en-us/microsoft-365/copilot/manage-public-web-access">Copilot web search</Ext> and{' '}
                <Ext href="https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview">Bing AI Performance</Ext>.
              </p>

              <Callout>A mention and a citation are different results. Your brand can be named without a link, and your page can be linked without your brand being recommended.</Callout>
            </section>

            {/* What makes content citable */}
            <section id="extractable-assertions" className="mb-12">
              <H2>What Makes Content AI-Citable?</H2>
              <p className="mb-6">
                A useful unit to write for is the extractable assertion: a sentence or short passage that states a
                claim clearly enough to be quoted on its own. It does not replace the rest of the page. It makes the
                most important points easy to find and hard to misread. Check each key passage against five tests:
              </p>
              <ul className="mb-8 space-y-2">
                <li><strong>Direct:</strong> It answers a question a buyer would ask.</li>
                <li><strong>Self-contained:</strong> It names the product, category or subject instead of saying "it" or "this".</li>
                <li><strong>Supported:</strong> It links a source, shows the data or describes what you observed.</li>
                <li><strong>Qualified:</strong> It states the limits, conditions and date where they matter.</li>
                <li><strong>Original:</strong> It adds something that other pages on the topic do not.</li>
              </ul>
              <p className="mb-6">
                Placement matters too. A <Ext href="https://library.growth-memo.com/p/citation-rate">Growth Memo analysis</Ext> reported
                that 44.2% of citations came from the first 30% of a page's text.
              </p>

              <CitationPositionChart />

              <p className="mb-6">
                For a deeper checklist, see{' '}
                <Ext href="https://blog.georankers.ai/what-makes-content-ai-citation-ready/">What Makes Content AI Citation Ready</Ext>.
              </p>
            </section>

            {/* Framework */}
            <section id="content-framework" className="mb-12">
              <H2>A Step-by-Step AI Content Writing Framework</H2>
              <p className="mb-6">Use the same four stages for a new article or a rewrite.</p>

              <FrameworkChart />

              <H3>Stage 1: Pick the Question</H3>
              <ul className="mb-6 space-y-2">
                <li>Collect questions from sales calls, support tickets and search data.</li>
                <li>Ask them in the assistants your buyers use, and note which sources are cited.</li>
                <li>Look for answers that are wrong, thin or missing. Our guide to <Ext href="https://blog.georankers.ai/ai-search-content-gaps/">finding AI search content gaps</Ext> explains the method.</li>
                <li>Prefer a narrow question you can answer with real evidence over a broad topic.</li>
              </ul>

              <H3 id="content-brief">AI-Citable Content Brief Template</H3>
              <p className="mb-4">Fill this in before assigning a piece to a writer.</p>
              <Table
                head={['Brief component', 'What to include']}
                rows={[
                  ['Target buyer', 'Persona, industry and problem'],
                  ['Primary buyer question', 'The exact question the content must answer'],
                  ['Related questions', 'Follow-up questions and subtopics'],
                  ['Citation gaps', 'What cited competitor pages cover that yours do not'],
                  ['Original evidence', 'Product data, customer experience, research or expert insight'],
                  ['Content structure', 'Suggested headings and suitable formats'],
                  ['Brand positioning', 'Relevant, factual product differences'],
                  ['Success metrics', 'Target prompts, citations and recommendations to monitor'],
                ]}
              />
              <p className="mb-6">
                If you already track prompts, the <Link href="/features/content-hub" className={linkClass}>GeoRankers Content Hub</Link>{' '}
                is a place to turn the gaps you find into content work.
              </p>

              <H3>Stage 2: Write and Structure</H3>
              <ul className="mb-6 space-y-2">
                <li>Answer the primary question in the opening sentences.</li>
                <li>Give each section one job and a heading that says what it answers.</li>
                <li>Name sources, tools and dates instead of writing "studies show".</li>
                <li>Keep a qualification wherever the evidence is limited. Cut only the hedging that adds nothing.</li>
              </ul>

              <H3>Stage 3: Publish and Share</H3>
              <ul className="mb-6 space-y-2">
                <li>Serve your main text in the HTML. <Ext href="https://vercel.com/blog/the-rise-of-the-ai-crawler">Vercel and MERJ found</Ext> in December 2024 that several major AI crawlers did not run JavaScript.</li>
                <li>Check that robots.txt and your firewall allow the search crawlers listed above.</li>
                <li>Add schema that matches the visible content.</li>
                <li>Share original findings where your buyers already read.</li>
              </ul>

              <H3>Stage 4: Measure and Update</H3>
              <ul className="mb-6 space-y-2">
                <li>Record a baseline before you change anything.</li>
                <li>Re-run the same prompts several times, because answers vary from run to run.</li>
                <li>Track mentions, recommendations and citations separately. See <Ext href="https://blog.georankers.ai/how-to-measure-geo-results/">how to test whether your AI search optimization is working</Ext>.</li>
                <li>Check Search Console and Bing Webmaster Tools for their AI reports.</li>
              </ul>
            </section>

            {/* CTA 2 */}
            <GuideCta
              icon={BarChart3}
              eyebrow="GeoRankers platform"
              title="See which pages are"
              highlight="being cited by AI"
              body="GeoRankers shows which sources are cited for your prompts, so you know which pages to work on."
              href="https://dashboard.georankers.co/register"
              label="Sign up free"
              note="Start tracking your prompts"
            />

            {/* Examples */}
            <section id="citable-sentences" className="mb-12">
              <H2>How to Write AI-Citable Content: Practical Examples</H2>
              <p className="mb-4">After writing a claim, ask whether someone who reads only that sentence would know what it means and what it rests on.</p>
              <Table
                head={['Weak', 'Stronger', 'What changed']}
                rows={[
                  ['Research shows AI summaries reduce clicks.', 'A 2025 Pew study found people clicked a result in 8% of visits with an AI summary and 15% without.', 'Named source, figures and comparison'],
                  ['Schema does not really matter.', 'A 2026 Ahrefs study of 1,885 pages found no major citation change after adding JSON-LD.', 'Scope and evidence stated'],
                  ['It works with your tools.', 'Kommunicate lists Zendesk and Freshdesk integrations on its Professional plan.', 'Subject, integrations and plan named'],
                  ['AI likes fresh content.', 'Ahrefs found AI-cited URLs were 25.7% newer on average than organic results, with Google AI Overviews as an exception.', 'Claim narrowed to what was measured'],
                ]}
              />

              <H3 id="worked-example">Worked Example: Improving a Product Page</H3>
              <p className="mb-4">
                This example describes <Ext href="https://www.kommunicate.io/">Kommunicate</Ext>, a customer service automation platform and a GeoRankers pilot customer. The first version is a generic sentence we wrote for comparison, not Kommunicate's own copy. The second uses facts published on kommunicate.io, checked in December 2026.
              </p>
              <div className="not-prose grid gap-4 mb-6 md:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-red-700 mb-2">Before: generic</div>
                  <p className="text-lg leading-8 text-gray-800 m-0">Our powerful platform helps businesses streamline their customer support operations with advanced automation and seamless integrations.</p>
                </div>
                <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-green-700 mb-2">After: specific</div>
                  <p className="text-lg leading-8 text-gray-800 m-0">Kommunicate is a customer service automation platform with AI agents for support teams. The agents can be trained on your website, knowledge base articles and uploaded documents, and can hand complex conversations to a human. Channels include web, mobile apps, WhatsApp, Telegram and Instagram. Voice AI is priced per minute.</p>
                </div>
              </div>
              <Table
                head={['Question', 'Answer']}
                rows={[
                  ['What was missing?', 'The product name, category, audience, knowledge sources, handoff behavior, channels and how voice is priced.'],
                  ['Why is it more useful?', 'Each sentence states a fact a buyer can check and a system can quote on its own.'],
                  ['Which buyer questions does it now answer?', 'What is it, who is it for, what can it learn from, when does a human take over, does it work on WhatsApp, and is voice included in the price?'],
                  ['How do you measure the effect?', 'Record citations and mentions for those prompts before the change, then re-run them over several weeks and compare.'],
                ]}
              />
              <p className="mb-6">
                To get a prioritized list of fixes for one of your own pages, run it through the free{' '}
                <Link href="/free-geo-tools/geo-audit" className={linkClass}>GEO Content Audit</Link>.
              </p>
            </section>

            {/* Structure */}
            <section id="structure-retrieval" className="mb-12">
              <H2>How to Structure Content for AI Citations</H2>
              <p className="mb-6">Structure that helps a person scan a page also makes its answers easier to find. No layout guarantees a citation.</p>
              <H3>Headings and Opening Sentences</H3>
              <ul className="mb-6 space-y-2">
                <li>Use headings that name the question or the answer, not clever phrases.</li>
                <li>Put the direct claim first, then the explanation and qualifications.</li>
              </ul>
              <H3>Tables, Lists and FAQs</H3>
              <ul className="mb-6 space-y-2">
                <li>Use a table for comparisons across the same attributes.</li>
                <li>Use numbered lists for steps.</li>
                <li>Add FAQs only for real follow-up questions, with answers that stand alone.</li>
              </ul>
              <H3>Technical Access</H3>
              <ul className="mb-6 space-y-2">
                <li>Keep important text in HTML, not inside images or behind a sign-up.</li>
                <li>Make sure pages are indexable and eligible for snippets. Google requires this for its AI features.</li>
                <li>Do not rely on schema or llms.txt for Google visibility. Google says neither is required.</li>
              </ul>
              <H3>Checklist Before You Publish</H3>
              <ul className="mb-6 space-y-2">
                {[
                  'The primary question is answered near the top.',
                  'Each key claim makes sense on its own.',
                  'Every statistic has a named, linked and dated source.',
                  'Limits and conditions are stated.',
                  'The page contains something original.',
                  'Product facts, prices and integrations are current.',
                  'Main text is in the HTML and search crawlers are allowed.',
                  'Target prompts and a baseline are recorded.',
                ].map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            {/* Specificity */}
            <section id="specificity-citation" className="mb-12">
              <H2>How Specificity and Clarity Affect AI Citation Rates</H2>
              <p className="mb-6">
                The most cited research here is the <Ext href="https://arxiv.org/abs/2311.09735">GEO study by Aggarwal et al.</Ext>,
                presented at KDD 2024. On a benchmark of 10,000 queries, adding source citations, quotations or
                statistics improved visibility in generated answers by 30 to 40% on its main position-based word count
                metric. It was a controlled test with its own generative engine, so treat the figures as evidence of
                direction and not as a forecast for your pages.
              </p>

              <SpecificityChart />

              <p className="mb-6">
                We know of no reliable figure for clarity on its own. In practice, write one idea per sentence, name
                the subject, define terms and replace adjectives with facts. Specificity also applies to scope: a page
                about ticket routing for B2B SaaS finance queries matches that question better than a general page
                about customer support.
              </p>
            </section>

            {/* Freshness */}
            <section id="freshness-problem" className="mb-12">
              <H2>How to Improve AI Citations Without Publishing New Content</H2>
              <p className="mb-6">Existing pages are often the fastest place to start.</p>
              <ol className="mb-6 space-y-2">
                <li><strong>Find missing evidence:</strong> Mark every claim that has no source, number or example.</li>
                <li><strong>Sharpen existing answers:</strong> Move the answer up and rewrite vague sentences.</li>
                <li><strong>Add missing buyer questions:</strong> Compare your page with the sources that get cited.</li>
                <li><strong>Correct product information:</strong> Update prices, features, integrations and screenshots.</li>
                <li><strong>Measure after the change:</strong> Re-run the same prompts and compare with your baseline.</li>
              </ol>
              <p className="mb-6">
                Freshness is one factor among many. An <Ext href="https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/">Ahrefs analysis of about 17 million cited URLs</Ext>{' '}
                found AI assistants cited pages that were 25.7% fresher on average than organic results. Google AI
                Overviews did not follow that pattern, and the average cited page was still years old. Changing only the
                date is not an update. For the full process, see{' '}
                <Ext href="https://blog.georankers.ai/content-refresh-for-ai-search/">How to Refresh Existing Content for AI Search</Ext>.
              </p>
            </section>

            {/* CTA 3 */}
            <GuideCta
              icon={FileSearch}
              eyebrow="Free tool"
              title="Audit your content for"
              highlight="AI citation readiness"
              body="Run a GEO Content Audit on any page to see what is missing and what to fix first."
              href="/free-geo-tools/geo-audit"
              label="Run a GEO Content Audit"
              note="Free, no account needed"
            />

            {/* Authority */}
            <section id="authority-signals" className="mb-12">
              <H2>What Makes Content Authoritative for AI Citations?</H2>
              <p className="mb-6">
                Authority is partly on the page and partly off it. On the page, show who wrote it, what experience or
                data it rests on and when it was checked. Off the page, independent sources that describe your product
                the same way give an assistant more to draw on.
              </p>

              <H3 id="platform-differences">Sources Differ by Assistant</H3>
              <p className="mb-6">
                Each assistant draws on its own mix of sources, and the mix changes. <Ext href="https://www.yext.com/blog/ai-visibility-in-2025-how-gemini-chatgpt-perplexity-cite-brands">Yext's analysis of 6.8 million citations</Ext>{' '}
                found 52.15% of Gemini citations came from brand-owned sites.{' '}
                <Ext href="https://ahrefs.com/blog/most-cited-domains-perplexity/">Ahrefs' November 2026 tracker</Ext> put Reddit
                first among Perplexity's most-cited domains, with 24.6% of citations among the top 50. Test your own
                category in each assistant before deciding where to spend time.
              </p>

              <H3 id="multi-surface">Build Presence Beyond Your Blog</H3>
              <SurfaceChart />
              <p className="mb-6">
                For more on community sources, read <Ext href="https://blog.georankers.ai/how-communities-shape-ai-search/">How Communities Shape AI Search</Ext>.
                For channel planning, roles and measurement, use the <Link href="/geo-guide" className={linkClass}>GEO Playbook</Link>.
              </p>
            </section>

            {/* Conclusion */}
            <section id="what-this-means" className="mb-12">
              <H2>What This Means for Your Content</H2>
              <p className="mb-6">
                Write for the buyer's actual question, answer it plainly, show your evidence and keep it true. Those
                habits help readers whether or not an assistant cites the page, and they give you something you can
                test.
              </p>
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="text-gray-700 leading-relaxed m-0">
                  <strong>GeoRankers</strong> tracks how your brand appears in answers from ChatGPT, Google AI Search and
                  Perplexity.{' '}
                  <Link href="/features" className={linkClass}>See what GeoRankers tracks</Link>.
                </p>
              </div>
            </section>

            <div id="faq" className="not-prose">
              <FAQSection faqs={faqs} schemaId="ai-content-guide-faq-schema" variant="guide" />
            </div>

            {/* Related reading */}
            <section className="mb-12 not-prose">
              <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Reading</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="mt-3 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>
                    <div>
                      <Link href="/geo-guide" className={`${linkClass} font-medium`}>The Complete GEO Playbook</Link>
                      <p className="text-sm text-gray-500 mt-0.5">How to build and run a GEO strategy.</p>
                    </div>
                  </li>
                  {[
                    ['https://blog.georankers.ai/content-refresh-for-ai-search/', 'How to Refresh Existing Content for AI Search', 'Improve the pages you already have.'],
                    ['https://blog.georankers.ai/ai-search-content-gaps/', 'Find AI Search Content Gaps Using Competitor Citations', 'Choose topics from what gets cited.'],
                    ['https://blog.georankers.ai/query-fan-out-saas/', 'Query Fan-Out for SaaS', 'Cover the sub-questions behind a buyer prompt.'],
                    ['https://blog.georankers.ai/how-to-optimize-content-for-ai-overviews-aio-in-2026/', 'How to Optimize Content for Google AI Overviews', 'Tactics for Google\'s AI features.'],
                  ].map(([href, title, text]) => (
                    <li key={href} className="flex items-start gap-3">
                    <span className="mt-3 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>
                    <div>
                      <span className="font-medium"><Ext href={href}>{title}</Ext></span>
                      <p className="text-sm text-gray-500 mt-0.5">{text}</p>
                    </div>
                  </li>
                  ))}
                </ul>
              </div>
            </section>

            <GuideFinalCta />

          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
