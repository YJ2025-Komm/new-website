import { useEffect, useState } from 'react';
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { ArrowRight, Rocket, Search, LineChart, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection, { type FAQ } from "@/components/FAQSection";

const faqs: FAQ[] = [
  {
    question: 'What is Generative Engine Optimization (GEO)?',
    answer: 'Generative Engine Optimization (GEO) is the practice of optimizing your brand and content to appear in AI-generated answers on platforms such as ChatGPT, Google AI Search and Perplexity. Unlike traditional SEO, which aims to rank pages in search results, GEO focuses on making your brand visible and accurately represented when AI systems synthesize answers. The term was formalized in a 2024 KDD paper by researchers at Princeton University and the Allen Institute for AI (Aggarwal et al.), which reported gains of up to 40% in visibility in the authors\' benchmark.',
  },
  {
    question: 'How is GEO different from traditional SEO?',
    answer: 'SEO optimizes pages to rank in search results using signals such as backlinks, keyword relevance and domain authority. GEO optimizes content and brand presence so AI systems can retrieve, cite and summarize it. SEO is measured by clicks and rankings; GEO is measured by how often AI answers mention, recommend and cite you. The two overlap but are not interchangeable.',
  },
  {
    question: 'Does GEO replace SEO?',
    answer: 'No. SEO and GEO work together. Pages that rank well are easier for retrieval systems that rely on search indexes to find, and SEO fundamentals such as crawlable pages and clear structure also help AI systems reach your content. But ranking alone does not decide which sources an AI answer cites: an Ahrefs study of 15,000 prompts (2025) found that only about 12% of the links cited by ChatGPT, Gemini and Copilot appeared in Google\'s top 10 for the same prompt, while Perplexity was closer to search rankings at 28.6%. Keep investing in SEO, and add GEO metrics to see how your brand is described in AI answers.',
  },
  {
    question: 'Which AI platforms should I prioritize for GEO?',
    answer: 'It depends on where your buyers search, because the sources engines favor differ by platform. Yext\'s analysis of more than 6.8 million citations found that 52.15% of Gemini citations came from brand-owned websites (2025), while Ahrefs\' November 2026 tracker of Perplexity\'s most-cited domains lists Reddit first, with 24.6% of citations among the top 50 sources. SE Ranking\'s study of 129,000 domains (November 2025) found that ChatGPT citations rise with referring domains, from about 1.6 to 1.8 per domain for sites with up to 2,500 referring domains to 8.4 for sites with more than 350,000, which is a correlation and not a guaranteed lever. GeoRankers tracks ChatGPT, Google AI Search and Perplexity, so you can see how each platform treats your brand.',
  },
  {
    question: 'How do I measure my brand\'s AI search visibility?',
    answer: 'Start by manually running your category queries across ChatGPT, Google AI Search and Perplexity. Note whether your brand is mentioned, how it is described and which sources are cited, and repeat each test because answers vary from run to run. For systematic tracking, GeoRankers monitors your mention, recommendation and citation rates across these platforms on a weekly schedule, with on-demand runs available. Several SEO suites, including Semrush and Ahrefs, now offer AI visibility modules as well, so the choice is less about whether tools exist and more about the prompts, engines and actions your team needs.',
  },
  {
    question: 'What content changes have the biggest impact on AI citation rates?',
    answer: 'The Princeton and Allen Institute for AI study tested content tactics on its GEO-bench benchmark. Adding quotations improved position-adjusted visibility by about 41%, adding statistics by about 31% and citing sources by about 28%, while keyword stuffing performed worse than the baseline. These results come from the authors\' own test engine; the paper also reports gains of up to 37% on Perplexity.ai. AI systems retrieve at the passage level, so every section should contain at least one self-contained, extractable assertion that makes sense on its own.',
  },
  {
    question: 'What should a 30-day GEO plan include?',
    answer: 'A practical first month has four stages: establish a baseline of buyer prompts and model-wise visibility in week one; diagnose gaps in content, technical access and inaccurate product descriptions in week two; ship priority fixes in week three; and compare mentions, recommendations, citations and referral traffic against the baseline in week four. A month is enough to complete one measured cycle, but not to promise a result, because AI answers vary from run to run and some changes take longer to appear.',
  },
  {
    question: 'How long does it take to see GEO results?',
    answer: 'GEO operates on two timelines. Changes to what a model has learned in training are slow, because models are retrained on cycles that can span months. Changes that affect live retrieval can show up sooner, since assistants that search the web can pick up new or updated pages once they are crawled and indexed; how quickly depends on the engine and the page. Freshness appears to matter, but it is one factor among many: Ahrefs\' analysis of nearly 17 million citations (July 2025) found that AI-cited URLs were 25.7% newer on average than organic results, and cautioned that Google is the least influenced by freshness. Because results vary from run to run, measure changes against a baseline over several weeks and not a single test.',
  },
  {
    question: 'What is query fan-out and why does it matter for GEO?',
    answer: 'Query fan-out is a technique in which an AI system splits one question into several related searches across subtopics and data sources, then combines what it finds into an answer. Google\'s Search documentation describes it as part of how its generative AI features in Search, such as AI Overviews and AI Mode, work. For marketers it means a page is judged against the sub-questions behind a buyer\'s question, so covering the surrounding questions, such as pricing, integrations, alternatives, security and implementation, matters as much as the headline query.',
  },
  {
    question: 'How do I optimize for AI search visibility?',
    answer: 'AI search optimization requires four parallel workstreams: (1) Structure your content so AI systems can extract clean, self-contained passages: use headers, bullet points, and FAQs. (2) Build topical authority by publishing research-backed content with named statistics and cited sources. (3) Expand your brand footprint across third-party sources, such as review platforms, community forums and industry publications that AI models draw from. (4) Monitor your mention, recommendation and citation rates across ChatGPT, Google AI Search and Perplexity so you can measure what is working and adjust. Keep important pages accurate and current so AI answers have correct facts to draw on.',
  },
  {
    question: 'What is the difference between a brand mention and a recommendation in AI answers?',
    answer: 'A mention means your brand appears by name in an AI answer. A recommendation means the answer positions your brand as a suitable or preferred option for the user\'s need. The two are different: a brand can be named in a list of options without being recommended, or cited as a source without being named. We define recommendation rate as the share of answers that recommend or prefer your brand for the need described, and track it separately from mention rate and citation rate.',
  },
  {
    question: 'What is citation rate, and how is it different from a brand mention?',
    answer: 'Mention rate, also called brand presence, is the share of AI answers for your prompt set that name your brand. If you run ten prompts about "AI search tools" and your brand appears in four of the answers, your mention rate is 40%. Citation rate is related but distinct: the share of answers that cite one of your URLs, for engines that show sources. A brand can be mentioned without being cited, and cited without being named, so GeoRankers tracks both separately across ChatGPT, Google AI Search and Perplexity rather than treating them as one number.',
  },
  {
    question: 'How do I get my brand cited in ChatGPT and Google AI answers?',
    answer: 'Getting cited in ChatGPT and Google AI answers requires three things: presence, structure and authority. Presence means your brand is mentioned across sources that AI models draw from: your website, third-party reviews, community discussions and industry publications. Structure means your content is formatted so AI systems can extract clean passages: clear definitions, numbered lists and FAQ sections all help, and schema markup can help machines interpret a page, although it does not guarantee citation. Authority means your content is cited by others and your domain has established trust signals. In the Princeton and Allen Institute for AI benchmark, adding statistics, quotations and cited sources improved visibility by roughly 28% to 41% on its main metric. Start with your highest-traffic page, add a clear FAQ section, and then monitor whether your citation rate moves.',
  },
  {
    question: 'What is an AI search monitoring tool?',
    answer: 'An AI search monitoring tool runs a set of buyer prompts across AI engines such as ChatGPT, Google AI Search and Perplexity and records whether your brand appears, how it is described, which competitors are named, and which sources are cited.',
  },
  {
    question: 'What are the best AI visibility tools for B2B SaaS?',
    answer: 'There is no single best tool. The right choice depends on whether your team needs a baseline tracker, competitive diagnosis, content execution, or an enterprise program, and on how many engines, prompts, and seats it will use. Our comparison evaluates 20 platforms on these terms.',
    linkHref: 'https://blog.georankers.ai/ai-search-visibility-tools-compared/',
    linkLabel: 'Read the comparison of 20 AI search visibility tools',
  },
];

// Order, labels and grouping of the sidebar contents. Keep in sync with the section order in the article.
const tocGroups = [
  {
    num: '1',
    label: 'Understand GEO',
    items: [
      { id: 'what-is-geo', label: 'What Exactly Is GEO?' },
      { id: 'geo-vs-seo', label: 'GEO vs SEO vs AEO' },
      { id: 'why-geo-matters', label: 'Why Does GEO Matter for B2B SaaS?' },
      { id: 'how-engines-work', label: 'How Do Generative Engines Work?' },
      { id: 'key-components', label: 'Key Components of GEO' },
    ],
  },
  {
    num: '2',
    label: 'Put It Into Practice',
    items: [
      { id: 'audit-strategy', label: 'GEO Audit and 30-Day Plan' },
      { id: 'best-practices', label: 'Best Practices and Page Checklist' },
      { id: 'organizational-impact', label: 'Building a GEO Ready Team' },
      { id: 'our-data', label: 'What Our Data Shows' },
    ],
  },
  {
    num: '3',
    label: 'Measure and Manage',
    items: [
      { id: 'measuring-success', label: 'Measuring Success' },
      { id: 'challenges', label: 'Challenges and Ethical Considerations' },
      { id: 'future-search', label: 'The Future of Search and Marketing' },
    ],
  },
  { num: '', label: '', items: [{ id: 'faq', label: 'Frequently Asked Questions' }] },
];

const GEO_VIDEO_ID = 'OX7ycO1MqwQ';

function GeoVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="not-prose mb-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-900">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${GEO_VIDEO_ID}?autoplay=1&rel=0`}
            title="What Is Generative Engine Optimization (GEO)? 5 Key Building Blocks"
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400"
            aria-label="Play video: What Is Generative Engine Optimization (GEO)? 5 Key Building Blocks"
          >
            <img
              src="/geo-video-thumb.jpg"
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl ring-4 ring-white/80 transition-transform group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-gray-600">
        Watch the five building blocks explained. The video loads from YouTube only after you press play.
      </figcaption>
    </figure>
  );
}

type BarRow = { label: string; value: number; highlight?: boolean; display?: string; width?: number };

function BarChart({ title, caption, source, sourceHref, rows, valueLabel }: { title: string; caption: string; source: string; sourceHref: string; rows: BarRow[]; valueLabel: string }) {
  return (
    <figure className="not-prose mb-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <figcaption className="mb-5 text-center">
        <div className="text-base font-semibold text-gray-900">{title}</div>
        <div className="text-sm text-gray-600">{caption}</div>
      </figcaption>
      <div className="space-y-4" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="mb-1 flex items-baseline justify-between gap-4 text-sm">
              <span className="text-gray-700">{r.label}</span>
              <span className="font-semibold text-gray-900">{r.display ?? `${r.value}%`}</span>
            </div>
            <div className="h-3 w-full rounded-r bg-gray-100">
              <div
                className={`h-3 rounded-r-md ${r.highlight === false ? 'bg-gray-400' : 'bg-blue-600'}`}
                style={{ width: `${r.width ?? r.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead><tr><th scope="col">Group</th><th scope="col">{valueLabel}</th></tr></thead>
        <tbody>
          {rows.map((r) => (<tr key={r.label}><th scope="row">{r.label}</th><td>{r.display ?? `${r.value}%`}</td></tr>))}
        </tbody>
      </table>
      <p className="mt-4 text-center text-xs text-gray-500">
        Source: <a href={sourceHref} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">{source}</a>
      </p>
    </figure>
  );
}

type Step = { title: string; body: string; tag?: string };

function StepFlow({ label, steps, note }: { label: string; steps: Step[]; note?: string }) {
  return (
    <figure className="not-prose mb-8">
      <ol aria-label={label} className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-5">
        {steps.map((st, i) => (
          <li key={st.title} className="relative m-0 rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
            <span className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
            <div className="text-base font-semibold text-gray-900">{st.title}</div>
            <p className="m-0 mt-1 text-sm text-gray-600">{st.body}</p>
            {st.tag && <p className="m-0 mt-3 text-xs font-semibold text-blue-700">{st.tag}</p>}
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute -right-[22px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm md:flex">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
              </span>
            )}
          </li>
        ))}
      </ol>
      {note && <figcaption className="mt-3 text-sm text-gray-600">{note}</figcaption>}
    </figure>
  );
}

function LeverMap() {
  const levers = [
    { title: 'Verifiable Statements and Statistics', body: 'Facts and numbers that a reader or a machine can check against a named source.' },
    { title: 'Third-Party and Multi-Channel Presence', body: 'Independent mentions on forums, review sites and news, beyond your own pages.' },
    { title: 'Structured and Accessible Content', body: 'Clear headings, summaries and FAQs that are easy to find and quote.' },
    { title: 'Consistent Messaging', body: 'The same plain description of your product everywhere it appears.' },
  ];
  return (
    <figure className="not-prose mb-8">
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-center">
        <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">The goal</div>
        <div className="text-lg font-semibold text-gray-900">Be easy for AI systems to find, understand and trust</div>
      </div>
      <div className="my-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {levers.map((l, i) => (
          <div key={l.title} className="rounded-xl border border-gray-200 bg-white p-4 text-center">
            <div className="mb-1 flex items-center justify-center gap-2">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">{i + 1}</span>
              <span className="text-base font-semibold text-gray-900">{l.title}</span>
            </div>
            <p className="m-0 text-sm text-gray-600">{l.body}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
        <div className="mb-1 flex items-center justify-center gap-2">
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-700 text-xs font-bold text-white">5</span>
          <span className="text-base font-semibold text-gray-900">Measurement and Feedback Loops</span>
        </div>
        <p className="m-0 text-sm text-gray-600">Test with a fixed prompt set, repeat each test, then feed what you learn back into the four levers above.</p>
      </div>
    </figure>
  );
}

function OverlapDiagram() {
  return (
    <figure className="not-prose mb-8 rounded-2xl border border-gray-200 bg-white p-4">
      <svg viewBox="0 0 640 440" className="mx-auto h-auto w-full max-w-2xl" role="img" aria-labelledby="overlap-title overlap-desc">
        <title id="overlap-title">SEO, AEO and GEO overlap</title>
        <desc id="overlap-desc">Three overlapping circles. SEO ranks pages in results. AEO makes you the direct answer. GEO gets your brand named and cited in AI answers. All three share a base of clear, crawlable and trustworthy content.</desc>
        <circle cx="320" cy="135" r="120" fill="#2563eb" fillOpacity="0.14" stroke="#2563eb" strokeWidth="2" />
        <circle cx="225" cy="255" r="120" fill="#7c3aed" fillOpacity="0.14" stroke="#7c3aed" strokeWidth="2" />
        <circle cx="415" cy="255" r="120" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="2" />
        <g textAnchor="middle" fill="#111827">
          <text x="320" y="72" fontSize="22" fontWeight="700">AEO</text>
          <text x="320" y="94" fontSize="14" fill="#374151">Be the direct answer</text>
          <text x="165" y="262" fontSize="22" fontWeight="700">SEO</text>
          <text x="165" y="284" fontSize="14" fill="#374151">Rank pages</text>
          <text x="165" y="302" fontSize="14" fill="#374151">in results</text>
          <text x="475" y="262" fontSize="22" fontWeight="700">GEO</text>
          <text x="475" y="284" fontSize="14" fill="#374151">Be named and</text>
          <text x="475" y="302" fontSize="14" fill="#374151">cited in AI</text>
          <text x="475" y="320" fontSize="14" fill="#374151">answers</text>
        </g>
        <line x1="320" y1="215" x2="320" y2="388" stroke="#111827" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="320" cy="215" r="5" fill="#111827" />
        <rect x="140" y="390" width="360" height="40" rx="20" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
        <text x="320" y="415" textAnchor="middle" fontSize="14" fill="#111827"><tspan fontWeight="700">Shared base:</tspan> clear, crawlable, trustworthy content</text>
      </svg>
    </figure>
  );
}

type RingRow = { label: string; fraction: number; big: string; small?: string; color?: string };

function RingChart({ title, caption, source, sourceHref, rows, valueLabel }: { title: string; caption: string; source: string; sourceHref: string; rows: RingRow[]; valueLabel: string }) {
  const R = 46;
  const C = 2 * Math.PI * R;
  return (
    <figure className="not-prose mb-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <figcaption className="mb-5 text-center">
        <div className="text-base font-semibold text-gray-900">{title}</div>
        <div className="text-sm text-gray-600">{caption}</div>
      </figcaption>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col items-center text-center">
            <svg viewBox="0 0 120 120" className="h-32 w-32">
              <circle cx="60" cy="60" r={R} fill="none" stroke="#f3f4f6" strokeWidth="12" />
              <circle
                cx="60" cy="60" r={R} fill="none" stroke={r.color ?? '#2563eb'} strokeWidth="12" strokeLinecap="round"
                strokeDasharray={`${C * r.fraction} ${C}`} transform="rotate(-90 60 60)"
              />
              <text x="60" y={r.small ? 60 : 68} textAnchor="middle" fontSize={r.small ? 26 : 28} fontWeight="700" fill="#111827">{r.big}</text>
              {r.small && <text x="60" y="80" textAnchor="middle" fontSize="13" fill="#4b5563">{r.small}</text>}
            </svg>
            <p className="m-0 mt-3 text-sm text-gray-700">{r.label}</p>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead><tr><th scope="col">Group</th><th scope="col">{valueLabel}</th></tr></thead>
        <tbody>
          {rows.map((r) => (<tr key={r.label}><th scope="row">{r.label}</th><td>{r.small ? `${r.big} ${r.small}` : r.big}</td></tr>))}
        </tbody>
      </table>
      <p className="mt-5 text-center text-xs text-gray-500">
        Source: <a href={sourceHref} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">{source}</a>
      </p>
    </figure>
  );
}

type Slice = { label: string; value: number; color: string; note?: string };

function DonutChart({ title, caption, source, sourceHref, slices, centerBig, centerSmall, footnote }: { title: string; caption: string; source: string; sourceHref: string; slices: Slice[]; centerBig: string; centerSmall: string; footnote?: string }) {
  const R = 46;
  const C = 2 * Math.PI * R;
  const total = slices.reduce((a, x) => a + x.value, 0);
  let offset = 0;
  return (
    <figure className="not-prose mb-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <figcaption className="mb-5 text-center">
        <div className="text-base font-semibold text-gray-900">{title}</div>
        <div className="text-sm text-gray-600">{caption}</div>
      </figcaption>
      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
        <svg viewBox="0 0 120 120" className="h-44 w-44 flex-shrink-0" aria-hidden="true">
          <circle cx="60" cy="60" r={R} fill="none" stroke="#f3f4f6" strokeWidth="14" />
          {slices.map((sl) => {
            const len = (sl.value / total) * C;
            const el = (
              <circle
                key={sl.label} cx="60" cy="60" r={R} fill="none" stroke={sl.color} strokeWidth="14"
                strokeDasharray={`${Math.max(len - 1.5, 0)} ${C}`} strokeDashoffset={-offset} transform="rotate(-90 60 60)"
              />
            );
            offset += len;
            return el;
          })}
          <text x="60" y="60" textAnchor="middle" fontSize="26" fontWeight="700" fill="#111827">{centerBig}</text>
          <text x="60" y="76" textAnchor="middle" fontSize="9" fill="#4b5563">{centerSmall}</text>
        </svg>
        <ul className="m-0 w-full list-none space-y-3 p-0 sm:w-auto">
          {slices.map((sl) => (
            <li key={sl.label} className="m-0 flex items-start gap-3 p-0">
              <span className="mt-1.5 h-3 w-3 flex-shrink-0 rounded-sm" style={{ backgroundColor: sl.color }} aria-hidden="true" />
              <div className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">{sl.label}: {sl.value} of {total}</span>
                {sl.note && <span className="block text-gray-600">{sl.note}</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      {footnote && <p className="mt-5 mb-0 text-center text-sm text-gray-600">{footnote}</p>}
      <p className="mt-4 mb-0 text-center text-xs text-gray-500">
        Source: <a href={sourceHref} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">{source}</a>
      </p>
    </figure>
  );
}

function GuideCta({ icon: Icon, eyebrow, title, highlight, body, href, label, note }: { icon: LucideIcon; eyebrow: string; title: string; highlight: string; body: string; href: string; label: string; note: string }) {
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
          <Link href={href} className="inline-flex items-center whitespace-nowrap rounded-xl px-6 py-3 font-semibold text-white no-underline shadow-md transition-opacity hover:opacity-90 gradient-cta">
            {label}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <span className="text-xs text-gray-500">{note}</span>
        </div>
      </div>
    </aside>
  );
}

export default function GeoGuide() {
  const [activeSection, setActiveSection] = useState('');

  useSEO({
    title: "Generative Engine Optimization (GEO): B2B SaaS Playbook",
    description:
      "Learn how to improve AI search visibility with a step-by-step GEO strategy, actionable checklist and measurement framework for B2B SaaS teams.",
    canonical: "https://georankers.ai/geo-guide",
    ogTitle: "The Generative Engine Optimization (GEO) Playbook for B2B SaaS",
    ogDescription:
      "Learn how to improve AI search visibility with a step-by-step GEO strategy, actionable checklist and measurement framework for B2B SaaS teams.",
    ogUrl: "https://georankers.ai/geo-guide",
    schemaId: "geo-guide-schema",
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "The Generative Engine Optimization (GEO) Playbook: A Practical AI Search Optimization Guide for B2B SaaS",
      "description": "A step-by-step GEO strategy for B2B SaaS teams: how generative engines choose sources, what to optimize, an implementation checklist and a measurement framework for ChatGPT, Google AI Search and Perplexity.",
      "image": { "@type": "ImageObject", "url": "https://georankers.ai/og-image.png", "width": 1200, "height": 630 },
      "inLanguage": "en-US",
      "author": { "@type": "Organization", "name": "GeoRankers", "url": "https://georankers.ai" },
      "publisher": {
        "@type": "Organization",
        "name": "GeoRankers",
        "url": "https://georankers.ai",
        "logo": { "@type": "ImageObject", "url": "https://georankers.ai/og-image.png" },
      },
      "datePublished": "2025-01-07",
      "dateModified": "2026-12-25",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://georankers.ai/geo-guide" },
      "articleSection": "AI Search Marketing",
      "keywords": [
        "GEO", "generative engine optimization", "AI search optimization",
        "ChatGPT visibility", "Google AI Search visibility", "Perplexity SEO",
        "B2B AI marketing", "SaaS content strategy", "AI citation",
        "LLM visibility", "AI search ranking", "GEO vs SEO",
        "zero click search", "AI Overviews optimization",
      ],
      "about": [
        { "@type": "Thing", "name": "Generative Engine Optimization", "description": "The practice of optimizing brand presence and content to appear in AI-generated answers across ChatGPT, Google AI Search and Perplexity" },
        { "@type": "Thing", "name": "AI Search Marketing", "description": "Marketing strategies focused on earning citations in AI-generated responses across large language models and generative search platforms" },
        { "@type": "Thing", "name": "Zero Click Search", "description": "Search queries that are fully answered on the results page without the user clicking through to a website, increasingly common with AI Overviews" },
      ],
      "mentions": [
        { "@type": "Organization", "name": "Princeton University" },
        { "@type": "Organization", "name": "Allen Institute for AI" },
        { "@type": "Organization", "name": "SparkToro" },
        { "@type": "Organization", "name": "Pew Research Center" },
        { "@type": "Organization", "name": "G2" },
        { "@type": "Organization", "name": "OpenAI" },
        { "@type": "Organization", "name": "Google" },
        { "@type": "Organization", "name": "Perplexity" },
        { "@type": "Organization", "name": "Ahrefs" },
      ],
      "citation": [
        { "@type": "CreativeWork", "name": "GEO: Generative Engine Optimization", "author": "Aggarwal et al., Princeton University & Allen Institute for AI", "datePublished": "2024", "url": "https://arxiv.org/pdf/2311.09735" },
        { "@type": "CreativeWork", "name": "Zero-Click Search Study 2024", "author": "SparkToro", "datePublished": "2024" },
        { "@type": "CreativeWork", "name": "Google users are less likely to click on links when an AI summary appears in the results", "author": "Pew Research Center", "datePublished": "2025", "url": "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" },
        { "@type": "CreativeWork", "name": "Update: AI Overviews Reduce Clicks by 58%", "author": "Ahrefs", "datePublished": "2026", "url": "https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/" },
        { "@type": "CreativeWork", "name": "The Answer Economy: G2's 2026 AI Search Insight Report", "author": "G2", "datePublished": "2026", "url": "https://learn.g2.com/g2-2026-ai-search-insight-report" },
      ],
    },
  });

  // Standalone BreadcrumbList - check-before-create prevents duplication on prerender + hydration
  useEffect(() => {
    const ID = 'geo-guide-breadcrumb-schema';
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
        { "@type": "ListItem", "position": 2, "name": "The Complete GEO Playbook", "item": "https://georankers.ai/geo-guide" },
      ],
    });
    return () => { el?.remove(); };
  }, []);


  // VideoObject for the embedded explainer - check-before-create prevents duplication on prerender + hydration
  useEffect(() => {
    const ID = 'geo-guide-video-schema';
    let el = document.querySelector(`script#${ID}`) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = ID;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "What Is Generative Engine Optimization (GEO)? 5 Key Building Blocks",
      "description": "A two minute explainer on what generative engine optimization (GEO) is and the five building blocks that help a brand become more visible in AI search.",
      "thumbnailUrl": "https://georankers.ai/geo-video-thumb.jpg",
      "uploadDate": "2026-11-10T04:35:50-08:00",
      "duration": "PT2M1S",
      "embedUrl": "https://www.youtube.com/embed/OX7ycO1MqwQ",
      "inLanguage": "en-US",
      "publisher": {
        "@type": "Organization",
        "name": "GeoRankers",
        "url": "https://georankers.ai",
        "logo": { "@type": "ImageObject", "url": "https://georankers.ai/og-image.png" },
      },
    });
    return () => { el?.remove(); };
  }, []);


  // Set up intersection observer for active section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        // Find the entry with the largest intersection ratio
        let bestEntry: IntersectionObserverEntry | null = null;
        let bestRatio = 0;
        
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestEntry = entry;
            bestRatio = entry.intersectionRatio;
          }
        });
        
        const best = bestEntry as IntersectionObserverEntry | null;
        if (best && best.target instanceof HTMLElement) {
          setActiveSection(best.target.id);
        }
      },
      { 
        rootMargin: '-10% 0px -60% 0px',
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5]
      }
    );

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);



  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 pt-28 min-h-[70vh] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\",%3E%3Cdefs%3E%3ClinearGradient id=\"grad1\" x1=\"0%25\" y1=\"0%25\" x2=\"100%25\" y2=\"100%25\"%3E%3Cstop offset=\"0%25\" style=\"stop-color:%234F46E5;stop-opacity:0.1\" /%3E%3Cstop offset=\"100%25\" style=\"stop-color:%237C3AED;stop-opacity:0.1\" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\"100\" height=\"100\" fill=\"url(%23grad1)\" /%3E%3Cpath d=\"M20,20 Q50,5 80,20 Q95,50 80,80 Q50,95 20,80 Q5,50 20,20\" fill=\"none\" stroke=\"%234F46E5\" stroke-width=\"0.5\" opacity=\"0.3\" /%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\" fill=\"%234F46E5\" opacity=\"0.4\" /%3E%3Ccircle cx=\"70\" cy=\"70\" r=\"1.5\" fill=\"%237C3AED\" opacity=\"0.4\" /%3E%3Ccircle cx=\"60\" cy=\"20\" r=\"1\" fill=\"%2306B6D4\" opacity=\"0.4\" /%3E%3C/svg%3E')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/90 to-violet-50/80"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div>
              <div className="text-sm text-blue-600 font-medium mb-4 uppercase tracking-wide">
                Strategic Guide
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-[1.15]">
                The Generative Engine Optimization (GEO) Playbook
              </h1>

              <h2 className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">
                A Practical AI Search Optimization Guide for B2B SaaS
              </h2>

              <p className="text-xs text-gray-400 mb-6 font-medium">Last updated: December 2026 | GeoRankers, AI search visibility platform for B2B SaaS teams</p>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                Learn how to get your brand discovered, cited and recommended across ChatGPT, Google AI Search and Perplexity with practical optimization strategies, an implementation checklist and measurable goals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://dashboard.georankers.co/register" className="inline-flex items-center gradient-cta hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg no-underline">
                  Try for Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
                <a href="#audit-strategy" className="inline-flex items-center border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-xl font-semibold transition-colors no-underline">
                  Jump to the 30-day plan
                </a>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative">
              <div className="relative p-8">
                {/* Main Report/Playbook */}
                <div className="relative bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl shadow-2xl p-8 transform rotate-6 hover:rotate-3 transition-transform duration-300">
                  <div className="text-white">
                    <div className="text-xs uppercase tracking-wider opacity-90 mb-2">Strategic Guide</div>
                    <h3 className="text-2xl font-bold mb-4 leading-tight">The GEO Playbook</h3>
                    <div className="space-y-2 text-sm opacity-90">
                      <p>• AI Search Optimization</p>
                      <p>• Platform Strategy</p>
                      <p>• Implementation Framework</p>
                      <p>• Performance Tracking</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/20">
                      <div className="text-xs">GeoRankers Team</div>
                    </div>
                  </div>
                  
                  {/* Small decorative chart */}
                  <div className="absolute bottom-4 right-4 w-16 h-12 bg-white/20 rounded backdrop-blur-sm">
                    <div className="p-2 h-full flex items-end justify-between">
                      <div className="w-2 bg-white/60 rounded-t" style={{height: '40%'}}></div>
                      <div className="w-2 bg-white/80 rounded-t" style={{height: '70%'}}></div>
                      <div className="w-2 bg-white/90 rounded-t" style={{height: '90%'}}></div>
                      <div className="w-2 bg-white rounded-t" style={{height: '60%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Secondary Document - Analytics Report */}
                <div className="absolute top-4 right-0 bg-white rounded-lg shadow-xl p-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300 w-48 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">AI Search Analytics <span className="italic">(illustrative)</span></div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">ChatGPT</span>
                      <span className="font-semibold text-green-600">+40%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Google AI Search</span>
                      <span className="font-semibold text-blue-600">+35%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Perplexity</span>
                      <span className="font-semibold text-purple-600">+28%</span>
                    </div>
                  </div>
                  <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full" style={{width: '65%'}}></div>
                  </div>
                </div>

                {/* Third Document - Strategy Overview */}
                <div className="absolute bottom-0 left-4 bg-white rounded-lg shadow-lg p-3 transform rotate-12 hover:rotate-6 transition-transform duration-300 w-40 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">Key Strategies</div>
                  <div className="space-y-1 text-xs text-gray-700">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                      <span>Multi-platform presence</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                      <span>Content optimization</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                      <span>Community engagement</span>
                    </div>
                  </div>
                </div>

                {/* Floating Icons */}
                <div className="absolute top-8 left-8 w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
                  </svg>
                </div>

                <div className="absolute top-16 right-12 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>

                <div className="absolute bottom-12 right-8 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-200">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Content */}
      <main id="main-content" className="flex max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 gap-4 lg:gap-8">
        {/* Table of Contents - Hidden on mobile */}
        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-16 h-fit max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h3>
            <nav className="space-y-0">
              {tocGroups.map((group) => (
                <div key={group.label || 'more'} className="mb-2">
                  {group.label && (
                    <div className="flex items-center gap-2 px-3 pt-4 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">{group.num}</span>
                      {group.label}
                    </div>
                  )}
                  {group.items.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block border-l-2 px-3 py-1.5 text-sm leading-snug transition-colors ${
                        activeSection === item.id
                          ? 'border-blue-600 bg-blue-50 font-semibold text-blue-700'
                          : 'border-transparent text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 max-w-4xl lg:ml-0">
        <article className="prose prose-lg max-w-none px-2 sm:px-0">
          {/* Introduction */}
          <section className="mb-12">
            <div className="not-prose bg-blue-50/60 border border-blue-100 rounded-2xl p-6 sm:p-8 mb-8">
              <div className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">Key Takeaway</div>
              <p className="text-lg text-gray-800 leading-relaxed m-0">
                Generative Engine Optimization (GEO) is the practice of shaping how AI systems such as ChatGPT, Google AI Search (AI Overviews and AI Mode) and Perplexity describe and cite your brand. For B2B SaaS teams it builds on SEO with verifiable evidence, consistent positioning, third-party presence and regular measurement. This playbook covers how engines choose sources, what to change on your pages and how to measure the result.
              </p>
            </div>

            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              A brand can be at the top of Google search results but not show up when someone asks ChatGPT for suggestions.
            </p>

            <p className="mb-6">
              This disconnect is playing out every day across ChatGPT, Google AI Search and Perplexity. These tools do not just crawl and list; they synthesize, summarize and infer. While traditional SEO still matters, it no longer guarantees discoverability at the moments when buyers interact directly with generative AI.
            </p>

            <p className="border-l-4 border-blue-500 pl-4 text-lg font-medium text-gray-900 mb-6">
              If your brand is not showing up in AI search results, you are not just missing clicks - you are absent from the conversation altogether.
            </p>

            <p className="mb-6">
              This guide is written for founders, CMOs, product marketers and growth leaders in B2B SaaS. It is not about chasing another acronym. It is about building real authority in a landscape increasingly mediated by AI.
            </p>

            <div className="not-prose mb-8 rounded-2xl border border-gray-200 bg-gray-50/70 p-5 sm:p-6">
              <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">How to use this guide</div>
              <div className="grid gap-3 sm:grid-cols-3">
              <a href="#what-is-geo" className="block rounded-xl border border-gray-200 bg-white p-4 no-underline transition hover:border-blue-300 hover:shadow-sm">
                <div className="text-xs font-semibold text-blue-700">New to GEO?</div>
                <div className="mt-1 text-base font-semibold text-gray-900">Start with Part 1</div>
                <div className="mt-1 text-sm leading-snug text-gray-600">What GEO is, why it matters and how generative engines work.</div>
              </a>
              <a href="#audit-strategy" className="block rounded-xl border border-gray-200 bg-white p-4 no-underline transition hover:border-blue-300 hover:shadow-sm">
                <div className="text-xs font-semibold text-blue-700">Ready to act?</div>
                <div className="mt-1 text-base font-semibold text-gray-900">Jump to the 30-day plan</div>
                <div className="mt-1 text-sm leading-snug text-gray-600">A baseline, a diagnosis, priority fixes and a first measurement.</div>
              </a>
              <a href="#measuring-success" className="block rounded-xl border border-gray-200 bg-white p-4 no-underline transition hover:border-blue-300 hover:shadow-sm">
                <div className="text-xs font-semibold text-blue-700">Want the numbers?</div>
                <div className="mt-1 text-base font-semibold text-gray-900">Go to Measuring Success</div>
                <div className="mt-1 text-sm leading-snug text-gray-600">Metric definitions and how to track them consistently.</div>
              </a>
              </div>
              <p className="mb-0 mt-4 text-sm text-gray-500">Every statistic names its source, and where we cite our own data we label it directional.</p>
            </div>
          </section>

          {/* Section 2: What Exactly Is GEO? */}
          <section id="what-is-geo" className="mb-12">
            <div className="not-prose mb-8 flex items-start gap-4 border-t border-gray-200 pt-8">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">1</span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">Part 1</div>
                <div className="text-lg font-semibold text-gray-900">Understand GEO</div>
                <p className="m-0 text-sm text-gray-500">What GEO is, how it differs from SEO, why it matters and how generative engines work.</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What Exactly Is GEO?</h2>
            
            <p className="mb-6">
              Generative Engine Optimization (GEO) is the practice of influencing how AI powered search systems perceive, cite and summarize your brand. If SEO is about ensuring that search algorithms rank your web pages, GEO is about ensuring that large language models and generative engines integrate your brand into their answers. Put differently, SEO helps you place signposts along the highway, while GEO helps you become part of the travel guide that the AI writes for the traveller.
            </p>

            <p className="mb-6">
              A 2024 study by researchers at Princeton University and the Allen Institute for AI gave this idea a name and a test bench (<a href="https://arxiv.org/pdf/2311.09735" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). They defined a generative engine as an AI system that writes one answer by summarizing many sources. For the reader that is convenient. For the publishers behind those sources it is a problem, because a list of links sends people to you and a finished answer often does not.
            </p>

            <p className="mb-6">
              To find out what works, the authors treated the engines as black boxes and tested content strategies against a benchmark they built, called GEO-bench. Their best tactics, such as adding statistics, expert quotes or source citations, raised how often a brand was mentioned by up to 40%, though only in the authors' own benchmark (Aggarwal et al., 2024, the same study).
            </p>

            <p className="mb-6">
              GEO builds on SEO instead of replacing it. You can rank first on Google and still be ignored by ChatGPT if your brand is not present in the sources the engine consults, and you can surface in AI answers without strong traditional SEO because customers recommend you in communities or your research is widely cited. The next section compares SEO, AEO and GEO side by side.
            </p>

            <div id="geo-terms" className="scroll-mt-24"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Terms Used in This Guide</h3>

            <ul className="mb-6 space-y-2">
              <li><strong>Generative engine:</strong> An AI system that synthesizes an answer from multiple sources instead of returning a list of links. ChatGPT, Gemini, Perplexity and Google's AI Overviews and AI Mode are examples.</li>
              <li><strong>Prompt:</strong> A question or request a buyer types into an AI assistant.</li>
              <li><strong>Prompt set:</strong> The fixed list of prompts you run repeatedly to measure your visibility over time.</li>
              <li><strong>Buyer intent:</strong> What a prompt is trying to achieve, such as discovery, comparison, pricing, trust or a specific use case.</li>
              <li><strong>Mention:</strong> Your brand name shows up in an AI answer.</li>
              <li><strong>Recommendation:</strong> The answer goes a step further and steers the buyer toward your brand as a good fit for what they asked.</li>
              <li><strong>Citation:</strong> The answer points to one of your pages as a source, either with a link or in a list of references.</li>
              <li><strong>Share of voice:</strong> Of all the mentions across the brands you track, the portion that is yours.</li>
              <li><strong>Query fan-out:</strong> One question turns into several searches behind the scenes, and the AI combines what comes back.</li>
              <li><strong>Retrieval-augmented generation (RAG):</strong> A method in which the system retrieves documents and the model uses them to write its answer.</li>
              <li><strong>Hallucination:</strong> A plausible-sounding but false statement produced by a model.</li>
              <li><strong>Zero-click search:</strong> A search that ends without the user clicking any result.</li>
            </ul>

            <p className="mb-6">
              More definitions are in the <Link href="/geo-glossary" className="text-blue-600 hover:text-blue-800 underline">GEO Glossary</Link>.
            </p>

            <div id="search-evolution" className="scroll-mt-24"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">From Links to Answers: A Short History</h3>

            <p className="mb-6">
              Search has moved from matching keywords, to ranking pages by authority, to understanding meaning, and now to composing answers. Google's PageRank ranked pages by their links, and the Knowledge Graph and RankBrain pushed search toward entities and intent. Since late 2022, conversational AI has changed what a search result can be, and the pace has not slowed. The timeline marks the milestones that matter most for brand visibility.
            </p>

            <div className="not-prose mb-6 space-y-8 rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide">1998 to 2015</span>
                  <h4 className="m-0 text-base font-semibold text-gray-900">Links and meaning</h4>
                </div>
                <ol className="m-0 grid list-none grid-cols-1 gap-y-6 p-0 sm:grid-cols-3">
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-blue-500"></span>
                    <div className="text-xs font-semibold text-gray-500">1998</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">PageRank</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google ranks pages by the links pointing to them.</p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-blue-500"></span>
                    <div className="text-xs font-semibold text-gray-500">May 2012</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">Knowledge Graph</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google starts modeling things, not strings: real-world entities and how they relate. <a href="https://blog.google/products/search/introducing-knowledge-graph-things-not/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-blue-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-blue-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">Oct 2015</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">RankBrain</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Reported: machine learning helps Google interpret queries it has never seen. <a href="https://thenextweb.com/news/how-google-handles-search-queries-its-never-seen-before" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                </ol>
              </div>
              <div aria-hidden="true" className="!-mb-3 !mt-5 flex justify-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v13M5 12l7 7 7-7" /></svg></span>
              </div>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center rounded-full bg-violet-50 text-violet-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide">2022 to 2023</span>
                  <h4 className="m-0 text-base font-semibold text-gray-900">Conversational AI arrives</h4>
                </div>
                <ol className="m-0 grid list-none grid-cols-1 gap-y-6 p-0 sm:grid-cols-3">
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-violet-500"></span>
                    <div className="text-xs font-semibold text-gray-500">Nov 2022</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">ChatGPT</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">OpenAI introduces ChatGPT, bringing conversational answers to a mass audience. <a href="https://openai.com/index/chatgpt/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-violet-500"></span>
                    <div className="text-xs font-semibold text-gray-500">Dec 2022</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">Perplexity</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Perplexity launches its answer engine.</p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-violet-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-violet-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">Feb 2023</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">AI-powered Bing</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Microsoft launches an AI-powered Bing and Edge browser in limited preview. <a href="https://blogs.microsoft.com/blog/2023/02/07/reinventing-search-with-a-new-ai-powered-microsoft-bing-and-edge-your-copilot-for-the-web/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-violet-500"></span>
                    <div className="text-xs font-semibold text-gray-500">May 2023</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">Search Generative Experience</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google begins testing generative answers in Search Labs. <a href="https://blog.google/products-and-platforms/products/search/generative-ai-search/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-violet-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-violet-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">Nov 2023</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">The GEO paper</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">The paper that formalized GEO is posted on arXiv. It is later accepted to KDD 2024. <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                </ol>
              </div>
              <div aria-hidden="true" className="!-mb-3 !mt-5 flex justify-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v13M5 12l7 7 7-7" /></svg></span>
              </div>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide">2024 to 2025</span>
                  <h4 className="m-0 text-base font-semibold text-gray-900">AI answers go mainstream</h4>
                </div>
                <ol className="m-0 grid list-none grid-cols-1 gap-y-6 p-0 sm:grid-cols-2">
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-emerald-500"></span>
                    <div className="text-xs font-semibold text-gray-500">May 2024</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">AI Overviews</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google begins rolling out AI Overviews to everyone in the U.S. <a href="https://blog.google/products/search/generative-ai-google-search-may-2024/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-emerald-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-emerald-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">Oct 2024</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">ChatGPT search</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">OpenAI launches ChatGPT search for paid users. All logged-in users follow in December 2024 and everyone in February 2025. <a href="https://openai.com/index/introducing-chatgpt-search/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-emerald-500"></span>
                    <div className="text-xs font-semibold text-gray-500">Mar 2025</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">AI Mode in Labs</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google introduces AI Mode as an experiment in Labs. <a href="https://blog.google/products-and-platforms/products/search/ai-mode-search/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-emerald-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-emerald-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">May 2025</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">AI Mode for U.S. users</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Google rolls out AI Mode to everyone in the U.S., with no Labs sign-up. <a href="https://blog.google/products/search/google-search-ai-mode-update/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                </ol>
              </div>
              <div aria-hidden="true" className="!-mb-3 !mt-5 flex justify-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v13M5 12l7 7 7-7" /></svg></span>
              </div>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide">2026</span>
                  <h4 className="m-0 text-base font-semibold text-gray-900">Ads and a redesigned search box</h4>
                </div>
                <ol className="m-0 grid list-none grid-cols-1 gap-y-6 p-0 sm:grid-cols-2">
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-amber-500"></span>
                    <div className="text-xs font-semibold text-gray-500">Jan 2026</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">Ads in ChatGPT</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">OpenAI announces ad tests for Free and Go users in the U.S., and says ads do not influence the answers. <a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                  <li className="relative m-0 pr-4 pt-5">
                    <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-gray-200"></span>
                    <span aria-hidden="true" className="absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-white bg-amber-500"></span>
                    <span aria-hidden="true" className="absolute right-0 top-0 hidden -translate-y-1/2 bg-white pl-0.5 text-amber-500 sm:block"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></span>
                    <div className="text-xs font-semibold text-gray-500">May 2026</div>
                    <div className="text-base font-semibold leading-snug text-gray-900">Google I/O 2026</div>
                    <p className="m-0 mt-1 text-sm leading-snug text-gray-600">Gemini 3.5 Flash becomes the default in AI Mode, a redesigned Search box starts rolling out, and AI Overviews can lead into AI Mode. <a href="https://blog.google/products-and-platforms/products/search/search-io-2026/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-medium text-blue-600 hover:underline">Source</a></p>
                  </li>
                </ol>
              </div>
            </div>

            <p className="mb-6">
              For marketers the practical change is that visibility now includes being named, recommended and cited inside an answer, not only being ranked as a link. That is the gap GEO addresses. For the adoption and click data behind these shifts, see <a href="#why-geo-matters" className="text-blue-600 hover:text-blue-800 underline">Why Does GEO Matter for B2B SaaS?</a>
            </p>
          </section>
          {/* Section 7: GEO vs SEO vs AEO */}
          <section id="geo-vs-seo" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">GEO vs SEO vs AEO: How They Differ and Where They Overlap</h2>

            <p className="mb-6">
              SEO, AEO and GEO share a goal, being found, but they optimize for different outcomes. The table summarizes the differences, and the points beneath it explain how to treat them together.
            </p>

            <OverlapDiagram />

            <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
              <table className="min-w-full text-sm text-left">
                <caption className="sr-only">Comparison of SEO, AEO and GEO</caption>
                <thead className="bg-gray-50"><tr><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200"></th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">SEO</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">AEO</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">GEO</th></tr></thead>
                <tbody>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Goal</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Rank pages in search results</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Be selected as the direct answer, for example in featured snippets, voice assistants and answer engines</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Be mentioned, recommended and cited inside AI-generated answers</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Where you appear</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Search results pages</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Answer boxes, voice assistants and answer engines</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">ChatGPT, Google AI Overviews and AI Mode, Perplexity, Gemini and other assistants</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Main signals</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Keywords, backlinks, authority, technical health</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Concise, structured answers and clear entities</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Extractable passages, third-party corroboration, consistent brand facts, presence in the sources engines consult</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Typical metrics</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Impressions, clicks, rankings, conversions</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Answer or snippet presence</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Mention rate, recommendation rate, citation rate, share of voice, AI referral traffic</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-6 text-sm text-gray-600">
              AEO (answer engine optimization) is an older and broader term, and teams use it in different ways. Many now use AEO and GEO interchangeably. This guide uses GEO for optimizing how generative AI answers describe and cite your brand.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Complementary Roles</h3>

            <p className="mb-6">
              SEO and GEO are not mutually exclusive. Pages that rank well are easier for retrieval systems that rely on search indexes to find, but ranking alone does not decide which sources an AI answer cites. Ahrefs analyzed 15,000 prompts and found that only about 12% of the links cited by ChatGPT, Gemini and Copilot appeared in Google's top 10 for the same prompt, while Perplexity was closer to search rankings at 28.6% (<a href="https://ahrefs.com/blog/ai-search-overlap/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).
            </p>

            <p className="mb-6">
              Accessible site architecture helps both search crawlers and AI systems reach your content, and structured data helps machines interpret it, although it does not guarantee citation.
            </p>

            <p className="mb-6">
              For B2B marketers, the key is to identify where the strategies overlap and to build content that serves both human readers and AI summarization. For the specific writing and structuring techniques that make content extractable, see <Link href="/ai-content-guide" className="text-blue-600 hover:text-blue-800 underline">How to Write Content That AI Actually Cites</Link>. If you only track SEO metrics you may conclude that some content is underperforming, so add GEO metrics to see how your brand is described in AI answers.
            </p>
          </section>

          {/* Section 4: Why GEO Matters for B2B SaaS */}
          <section id="why-geo-matters" className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Does GEO Matter for B2B SaaS?</h2>

            <p className="mb-6">
              Large language models are now mainstream research tools. For B2B SaaS companies the stakes are especially high because purchase cycles often involve complex questions and peer recommendations. The evidence below comes from named research, with dates and sample sizes where the publishers share them.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Assistants Are Part of How B2B Software Gets Bought</h3>

            <p className="mb-6">
              OpenAI announced that ChatGPT reached 900 million weekly active users in February 2026 (<a href="https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). More relevant to B2B is what buyers say about their own habits. G2's 2026 AI Search Insight Report, based on a March 2026 survey of more than 1,000 B2B software buyers, found that 51% start their research with an AI chatbot more often than with Google, and that 71% rely on AI chatbots somewhere in their software research. 80% still use Google somewhere in the journey (<a href="https://learn.g2.com/g2-2026-ai-search-insight-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). Buyers are adding AI to their research, not abandoning search.
            </p>

            <RingChart
              title="How B2B software buyers use AI chatbots and Google"
              caption="Share of buyers surveyed, March 2026 (more than 1,000 respondents). The shares overlap, because buyers use both."
              rows={[
                { label: 'Use AI chatbots somewhere in their software research', fraction: 0.71, big: '71%' },
                { label: 'Start research with an AI chatbot more often than with Google', fraction: 0.51, big: '51%' },
                { label: 'Still use Google somewhere in the journey', fraction: 0.8, big: '80%', color: '#9ca3af' },
              ]}
              valueLabel="Share of buyers"
              source="G2, The Answer Economy: 2026 AI Search Insight Report"
              sourceHref="https://learn.g2.com/g2-2026-ai-search-insight-report"
            />

            <div id="zero-click-search" className="scroll-mt-24"></div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Fewer Clicks Where AI Summaries Appear</h3>

            <p className="mb-6">
              Zero click searches, which end without the user clicking any result, were already common before AI summaries. SparkToro's 2024 clickstream study found that 58.5% of US and 59.7% of EU Google searches ended without a click to the open web (<a href="https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>), and its 2026 update reported that fewer than one in three Google searches in the US still send a click to the open web (<a href="https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).
            </p>

            <p className="mb-6">
              AI summaries add to the effect. Pew Research Center tracked the browsing of 900 US adults in March 2025 and found that people who saw an AI summary clicked a traditional result link in 8% of visits, compared with 15% of visits when no summary appeared (<a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). Ahrefs reported that, for the top-ranking page, an AI Overview correlates with a 58% lower average click-through rate, based on 300,000 keywords compared between December 2023 and December 2025 (<a href="https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). Both findings are observational, so they show an association and not proof that the summaries caused the drop.
            </p>

            <BarChart
              title="Share of Google visits that included a click on a traditional result link"
              caption="Pew Research Center, 900 US adults, March 2025"
              rows={[
                { label: 'Visits where an AI summary appeared', value: 8 },
                { label: 'Visits with no AI summary', value: 15, highlight: false },
              ]}
              valueLabel="Share of visits with a click"
              source="Pew Research Center, July 2025"
              sourceHref="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/"
            />

            <p className="mb-6">
              For content marketers used to measuring success in clicks, this is a major wake up call: visibility inside the answer matters even when the click never happens.
            </p>

            <p className="mb-6">
              How often Google shows an AI Overview depends on who measures it. BrightEdge tracked AI Overviews on about 48% of its keyword set in February 2026 (<a href="https://brightedge.com/resources/weekly-ai-search-insights/ai-overviews-one-year-presence-size-citing" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>), and Search Engine Journal reported BrightEdge data showing B2B tech rising from 36% to 82% of tracked queries between May and December 2025 (<a href="https://www.searchenginejournal.com/google-ai-overviews-surges-across-9-industries/568448/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). Pew Research Center, using the browsing of 900 US adults, found that 18% of Google searches produced an AI summary in March 2025. The numbers differ because the samples and methods differ, so treat any single figure as a snapshot.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">What Zero Click Means for B2B Measurement</h3>

            <p className="mb-6">
              B2B research is full of informational questions, such as a product manager asking "What are the key features to look for in customer support software?" If an AI summary lists features and tools, the searcher may never click through to a vendor page. That does not make vendor content irrelevant, because the answer may have been drawn from vendor sites, but the traffic never reaches the source and your brand stays invisible unless it is named in the summary.
            </p>

            <p className="mb-6">
              As a result, organic traffic and bounce rate capture less of the story. You might see stable or declining traffic even while your content is used more often in answers, which can lead you to cut content that works or keep investing in pages that attract clicks but never influence AI answers. For the tactical side on Google, our guide <a href="https://blog.georankers.ai/how-to-optimize-content-for-ai-overviews-aio-in-2026/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How to Optimize Content for Google AI Overviews in 2026</a> walks through it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">The B2B Buyer Journey Is Changing</h3>

            <p className="mb-6">
              B2B deals take a long time and involve several people, each doing their own homework. They read reviews, ask peers and often lean on influencers.
            </p>

            <p className="mb-6">
              AI assistants now sit inside that process. Picture a head of operations typing into ChatGPT: "What are the best SaaS tools for automated contract management?"
            </p>

            <p className="mb-6">
              If the assistant names competitors but not your platform, you lose mindshare before the buyer even visits your site. As AI assistants appear in more of the tools buyers already use, more of the top of the funnel will be shaped by what those assistants say. Our post on <a href="https://blog.georankers.ai/how-ai-recommends-software/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">how AI recommends software</a> looks at why evaluation questions now matter more than research questions for SaaS brands.
            </p>

            <p className="mb-6">
              Taken together these trends make a compelling case for GEO. It is not just about capturing incremental traffic - it is about ensuring that your brand is part of the conversation where decisions begin.
            </p>
          </section>

          {/* CTA: end of Part 1 */}
          <GuideCta
            icon={Search}
            eyebrow="Free tool"
            title="See how your brand appears in"
            highlight="AI answers"
            body="Run an instant AI Brand Snapshot to check how ChatGPT, Google AI Search and Perplexity describe your brand today."
            href="/free-geo-tools/brand-visibility"
            label="Try AI Brand Snapshot"
            note="Free, no account needed"
          />

          {/* Section 5: How Generative Engines Work */}
          <section id="how-engines-work" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How Do Generative Engines Work?</h2>

            <p className="mb-6">
              To optimize for generative engines you need to understand how they construct answers. While proprietary models like those from OpenAI and Google do not disclose all details, we can outline the common architecture and behaviors. This knowledge informs everything that follows in the guide.
            </p>

            <StepFlow
              label="How a generative engine builds an answer"
              steps={[
                { title: 'A buyer asks', body: 'A question in ChatGPT, Google AI Search or Perplexity, such as which tool fits a need.' },
                { title: 'The engine picks a route', body: 'It answers from what the model learned in training, or searches the web first.', tag: 'Memory route: slow, indirect influence' },
                { title: 'One question fans out', body: 'On the search route, the engine may run several related searches, not just one.', tag: 'Your pages and third-party sources compete here' },
                { title: 'Passages are retrieved', body: 'Relevant documents are found and the most useful passages are selected.' },
                { title: 'The answer is written', body: 'The model composes a reply and may cite the sources it used.', tag: 'Mentions, recommendations and citations are decided here' },
              ]}
              note="The path from question to answer. The sections below explain each stage and what it means for you."
            />

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Training and Fine Tuning</h3>

            <p className="mb-6">
              Large language models (LLMs) are trained on massive corpora of text - books, articles, websites, forums and more. Training gives a model broad background knowledge, but that knowledge stops at a training cutoff. To stay current, providers combine training with fine tuning (where a model is further trained on a specific domain) and with retrieval augmentation (where a model fetches recent documents during inference).
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Answering From Memory Versus Searching the Web</h3>

            <p className="mb-6">
              Not every answer is built the same way. Within a single assistant, the system decides question by question whether to answer from what the model learned in training or to run web searches first.
            </p>

            <p className="mb-6">
              ChatGPT search is available on the Free plan as well as paid plans, and people who are not signed in can use it too, subject to usage limits (<a href="https://help.openai.com/en/articles/9237897-chatgpt-search" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">OpenAI Help Center</a>). Gemini and Perplexity also retrieve live results. So the old split between static free tools and search augmented paid tools no longer describes the market.
            </p>

            <p className="mb-6">
              What still matters is which route a given answer takes. When an answer comes from training alone, your influence is indirect and slow: it depends on the content and mentions that exist about your brand over time. When it comes from live retrieval, your visible pages and the third-party sources the engine consults can matter right away.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Retrieval-Augmented Generation (RAG)</h3>

            <p className="mb-6">
              When ChatGPT, Gemini or Perplexity search the web to answer a question, they use a retrieval augmented generation (RAG) approach. The system performs three steps:
            </p>
            <ol className="mb-6 space-y-2 ml-6">
              <li>It retrieves relevant documents from a search index or database;</li>
              <li>It selects the most useful passages; and</li>
              <li>It feeds these passages to the language model, which uses them to generate a response.</li>
            </ol>

            <p className="mb-6">
              This process combines the general knowledge of the base model with up to date information. It is crucial because it determines which sources get cited in the final answer. If your content is not present in the retrieval step, the model will not mention you regardless of your SEO ranking.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Query Fan-Out: One Question Becomes Several Searches</h3>

            <p className="mb-6">
              Many AI answers are not built from a single search. Google's Search documentation defines query fan-out as "a set of concurrent, related queries generated by the model" that fetch additional results for generative AI features in Search such as AI Overviews and AI Mode (<a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). A buyer asking about contract management software, for example, can be expanded into sub-questions about pricing, integrations, security and alternatives.
            </p>

            <p className="mb-6">
              The implication is that a page does not only need to rank for the exact question a buyer types. It needs to answer the sub-questions the engine is likely to ask. Google cautions against creating a separate page for every variation of a query, so cover related sub-questions within comprehensive pages. Mapping those sub-questions into a content plan is the approach covered in our <a href="https://blog.georankers.ai/query-fan-out-saas/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">query fan-out guide for SaaS</a>.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">What Engines Tend to Cite</h3>

            <p className="mb-6">
              Research on citation behavior is still young, and findings differ by engine, sample and date, so read these as directional patterns and not rules.
            </p>

            <ul className="mb-6 space-y-2">
              <li><strong>Brand-owned sites matter, especially for Gemini:</strong> Yext's analysis of more than 6.8 million citations found that 52.15% of Gemini citations came from brand-owned websites (<a href="https://www.yext.com/blog/ai-visibility-in-2025-how-gemini-chatgpt-perplexity-cite-brands" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
              <li><strong>Communities and review sites are heavily cited:</strong> Ahrefs' tracker of Perplexity's most-cited domains (November 2026) lists Reddit first, with 24.6% of citations among the top 50 sources (<a href="https://ahrefs.com/blog/most-cited-domains-perplexity/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
              <li><strong>Authority correlates with citations:</strong> SE Ranking's study of 129,000 domains found that ChatGPT citations rise with the number of referring domains, from about 1.6 to 1.8 citations per domain for sites with up to 2,500 referring domains to 8.4 for sites with more than 350,000. This is a correlation, not a guaranteed lever (<a href="https://seranking.com/blog/how-to-optimize-for-chatgpt/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
              <li><strong>Citations do not simply copy search rankings:</strong> Ranking well on Google and being cited by an AI engine are only loosely linked. The Ahrefs overlap figures in the GEO vs SEO section show the gap, and Perplexity is the engine closest to search rankings (<a href="https://ahrefs.com/blog/ai-search-overlap/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
              <li><strong>Freshness helps, but it is one factor among many:</strong> Ahrefs' analysis of nearly 17 million citations found AI-cited URLs were 25.7% newer on average than organic results, and cautioned that Google is the least influenced by freshness (<a href="https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
              <li><strong>A few outlets dominate news citations:</strong> A July 2025 study of more than 24,000 conversations and 65,000 responses found that news made up only about 9% of citations. Those news citations clustered around a small group of outlets, and that group skewed toward liberal-leaning outlets (<a href="https://arxiv.org/abs/2507.05301" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>).</li>
            </ul>

            <p className="mb-6">
              The pattern is that engines draw on a mix of your own site, third-party communities and reviews, and pages with strong authority, and they do not simply follow search rankings. That is why GEO combines on-site work with presence elsewhere.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Accuracy, Hallucinations and Context Windows</h3>

            <p className="mb-6">
              Generated answers are not always right. A 2025 paper on retrieval augmented generation, CiteFix, notes that industry studies report citation accuracy of only about 74% for popular generative search engines (<a href="https://arxiv.org/abs/2504.15629" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>). Inaccurate citations can misattribute your content or fail to represent your position. The authors also tested a fix: their post-processing method made their own RAG system 15.46% more accurate, in relative terms.
            </p>

            <p className="mb-6">
              Models also make things up. A hallucination is an answer that sounds right and is false. It tends to happen when the model has too little context, or when the error was already in its training data. Context windows add another limit: a model can only read so much text at once, so a long document may get summarized with details missing.
            </p>

            <p className="mb-6">
              So put the important facts early and say them plainly. If a key fact sits deep in a page, or is spread across several posts, the model may never see it. That is also why you should keep checking how engines describe your brand, and correct it when they get it wrong.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">What This Means for Optimization</h3>

            <p className="mb-6">
              Understanding these mechanics helps you see why GEO requires a broader perspective than SEO. You are not just optimizing for a crawler - you are influencing both the training data that shapes a model's knowledge and the retrieval mechanisms that supply fresh information at inference time. The five components in the next section follow directly from this.
            </p>
          </section>

          {/* Section 3: Key Components of GEO */}
          <section id="key-components" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Components of GEO</h2>

            <p className="mb-6">
              Five components make a brand easy for AI systems to find, understand and trust, and each follows from how engines choose sources. The how-to for each is in <a href="#best-practices" className="text-blue-600 hover:text-blue-800 underline">Best Practices</a>, and the <a href="#audit-strategy" className="text-blue-600 hover:text-blue-800 underline">30-day plan</a> shows when to do what. Our post on the <a href="https://blog.georankers.ai/building-blocks-of-generative-engine-optimization/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">building blocks of generative engine optimization</a> covers the same ground from another angle.
            </p>

            <GeoVideo />

            <LeverMap />

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Verifiable Statements and Statistics</h3>
            <p className="mb-6">
              AI models value information they can corroborate. Clear data points, quotes and statistics attributed to credible third parties make your content a stronger candidate for citation. For example, when you state that 51% of B2B software buyers start research with an AI chatbot, name and link <a href="https://learn.g2.com/g2-2026-ai-search-insight-report" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">G2's 2026 AI Search Insight Report</a> so that readers, and the systems that retrieve your page, can verify the claim.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Third-Party and Multi-Channel Presence</h3>
            <p className="mb-6">
              Generative engines do not rely on your site alone. They pull from discussion forums, Q and A communities, review aggregators, news sites and research papers, as the evidence above shows. Each independent mention of your brand in those places becomes a breadcrumb that a model can follow.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Structured and Accessible Content</h3>
            <p className="mb-6">
              Clear section headings, bullet points and FAQs help retrieval systems find relevant snippets, and schema markup helps machines interpret your pages. Schema supports understanding rather than guaranteeing citation: Google's documentation says structured data is not required for its generative AI features in Search (<a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Source</a>; see also our <a href="https://blog.georankers.ai/does-schema-markup-help-ai-search-visibility/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">review of the evidence on schema and AI search</a>). Avoid putting core content behind paywalls without an accessible summary; models cannot cite what they cannot reach.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Consistent Messaging</h3>
            <p className="mb-6">
              Describe your product in consistent language across blog posts, case studies, press releases and documentation, and summarize your value proposition in a sentence or two at the top of each piece. If your messaging varies widely, an AI system may misinterpret or omit it.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Measurement and Feedback Loops</h3>
            <p className="mb-6">
              Test AI assistants regularly with a fixed set of prompts, and repeat each test, because answers vary from run to run. The metrics are defined in <a href="#measuring-success" className="text-blue-600 hover:text-blue-800 underline">Measuring Success</a>.
            </p>

            <p className="border-l-4 border-blue-500 pl-4 text-lg font-medium text-gray-900 mb-6">
              GEO does not replace SEO; it expands the field of play. By understanding both, you can position your brand to succeed in the dual worlds of generative and traditional search.
            </p>
          </section>

          {/* Section 12: Step by Step GEO Audit and 30-Day Action Plan */}
          <section id="audit-strategy" className="mb-12">
            <div className="not-prose mb-8 flex items-start gap-4 border-t border-gray-200 pt-8">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">2</span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">Part 2</div>
                <div className="text-lg font-semibold text-gray-900">Put It Into Practice</div>
                <p className="m-0 text-sm text-gray-500">A 30-day plan, a page-level checklist and the practices behind them.</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Step by Step GEO Audit and 30-Day Action Plan</h2>

            <p className="mb-6">
              This plan turns the guide into four weeks of work: a baseline, a diagnosis, a round of priority fixes and a first measured comparison. It does not promise that visibility will improve within 30 days. AI answers vary from run to run and some changes take longer to show up, so treat the month as one complete, measured cycle. Terms such as mention, recommendation and citation are defined in <a href="#geo-terms" className="text-blue-600 hover:text-blue-800 underline">What Exactly Is GEO?</a>.
            </p>

            <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
              <table className="min-w-full text-sm text-left">
                <caption className="sr-only">30-day GEO implementation plan</caption>
                <thead className="bg-gray-50"><tr><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Timeline</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Focus</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Steps</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Deliverable</th></tr></thead>
                <tbody>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Week 1</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Establish your AI visibility baseline</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Steps 1 and 2</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Buyer prompts, model-wise visibility and competitive benchmarks.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Week 2</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Diagnose visibility gaps</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Step 3</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">A list of missing content, technical barriers and inaccurate product descriptions.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Week 3</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Execute priority improvements</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Steps 4 and 5</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Updated pages, new buyer-focused content and a first round of community and review-site work.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Week 4</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Measure and refine</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Step 7</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Mentions, recommendations, citations and referral traffic compared against your baseline.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">After day 30</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Compound the work</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Steps 6 and 8</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Original research and a regular re-test cadence.</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">An Example Prompt Set</h3>

            <p className="mb-6">
              Step 1 starts with a prompt set. This example is for a fictional contract management product, "Acme Contracts", grouped by buyer intent. Replace it with your own brand, category and competitors.
            </p>

            <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
              <table className="min-w-full text-sm text-left">
                <caption className="sr-only">Example prompt set grouped by buyer intent</caption>
                <thead className="bg-gray-50"><tr><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Buyer intent</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Example prompts</th></tr></thead>
                <tbody>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Discovery</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">What are the best SaaS tools for automated contract management? How do mid-sized SaaS companies manage contract renewals?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Comparison</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Acme Contracts vs [competitor]: which is better for a 200-person company? What are the best alternatives to [competitor] for contract management?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Pricing</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">How much does contract management software cost for a mid-sized team? Does Acme Contracts charge per seat?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Trust</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Is Acme Contracts secure and SOC 2 compliant? What do customers say about Acme Contracts?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Use case</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Which contract management tool integrates with Salesforce and DocuSign? What is the best contract software for procurement teams?</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">The Eight Steps</h3>

            <ol className="mb-6 space-y-5 ml-6">
              <li>
                <strong>Define Your Audience and Questions:</strong> Identify the personas you target (e.g., CTOs, product managers, growth marketers) and the questions they might ask an AI assistant. Include both problem oriented and solution oriented queries, and group them by buyer intent: discovery, comparison, pricing, trust and use case. A set of 20 to 50 prompts is a practical starting size.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/prompt-clusters-vs-keywords-ai-visibility-tracking/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Prompt Clusters vs. Keywords</a>.</span>
              </li>
              <li>
                <strong>Perform Baseline Testing:</strong> Ask each prompt on every engine you care about. Record whether your brand is mentioned, whether it is recommended, whether it is cited, how it is described and which competitors appear (the <a href="#measuring-success" className="text-blue-600 hover:text-blue-800 underline">metrics are defined below</a>). Repeat each prompt at least three times and note your country and language settings, because answers vary from run to run. Track the results in a spreadsheet. A manual test works for a small prompt set; beyond roughly a dozen prompts, a platform such as GeoRankers can run them on a schedule across ChatGPT, Google AI Search and Perplexity.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/how-to-run-ai-visibility-audit/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How to Run Your First AI Visibility Audit Without a Platform</a>, <a href="https://blog.georankers.ai/geo-audit-framework-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">The GEO Audit</a>, or start with the free <Link href="/free-geo-tools/brand-visibility" className="text-blue-600 hover:text-blue-800 underline">AI Brand Snapshot</Link>.</span>
              </li>
              <li>
                <strong>Analyze Sources and Gaps:</strong> For each query, identify the domains that are cited. Note patterns: Are forums dominating? Are there specific blogs or review sites that appear frequently? Determine which of these sources you can influence directly (e.g., by contributing content) or indirectly (e.g., by encouraging customer reviews). Also look for technical barriers that stop engines reading your pages and for inaccurate descriptions of your product.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/ai-search-content-gaps/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Find AI Search Content Gaps Using Competitor Citations</a> and <a href="https://blog.georankers.ai/review-sites-for-ai-visibility/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Which Review Sites Matter for AI Visibility</a>.</span>
              </li>
              <li>
                <strong>Enhance Your Content:</strong> Review your existing pages and decide for each whether to update, merge or create. Add clear summaries at the top, include citations to reputable research, develop an FAQ section and keep product names and descriptors consistent. The page-type checklist in <a href="#best-practices" className="text-blue-600 hover:text-blue-800 underline">Best Practices</a> shows what to check on each page. Add schema markup where it fits, as an aid to machine understanding and not a citation guarantee.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/content-refresh-for-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How to Refresh Existing Content for AI Search</a>, <a href="https://blog.georankers.ai/what-makes-content-ai-citation-ready/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">What Makes Content AI Citation Ready</a> and the free <Link href="/free-geo-tools/geo-audit" className="text-blue-600 hover:text-blue-800 underline">GEO Content Audit</Link>.</span>
              </li>
              <li>
                <strong>Engage in Communities:</strong> Find out which forums and review sites the engines keep citing for your category, then show up there. Answer questions properly, without a pitch. Ask happy customers to share what they actually use you for. AMAs (ask me anything sessions) and community sponsorships can help too, but only once the basics are in place.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/how-communities-shape-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How Communities Shape AI Search</a>.</span>
              </li>
              <li>
                <strong>Publish Original Research:</strong> Run a survey, or dig into your own anonymized customer data, and publish what you find. Reports like that get cited by others. Put them under a license that lets models use them, and promote them where your buyers already read, such as industry newsletters and LinkedIn.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: our own <a href="https://blog.georankers.ai/ai-visibility-trends-report/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">AI Visibility Trends Report</a>, an example of a small original data study that labels its figures as directional.</span>
              </li>
              <li>
                <strong>Monitor and Measure:</strong> Re-run the same prompt set with the same settings after your changes, at least three times per session. Track mentions, recommendations, citations and sentiment, and compare them with your baseline. Judge a change against the normal run-to-run variation before calling it a win, and share the insights with internal stakeholders.
                <span className="block mt-2 text-sm leading-6 text-gray-600">Go deeper: <a href="https://blog.georankers.ai/how-to-measure-geo-results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How to Test Whether Your AI Search Optimization Is Working</a>.</span>
              </li>
              <li>
                <strong>Iterate and Innovate:</strong> GEO is a moving target. As models change and new platforms emerge, adapt your tactics and re-test on a regular cadence. Stay informed about new citation studies and retrieval research, and work with product and engineering teams where it helps.
              </li>
            </ol>
          </section>

          {/* CTA: end of audit and plan */}
          <GuideCta
            icon={Search}
            eyebrow="Free tool"
            title="Not sure which prompts to track? Find your"
            highlight="AI query opportunities"
            body="See which AI search queries your brand should appear in, where competitors are winning and which gaps are easiest to close."
            href="/free-geo-tools/visibility-score"
            label="Find my opportunities"
            note="Free, no account needed"
          />

          {/* Section 8: Best Practices for GEO */}
          <section id="best-practices" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Best Practices for GEO in B2B and SaaS Markets</h2>
            
            <p className="mb-6">
              There is no one size fits all formula for GEO because different AI systems and audiences behave differently. However, research and practitioner experience point to a set of practices that can significantly improve your visibility in generative search.
            </p>

            <p className="mb-6">
              Below are detailed guidelines tailored for B2B SaaS organizations:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">A GEO Checklist by Page Type</h3>

            <p className="mb-6">
              Most B2B SaaS sites have the same handful of page types, and each one answers a different buyer question. Use this checklist to review them one by one. You can also run any page through our free <Link href="/free-geo-tools/geo-audit" className="text-blue-600 hover:text-blue-800 underline">GEO Content Audit</Link> for a prioritized list of fixes.
            </p>

            <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
              <table className="min-w-full text-sm text-left">
                <caption className="sr-only">GEO checklist by page type for B2B SaaS websites</caption>
                <thead className="bg-gray-50"><tr><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Page type</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">What to optimize</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">What to check</th></tr></thead>
                <tbody>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Homepage</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Clear product category, target audience and differentiation.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Does the first screen state in plain text what the product is, who it is for and what makes it different?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Feature pages</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Specific capabilities, problems solved and supporting evidence.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Can each capability be quoted as a self-contained sentence, backed by proof such as numbers, screenshots or documentation?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Pricing pages</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Accessible pricing, billing terms and plan comparisons.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Are plan prices, billing period, limits and add-ons stated in plain HTML? See <a href="https://blog.georankers.ai/pricing-page-ai-search-optimization/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">how to optimize a SaaS pricing page for AI search</a>, or our own <Link href="/pricing" className="text-blue-600 hover:text-blue-800 underline">pricing page</Link> as an example.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Alternatives pages</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Balanced comparisons, buyer fit and verified product information.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Is every competitor fact traceable to that vendor's own pages, dated and paired with who each option suits? See <a href="https://blog.georankers.ai/saas-alternative-pages-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">alternatives pages that AI search cites</a>, or browse our own <Link href="/alternatives" className="text-blue-600 hover:text-blue-800 underline">alternatives pages</Link> as examples.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Product documentation</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Public answers to integrations, capabilities and implementation questions.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Is it publicly accessible, with one clear question per page or section?</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Blog and guides</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Original insights, clear explanations and comprehensive buyer-question coverage.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Does it open with a definition or summary, name a source for every statistic and cover the related sub-questions? See the <a href="https://blog.georankers.ai/query-fan-out-saas/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">query fan-out guide</a>.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Case studies</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Specific customer problems, implementation details and measurable outcomes.</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Does it state the customer, the problem, what changed and the result with its timeframe and method?</td></tr>
                </tbody>
              </table>
            </div>

            <p className="mb-6 text-sm text-gray-600">
              Want to work through it in a spreadsheet? <a href="/geo-page-type-checklist.csv" download className="text-blue-600 hover:text-blue-800 underline">Download the page-type checklist as a CSV file</a>.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Develop Authoritative Content With Verifiable Data</h3>

            <p className="mb-6">
              Generative models favor content that contains facts they can corroborate. When you publish a blog post, white paper or case study, include data points and statistics from reputable sources. For example, if you cite <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Pew Research Center's study</a> showing that people who saw an AI summary clicked a result link in 8% of visits versus 15% without one, link to it so readers and AI systems can check the claim.
            </p>

            <p className="mb-6">
              Use footnotes, hyperlinks or parenthetical citations to attribute your sources. Even where an AI answer does not carry your hyperlinks forward, clear attribution makes your claims easier to verify and to quote accurately.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Create Summaries and FAQs for Easy Quoting</h3>

            <p className="mb-6">
              Engines draw heavily on the start of a page, so put the most quotable material first. At the top of a resource page or blog post, write a short summary of your product, the problem it solves and the solution it offers. For example: "Acme Analytics is a cloud-based platform that automates contract management for mid-sized SaaS companies." If a model reads the page, it will find a clear sentence to quote.
            </p>

            <p className="mb-6">
              Also add a FAQ section that answers common questions in plain language. Question and answer pairs mirror the way buyers ask AI assistants for help, so they are easy for a system to extract.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Structured Data and Open Formats</h3>

            <p className="mb-6">
              Use schema markup to give machines structured information about your business and product. It supports understanding but does not guarantee that a page will be cited:
            </p>
            <ul className="mb-6 space-y-2">
              <li>Use Product schema for prices, features and reviews.</li>
              <li>Use FAQ schema to group questions and answers.</li>
              <li>Provide a sitemap that lists all the important pages.</li>
              <li>Use readable formats such as HTML, and do not embed important text inside images.</li>
            </ul>

            <p className="mb-6">
              Above all, do not put important product information behind sign-up walls. If you must gate content, include a summary that covers the basics.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Build Presence in Communities and Review Sites</h3>

            <p className="mb-6">
              Reddit, Hacker News, Stack Overflow, Quora, G2 and Capterra often appear in AI citations, as the evidence above shows. Invite your marketing, engineering, product and customer success teams to join relevant conversations. Be honest about who you work for, and promote your solution only where it directly answers the question.
            </p>

            <p className="mb-6">
              Thank customers who write about your product and ask permission to share their feedback. Over time you build a body of independent endorsements that models can see. Ask satisfied customers to leave detailed reviews on G2, Capterra or other relevant platforms, describing specific use cases, and respond constructively to negative reviews. For a deeper look, see <a href="https://blog.georankers.ai/how-communities-shape-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">How Communities Shape AI Search</a>.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Publish Research and Thought Leadership</h3>

            <p className="mb-6">
              B2B buyers respect original research. Publish benchmark reports, industry surveys or data studies, make your methodology clear and cite your sources. When other sites reference your research you gain backlinks and citations, and AI systems gain a primary source to cite. State the limits of your data, and present small samples as directional.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Align Messaging Across Channels</h3>

            <p className="mb-6">
              People and machines both get confused by inconsistency. If your homepage calls your product "sales automation software", a press release calls it a "revenue platform" and your documentation calls it a "CRM add-on", an AI system may not connect the pieces. Describe your product the same way on your website, social posts, press releases and documentation, and keep a short list of preferred terms that everyone who writes about the product can use.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Monitor AI Answers and Document Citations</h3>

            <p className="mb-6">
              Make a list of questions potential customers might ask at different points in the funnel, then ask ChatGPT, Google AI Search and Perplexity those questions. Track when and where your brand is mentioned, which sources are used, and how things change over time. Celebrate new appearances, but also check whether the description of your product is correct and consistent with your positioning. These observations improve your content strategy.
            </p>

            <p className="mb-6">
              Beyond roughly a dozen prompts, tracking by hand stops being practical. <Link href="/features" className="text-blue-600 hover:text-blue-800 underline">GeoRankers</Link> runs your prompt set on a weekly schedule across ChatGPT, Google AI Search and Perplexity, with on-demand runs when you want a fresh read, and reports how often you are mentioned, recommended and cited.
            </p>
          </section>

          {/* Section 13: Organizational Impact */}
          <section id="organizational-impact" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Organizational Impact: Building a GEO Ready Team</h2>

            <p className="mb-6">
              GEO is not a job for the marketing team alone. Content, SEO, community, data, product and legal all touch it. You do not need six new hires, though. Start with one or two of these roles and add more as the program grows:
            </p>

            <ul className="mb-6 space-y-2">
              <li><strong>Content Strategist:</strong> Plans the narratives and key topics, and makes sure every piece carries verifiable data.</li>
              <li><strong>SEO Specialist:</strong> Owns the technical basics, so pages stay crawlable and cleanly structured.</li>
              <li><strong>Community Manager:</strong> Lives in the forums and review sites your buyers use, answers people directly and tells the team when sentiment shifts.</li>
              <li><strong>Data Analyst:</strong> Runs the prompt set on schedule, keeps the dashboard trustworthy and spots patterns the rest of the team would miss.</li>
              <li><strong>Product Marketer:</strong> Keeps the product description the same everywhere, and checks that each launch ships with content ready for GEO.</li>
              <li><strong>Legal and Compliance Advisor:</strong> Checks content licensing and keeps an eye on new AI regulation.</li>
            </ul>
          </section>

          {/* Section: First-party data */}
          <section id="our-data" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What Our AI Search Visibility Data Reveals About GEO</h2>

            <p className="mb-6">
              We analyzed 670 prompt and engine responses across 390 prompts, collected in GeoRankers tracking runs between August 1 and October 7, 2026. The data covers three anonymized brands tracked on Google AI Search, ChatGPT and Perplexity: a marketing automation platform, an online learning provider and an early stage AI visibility tool. The sample is small and two of the three brands were tracked on a single engine, so treat every figure below as directional, not as a benchmark of B2B SaaS. The{' '}
              <a href="https://blog.georankers.ai/ai-visibility-trends-report/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">full report</a>{' '}
              explains the method and the limits. The data measures whether a brand appeared in an answer. It does not measure which sources an engine cited.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Being Known Is Not the Same as Being Recommended</h3>

            <p className="mb-6">
              Brands appeared far more often when the prompt named them than when it did not. Buyers who already know your name will find you. The harder job is appearing when a buyer describes a problem and has no brand in mind.
            </p>

            <RingChart
              title="How often a tracked brand appeared, by the role of the brand in the prompt"
              caption="Prompts in which a tracked brand appeared, out of prompts in each group (directional, small samples)"
              rows={[
                { label: 'Named, asking about the brand', fraction: 21 / 24, big: '21', small: 'of 24' },
                { label: 'Named, asking for alternatives', fraction: 7 / 9, big: '7', small: 'of 9' },
                { label: 'Not named', fraction: 65 / 332, big: '65', small: 'of 332', color: '#9ca3af' },
              ]}
              valueLabel="Prompts where the brand appeared"
              source="GeoRankers AI Visibility Trends Report 2026"
              sourceHref="https://blog.georankers.ai/ai-visibility-trends-report/"
            />

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Each Engine Behaves Like a Separate Market</h3>

            <p className="mb-6">
              For the online learning provider on prompts that did not name it, the number of appearances differed sharply by engine. The same content and the same prompts produced different results, which is why this guide asks you to track each engine on its own.
            </p>

            <DonutChart
              title="Where one brand appeared on unnamed prompts, by engine"
              caption="Share of the brand's 24 appearances on prompts that did not name it (one brand in education, directional only)"
              slices={[
                { label: 'Google AI Search', value: 15, color: '#2563eb', note: 'Tested in 103 responses' },
                { label: 'ChatGPT', value: 5, color: '#0d9488', note: 'Tested in 123 responses' },
                { label: 'Perplexity', value: 4, color: '#7c3aed', note: 'Tested in 123 responses' },
              ]}
              centerBig="24"
              centerSmall="appearances"
              footnote="Google AI Search was tested in fewer responses than the other two and still produced most of the appearances."
              source="GeoRankers AI Visibility Trends Report 2026"
              sourceHref="https://blog.georankers.ai/ai-visibility-trends-report/"
            />

            <h3 className="text-xl font-semibold text-gray-900 mb-3">What This Means for Your Program</h3>

            <ul className="mb-6 space-y-2">
              <li><strong>Test unnamed prompts:</strong> Include prompts that describe the problem without your brand name, because those show whether you are discovered, not only recognized.</li>
              <li><strong>Track each engine separately:</strong> A strong result on one engine does not predict the others.</li>
              <li><strong>Prioritize by buying stage:</strong> In our data the category leader led on early stage discovery, trust and comparison prompts, while a challenger led only on specific use cases. Specific content gives a smaller brand a way in.</li>
              <li><strong>Report ranges:</strong> Results vary between runs, so judge movement over several runs before calling it progress.</li>
            </ul>
          </section>

          {/* Section 9: Measuring Success */}
          <section id="measuring-success" className="mb-12">
            <div className="not-prose mb-8 flex items-start gap-4 border-t border-gray-200 pt-8">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">3</span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">Part 3</div>
                <div className="text-lg font-semibold text-gray-900">Measure and Manage</div>
                <p className="m-0 text-sm text-gray-500">The metrics to track, the risks to manage and where search is heading.</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Measuring Success: Metrics and Tools</h2>

            <p className="mb-6">
              You cannot manage what you do not measure, and GEO adds metrics that traditional SEO dashboards do not show. The field has no standard definitions yet, so the definitions below are the ones we use at GeoRankers. Whatever you choose, define each metric and its denominator before you start tracking.
            </p>

            <StepFlow
              label="From being seen to business outcome"
              steps={[
                { title: 'Seen', body: 'Does AI name us at all?', tag: 'Mention rate, share of voice' },
                { title: 'Preferred', body: 'Does it recommend us for the need described?', tag: 'Recommendation rate' },
                { title: 'Credited', body: 'Does it link to or cite our pages?', tag: 'Citation rate' },
                { title: 'Visited', body: 'Do people click through to our site?', tag: 'AI referral traffic' },
                { title: 'Converted', body: 'Do those visits turn into business?', tag: 'AI referral conversions' },
              ]}
              note="Not a strict sequence: an engine can cite you without recommending you, and a mention may lead to a later branded search instead of a click. Visibility stability applies to every step, so repeat each test."
            />

            <div className="not-prose overflow-x-auto mb-8 rounded-lg border border-gray-200">
              <table className="min-w-full text-sm text-left">
                <caption className="sr-only">GEO metrics and the questions they answer</caption>
                <thead className="bg-gray-50"><tr><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Metric</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Question it answers</th><th scope="col" className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">How to calculate it</th></tr></thead>
                <tbody>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Brand mention rate</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">How frequently does AI mention us?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Answers that name your brand divided by total answers for your prompt set.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Recommendation rate</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">How frequently does AI actively recommend us?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Answers that recommend or prefer your brand for the need described divided by total answers. A mention is not a recommendation; see our <a href="https://blog.georankers.ai/recommendation-strength-ai-search/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">recommendation strength framework</a>.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Citation rate</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">How frequently is our website referenced?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Answers that cite one of your URLs divided by total answers, for engines that show sources.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Competitive share of voice</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">How visible are we relative to competitors?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Your mentions divided by the mentions of all tracked brands.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">Visibility stability</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Is our presence consistent across repeated tests?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">The share of prompts where your brand appears in every repeat run.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">AI referral traffic</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Are people visiting our website from AI platforms?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Sessions from identified AI referrers in your analytics. Treat this as a lower bound.</td></tr>
                  <tr><th scope="row" className="px-4 py-3 align-top font-semibold text-gray-900 border-b border-gray-100 bg-gray-50/50">AI referral conversions</th><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Are those visits generating business outcomes?</td><td className="px-4 py-3 align-top text-gray-700 border-b border-gray-100">Conversions or pipeline attributed to AI-referred sessions.</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">How to Measure Consistently</h3>

            <ul className="mb-6 space-y-2">
              <li><strong>Lock your prompt set:</strong> Group prompts by buyer intent (discovery, comparison, pricing, trust, use case) and change them only deliberately.</li>
              <li><strong>Repeat every prompt:</strong> Run each prompt at least three times per session, because AI answers vary from run to run, and compare across sessions.</li>
              <li><strong>Fix your settings:</strong> Record the country and language you test from, since answers can differ by location.</li>
              <li><strong>Segment by model:</strong> Report ChatGPT, Google AI Search and Perplexity separately, because each engine draws on different sources and needs its own baseline.</li>
              <li><strong>Judge change against the noise:</strong> Compare results with your baseline over several weeks, and treat a change as real only if it is larger than the run-to-run variation you measured. Our post on <a href="https://blog.georankers.ai/how-to-measure-geo-results/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">how to test whether your AI search optimization is working</a> walks through this.</li>
            </ul>

            <p className="mb-6">
              Referral numbers deserve extra care. Referrer information is often lost and many AI journeys end without a click, so identified AI referrals are a lower bound and not the full picture (<a href="https://blog.georankers.ai/why-analytics-undercounts-ai-referral-traffic/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">why analytics undercounts AI referral traffic</a>). Also read the tone of what AI says about you: if an answer mentions your product but emphasizes a weakness or outdated information, update your content and correct misconceptions where they originate. For definitions with explicit denominators, see <a href="https://blog.georankers.ai/ai-visibility-tracking-metrics/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">AI visibility tracking explained</a>.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Tools and Dashboards</h3>

            <p className="mb-6">
              Measurement tooling has matured since 2025. Manual prompt testing is still a useful baseline, SEO suites such as Semrush and Ahrefs now include AI visibility modules, and dedicated platforms add prompt-level tracking, competitor share and source analysis. Which type fits depends on the work your team can act on once the data arrives. Our <a href="https://blog.georankers.ai/ai-search-visibility-tools-compared/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">comparison of 20 AI search visibility tools</a> evaluates the options by operating fit.
            </p>

            <p className="mb-6">
              Use your existing analytics stack to correlate AI presence with other metrics like brand searches, direct traffic and conversions.
            </p>
          </section>

          {/* CTA: end of Part 3 measurement */}
          <GuideCta
            icon={LineChart}
            eyebrow="GeoRankers platform"
            title="Track these metrics"
            highlight="automatically"
            body="GeoRankers measures mentions, recommendations and citations across ChatGPT, Google AI Search and Perplexity on a weekly schedule, with on-demand runs when you need them."
            href="/features"
            label="See how it works"
            note="Weekly runs across three engines"
          />

          {/* Section 10: Challenges and Ethical Considerations */}
          <section id="challenges" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Challenges and Ethical Considerations</h2>

            <p className="mb-6">
              GEO opens new avenues for visibility, and it raises issues that call for a responsible approach.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Citation Accuracy and Intellectual Property</h3>

            <p className="mb-6">
              As covered in <a href="#how-engines-work" className="text-blue-600 hover:text-blue-800 underline">How Do Generative Engines Work?</a>, citation accuracy is imperfect. Models may attribute a statement to your domain when it originates elsewhere, or quote you out of context. There are also open legal debates about whether AI companies can train on copyrighted material without permission, and publishers have both sued AI providers and signed licensing deals. Decide your own content licensing position: whether to allow open reuse, require attribution or restrict certain sections.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Bias and Representation</h3>

            <p className="mb-6">
              News citations in AI answers are concentrated among a small number of outlets, so engines do not sample the web evenly. Check which sources they actually cite in your category, and publish accessible, well-sourced resources if your industry is thinly represented.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Hallucination and Misinformation</h3>

            <p className="mb-6">
              Hallucinations can be costly for brands: a model might assert that your product integrates with a platform when it does not, or state a price you never charged. Such errors can mislead potential customers and damage trust, so monitoring AI answers and correcting false information is part of the job. Keep accurate information on your website and in your documentation, correct errors publicly where they originate, and encourage customers and partners to reference correct details.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalization and Regulation</h3>

            <p className="mb-6">
              Many AI assistants personalize responses based on user history or preferences, so your presence in AI answers may vary by audience and you may not know why one user is recommended your product and another is not. That is one reason to repeat tests and record the settings you used. Governments are also regulating AI: the EU's AI Act, for example, includes obligations for providers of general-purpose AI models, and US lawmakers are debating copyright, licensing and transparency rules. Stay informed as these rules develop.
            </p>
          </section>

          {/* Section 11: The Future of Search and Marketing */}
          <section id="future-search" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Future of Search and Marketing</h2>

            <p className="mb-6">
              Nobody can say precisely where generative search goes next, so treat the points below as developments to watch and not as predictions.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">More Places Where AI Answers Appear</h3>

            <p className="mb-6">
              AI answers now appear in Google Search through AI Overviews and AI Mode, in ChatGPT search, which is available on its free plan, and in Perplexity. As more of these surfaces sit inside tools buyers already use, being present in the answer matters in more places.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Transparency and Content-Owner Control</h3>

            <p className="mb-6">
              How AI providers explain their sources, and the terms on which they use publishers' content, remain open questions. Keep citing your own sources, keep your information accurate and public, and watch for new ways to control how your content is used.
            </p>

            <p className="mb-6">
              For a review of what changed in 2026 and what to watch next, see <a href="https://blog.georankers.ai/ai-search-trends/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">AI Search Trends: What Changed in 2026 and What to Watch in 2027</a>.
            </p>
          </section>

          {/* Conclusion */}
          <section id="conclusion" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Conclusion</h2>
            
            <p className="mb-6">
              Search is undergoing a fundamental transformation. The old model of ten blue links is giving way to conversational answers crafted by AI. SEO remains vital, but it is no longer the whole story.
            </p>

            <p className="mb-6">
              Generative Engine Optimization or GEO offers a framework for ensuring that your brand is visible and accurately represented in AI driven discovery. However, it demands a blend of verifiable content, community engagement, structured data, consistent messaging and continuous measurement. Along with this, it also requires strong collaboration across marketing, product, data and legal teams.
            </p>

            <p className="mb-6">
              Above all, it demands a willingness to adapt to a rapidly changing landscape.
            </p>

            <p className="mb-6">
              You cannot control how large language models learn or what they decide to summarize, but you can definitely influence them by being present, clear and consistent wherever they gather their information.
            </p>

            <p className="mb-6">
              So here is a final question for you - If a prospective customer asks an AI assistant for the best solution in your category, will your brand be part of the answer?
            </p>

            <p className="mb-6">
              If you are not sure, now is the time to start your GEO journey. Read how{' '}
              <a href="https://blog.georankers.ai/b2b-saas-ai-visiblity-optimisation/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">AI visibility is becoming a growth channel for B2B SaaS companies</a>{' '}
              - and what the leading brands are doing differently.
            </p>
          </section>

          {/* ── FAQ Section ─────────────────────────────────────────────── */}
          <div id="faq" className="not-prose">
            <FAQSection faqs={faqs} schemaId="geo-guide-faq-schema" />
          </div>

          {/* ── Related Reading ──────────────────────────────────────────── */}
          <section className="mb-12 not-prose">
            <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Related Reading</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-3 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>
                  <div>
                    <Link href="/ai-content-guide" className="text-blue-600 hover:text-blue-800 font-medium underline">
                      How to Write Content That AI Actually Cites: The Comprehensive Guide for B2B Brands
                    </Link>
                    <p className="text-sm text-gray-500 mt-0.5">Extractable assertions, specificity signals, platform citation patterns, and a 4-stage content framework - the tactical companion to this GEO Playbook.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-3 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>
                  <div>
                    <a href="https://blog.georankers.ai/building-blocks-of-generative-engine-optimization/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-medium underline">
                      Generative Engine Optimization: Building Blocks of AI-Ready Content
                    </a>
                    <p className="text-sm text-gray-500 mt-0.5">Five building blocks of GEO: research and analysis, structured content, authority, cross-platform mentions and technical foundations.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-3 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></span>
                  <div>
                    <a href="https://blog.georankers.ai/how-ai-recommends-software/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-medium underline">
                      How AI Recommends Software: What Every SaaS Brand Should Know
                    </a>
                    <p className="text-sm text-gray-500 mt-0.5">Why AI has made software easier to discover but harder to buy, and why evaluation questions now matter more than research questions.</p>
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <div className="mt-12 gradient-cta rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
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
        </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
