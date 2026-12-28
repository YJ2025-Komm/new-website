// Card-style SVG charts for /ai-content-guide.
import type { ReactNode } from "react";

// One type scale for every chart, in viewBox units (all charts are 800 wide).
const TITLE = 18;
const SUBTITLE = 12.5;
const HEADING = 14;
const BODY = 12.5;
const SMALL = 12.5;

function Lines({ x, y, lines, size = BODY, fill = "#374151", gap = 15, anchor = "start", weight }: {
  x: number; y: number; lines: string[]; size?: number; fill?: string; gap?: number;
  anchor?: "start" | "middle"; weight?: number;
}) {
  return (
    <>
      {lines.map((line, i) => (
        <text key={line} x={line.startsWith("  ") ? x + size * 0.75 : x} y={y + i * gap} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight}>{line}</text>
      ))}
    </>
  );
}

function Chart({ id, height, title, subtitle, desc, caption, mobile, children }: {
  id: string; height: number; title: string; subtitle: string; desc: string; caption?: string; mobile: ReactNode; children: ReactNode;
}) {
  return (
    <div className="my-8 not-prose">
      <svg viewBox={`0 0 800 ${height}`} className="hidden md:block w-full h-auto rounded-xl border border-gray-100 shadow-sm" role="img" aria-labelledby={`${id}Title ${id}Desc`}>
        <title id={`${id}Title`}>{title}</title>
        <desc id={`${id}Desc`}>{desc}</desc>
        <rect width="800" height={height} rx="12" fill="white" />
        <text x="400" y="30" fontSize={TITLE} fontWeight="700" fill="#111827" textAnchor="middle">{title}</text>
        <text x="400" y="51" fontSize={SUBTITLE} fill="#6b7280" textAnchor="middle">{subtitle}</text>
        {children}
      </svg>
      <div className="md:hidden rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="text-center text-lg font-bold leading-snug text-gray-900">{title}</div>
        <p className="m-0 mt-1 mb-4 text-center text-sm text-gray-500">{subtitle}</p>
        <div className="space-y-3">{mobile}</div>
      </div>
      {caption && <p className="text-xs text-center text-gray-500 mt-2">{caption}</p>}
    </div>
  );
}

// Stacked card used by the phone layout of each chart.
function Card({ title, color, bg, children }: { title: string; color: string; bg: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border p-3" style={{ borderColor: color, backgroundColor: bg }}>
      <div className="text-base font-bold" style={{ color }}>{title}</div>
      {children && <div className="mt-1 text-sm leading-6 text-gray-700">{children}</div>}
    </div>
  );
}

// Re-joins lines that were wrapped by hand for the SVG layout.
function joinWrapped(lines: string[]) {
  return lines.reduce<string[]>((out, line) => {
    if (line.startsWith("  ")) out[out.length - 1] += " " + line.trim();
    else out.push(line);
    return out;
  }, []);
}

const subQueries = [
  { title: "Definition & context", query: '"What is AI content optimization?"', source: "Website", pill: "#dbeafe", ink: "#1d4ed8" },
  { title: "Research & data", query: '"AI citation statistics 2026"', source: "Publications", pill: "#d1fae5", ink: "#065f46" },
  { title: "Community opinion", query: '"best B2B content for AI visibility"', source: "Reddit / HN", pill: "#fee2e2", ink: "#991b1b" },
  { title: "Product comparisons", query: '"content tools for GEO optimization"', source: "G2 / Reviews", pill: "#fef3c7", ink: "#92400e" },
];

export function FanOutChart() {
  return (
    <Chart
      id="fanout"
      height={392}
      title="How AI Query Fan-Out Works"
      subtitle="One question becomes several related searches, each able to find different sources"
      desc="Flow diagram showing one user query split into four sub-queries covering definitions, research data, community opinion and product comparisons, which then combine into one answer."
      caption="Illustrative example. Google describes query fan-out in its documentation on AI features in Search."
      mobile={<>
        <Card title="1. User query" color="#2563eb" bg="#eff6ff">"How do I write content AI will cite?"</Card>
        <div className="text-center text-sm font-bold text-violet-700">2. Query fan-out</div>
        {subQueries.map((q) => (
          <Card key={q.title} title={q.title} color="#7c3aed" bg="#f5f3ff">{q.query}<br />Source type: {q.source}</Card>
        ))}
        <Card title="3. Synthesized answer" color="#047857" bg="#ecfdf5">One response drawing on several sources</Card>
        <p className="m-0 text-sm font-semibold text-amber-800">Citation and influence are not the same: a page can shape an answer without being cited.</p>
      </>}
    >
      {([["1. USER QUERY", 95, "#2563eb"], ["2. QUERY FAN-OUT", 327, "#7c3aed"], ["3. ANSWER", 672, "#059669"]] as const).map(([label, x, color]) => (
        <text key={label} x={x} y="79" fontSize={SMALL} fontWeight="700" fill={color} textAnchor="middle" letterSpacing="0.5">{label}</text>
      ))}

      <rect x="18" y="156" width="156" height="76" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
      <text x="96" y="180" fontSize={HEADING} fontWeight="700" fill="#1d4ed8" textAnchor="middle">User Query</text>
      <Lines x={96} y={200} anchor="middle" fill="#2563eb" lines={['"How do I write content', 'AI will cite?"']} />

      {subQueries.map((q, i) => {
        const y = 90 + i * 54;
        const mid = y + 23;
        return (
          <g key={q.title}>
            <path d={`M 174,194 C 190,194 188,${mid} 202,${mid}`} fill="none" stroke="#c4b5fd" strokeWidth="2" />
            <path d={`M 452,${mid} C 505,${mid} 510,194 562,194`} fill="none" stroke="#c4b5fd" strokeWidth="2" />
            <rect x="202" y={y} width="250" height="46" rx="7" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="214" y={y + 19} fontSize={BODY} fontWeight="700" fill="#5b21b6">{q.title}</text>
            <text x="214" y={y + 36} fontSize={SMALL} fill="#6d28d9">{q.query}</text>
            <rect x="362" y={y + 6} width="84" height="18" rx="4" fill={q.pill} />
            <text x="404" y={y + 19} fontSize={SMALL} fill={q.ink} textAnchor="middle">{q.source}</text>
          </g>
        );
      })}
      <polygon points="562,194 554,189 554,199" fill="#7c3aed" />

      <rect x="562" y="158" width="220" height="72" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
      <text x="672" y="183" fontSize={HEADING} fontWeight="700" fill="#065f46" textAnchor="middle">Synthesized Answer</text>
      <Lines x={672} y={201} anchor="middle" fill="#047857" lines={["One response drawing", "on several sources"]} />

      <rect x="30" y="322" width="740" height="52" rx="8" fill="#fffbeb" stroke="#fcd34d" />
      <text x="400" y="344" fontSize={BODY} fill="#92400e" textAnchor="middle" fontWeight="700">Citation and influence are not the same: a page can shape an answer without being cited.</text>
      <text x="400" y="362" fontSize={BODY} fill="#b45309" textAnchor="middle">Track both whether you are mentioned and whether your pages are linked.</text>
    </Chart>
  );
}

export function CitationPositionChart() {
  return (
    <Chart
      id="position"
      height={212}
      title="Where AI Citations Come From Within a Page"
      subtitle="The opening third of a page earns more than its share of citations · Growth Memo, 2026"
      desc="Bar chart showing that 44.2 percent of citations came from the first 30 percent of the text and 55.8 percent from the remaining 70 percent, in an analysis published by Growth Memo."
      caption="A pattern from one analysis, not a rule for every engine or page type."
      mobile={<>
        {([["First 30% of the text", 44.2, "#2563eb"], ["Remaining 70%", 55.8, "#a78bfa"]] as const).map(([label, value, color]) => (
          <div key={label}>
            <div className="flex justify-between text-sm font-semibold text-gray-700"><span>{label}</span><span>{value}%</span></div>
            <div className="mt-1 h-4 rounded bg-gray-100"><div className="h-4 rounded" style={{ width: `${value}%`, backgroundColor: color }} /></div>
          </div>
        ))}
        <Card title="Put your best answer first" color="#1d4ed8" bg="#eff6ff">Open each page with a clear, specific and verifiable claim, not with scene-setting.</Card>
      </>}
    >
      <defs>
        <linearGradient id="posBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <text x="195" y="105" fontSize={BODY} fontWeight="600" fill="#374151" textAnchor="end">First 30% of the text</text>
      <rect x="205" y="82" width="214" height="38" rx="5" fill="url(#posBar)" />
      <text x="430" y="107" fontSize={TITLE} fontWeight="800" fill="#1d4ed8">44.2%</text>

      <text x="195" y="165" fontSize={BODY} fontWeight="600" fill="#374151" textAnchor="end">Remaining 70%</text>
      <rect x="205" y="142" width="271" height="38" rx="5" fill="#c4b5fd" />
      <text x="487" y="167" fontSize={TITLE} fontWeight="800" fill="#7c3aed">55.8%</text>

      <rect x="566" y="78" width="214" height="106" rx="8" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
      <text x="673" y="101" fontSize={HEADING} fontWeight="700" fill="#1d4ed8" textAnchor="middle">Put your best answer first</text>
      <Lines x={673} y={125} anchor="middle" gap={17} lines={["Open each page with a clear,", "specific and verifiable claim,", "not with scene-setting."]} />
    </Chart>
  );
}

const weak = [
  ["Research shows that buyers increasingly", "use AI tools for research."],
  ["Content with data tends to perform better", "in AI search."],
  ["Our platform saves support teams", "a lot of time."],
];
const specific = [
  ["Pew found that people clicked a result in 8% of", "visits with an AI summary, against 15% without."],
  ["Adding statistics, quotations or source citations", "lifted visibility 30 to 40% in the GEO study."],
  ["Kommunicate AI agents can be trained on your", "website, knowledge base articles and documents."],
];

export function SpecificityChart() {
  return (
    <Chart
      id="specificity"
      height={310}
      title="The Specificity Gap: Vague Claims vs Claims Worth Quoting"
      subtitle="A specific claim names who, what, how much or under which conditions"
      desc="Side by side comparison of three vague claims and three specific claims. The specific versions name a source, a figure or an exact product behavior."
      caption="Sources: Pew Research Center, July 2025; Aggarwal et al., KDD 2024. Product example: kommunicate.io, December 2026."
      mobile={<>
        <Card title="✗ Vague: nothing to verify or quote" color="#991b1b" bg="#fef2f2">
          {weak.map((lines) => <p key={lines[0]} className="m-0 mt-2 rounded bg-white p-2">{lines.join(" ")}</p>)}
        </Card>
        <Card title="✓ Specific: can stand on its own" color="#166534" bg="#f0fdf4">
          {specific.map((lines) => <p key={lines[0]} className="m-0 mt-2 rounded bg-white p-2">{lines.join(" ")}</p>)}
        </Card>
      </>}
    >
      <rect x="20" y="66" width="368" height="228" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
      <text x="34" y="93" fontSize={HEADING} fontWeight="700" fill="#991b1b">✗  Vague: nothing to verify or quote</text>
      <rect x="412" y="66" width="368" height="228" rx="10" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <text x="426" y="93" fontSize={HEADING} fontWeight="700" fill="#166534">✓  Specific: can stand on its own</text>

      {weak.map((lines, i) => (
        <g key={lines[0]}>
          <rect x="34" y={110 + i * 58} width="340" height="50" rx="6" fill="white" stroke="#fca5a5" />
          <Lines x={46} y={131 + i * 58} lines={lines} fill="#6b7280" gap={17} />
        </g>
      ))}
      {specific.map((lines, i) => (
        <g key={lines[0]}>
          <rect x="426" y={110 + i * 58} width="340" height="50" rx="6" fill="white" stroke="#86efac" />
          <Lines x={438} y={131 + i * 58} lines={lines} gap={17} />
        </g>
      ))}
    </Chart>
  );
}

const platforms = [
  {
    name: "ChatGPT", color: "#15803d", bg: "#f0fdf4", x: 20, y: 68,
    web: ["ChatGPT search, when the", "answer needs current facts"],
    crawler: ["OAI-SearchBot (search)", "GPTBot is for training"],
    shows: ["Inline citations and", "a source list"],
    check: ["Test prompts and track", "utm_source=chatgpt.com"],
  },
  {
    name: "Google AI Search and Gemini", color: "#0369a1", bg: "#f0f9ff", x: 275, y: 68,
    web: ["Google Search index,", "with query fan-out"],
    crawler: ["Googlebot (Search AI features)", "Google-Extended covers Gemini apps"],
    shows: ["Links beside or inside", "the answer"],
    check: ["Search Console generative", "AI performance report"],
  },
  {
    name: "Perplexity", color: "#6d28d9", bg: "#faf5ff", x: 530, y: 68,
    web: ["Its own live web search"],
    crawler: ["PerplexityBot (search)", "Perplexity-User fetches on request"],
    shows: ["Numbered citations in", "the answer"],
    check: ["Test prompts and track", "perplexity.ai referrals"],
  },
  {
    name: "Claude", color: "#c2410c", bg: "#fff7ed", x: 147, y: 352,
    web: ["Web search, when enabled", "or needed for the question"],
    crawler: ["Claude-SearchBot, Claude-User", "ClaudeBot is for training"],
    shows: ["Citations with page", "title and URL"],
    check: ["Test prompts and track", "claude.ai referrals"],
  },
  {
    name: "Microsoft Copilot", color: "#0f766e", bg: "#f0fdfa", x: 403, y: 352,
    web: ["Grounded in Bing", "search results"],
    crawler: ["bingbot (Bing index)"],
    shows: ["Clickable citations and", "aggregated sources"],
    check: ["AI Performance report in", "Bing Webmaster Tools"],
  },
];

export function PlatformChart() {
  return (
    <Chart
      id="platforms"
      height={638}
      title="How AI Assistants Find and Cite Content"
      subtitle="Each one reaches the web differently, so check access and visibility engine by engine"
      desc="Five cards for ChatGPT, Google AI Search and Gemini, Perplexity, Claude and Microsoft Copilot. Each lists where web results come from, which crawler to allow, how sources are shown and where to check your visibility. The same information appears in the table below the chart."
      caption="Based on vendor documentation from OpenAI, Google, Perplexity, Anthropic and Microsoft, checked December 2026. Features vary by plan and settings."
      mobile={platforms.map((p) => (
        <Card key={p.name} title={p.name} color={p.color} bg={p.bg}>
          {([["Web results", p.web.join(" ")], ["Crawler to allow", p.crawler.join(". ")], ["Sources shown as", p.shows.join(" ")], ["Check visibility", p.check.join(" ")]] as const).map(([label, text]) => (
            <p key={label} className="m-0 mt-2"><span className="block font-semibold" style={{ color: p.color }}>{label}</span>{text}</p>
          ))}
        </Card>
      ))}
    >
      {platforms.map((p) => (
        <g key={p.name}>
          <rect x={p.x} y={p.y} width="250" height="272" rx="10" fill={p.bg} stroke={p.color} strokeWidth="1.5" />
          <rect x={p.x} y={p.y} width="250" height="40" rx="10" fill={p.color} />
          <rect x={p.x} y={p.y + 22} width="250" height="18" fill={p.color} />
          <text x={p.x + 125} y={p.y + 25} fontSize={HEADING} fontWeight="700" fill="white" textAnchor="middle">{p.name}</text>
          {([
            ["Web results", p.web, 60],
            ["Crawler to allow", p.crawler, 114],
            ["Sources shown as", p.shows, 168],
            ["Check visibility", p.check, 222],
          ] as const).map(([label, lines, offset]) => (
            <g key={label}>
              <text x={p.x + 12} y={p.y + offset} fontSize={BODY} fontWeight="700" fill={p.color}>{label}</text>
              <Lines x={p.x + 12} y={p.y + offset + 16} lines={[...lines]} />
            </g>
          ))}
        </g>
      ))}
    </Chart>
  );
}

const surfaces = [
  { name: "Brand Website", color: "#1d4ed8", bg: "#eff6ff", x: 16, y: 68, stat: "52.15%", desc: ["Gemini citations from", "brand-owned sites (Yext)"], act: ["→ clear product pages", "→ answer-first FAQs"] },
  { name: "Review Sites", color: "#166534", bg: "#f0fdf4", x: 210, y: 68, stat: "G2 · Capterra", desc: ["Independent, detailed", "accounts of real use"], act: ["→ ask for reviews", "→ reply to feedback"] },
  { name: "Communities", color: "#b91c1c", bg: "#fff1f2", x: 404, y: 68, stat: "24.6%", desc: ["Reddit share within", "Perplexity's top 50 (Ahrefs)"], act: ["→ answer honestly", "→ disclose who you are"] },
  { name: "Publications", color: "#5b21b6", bg: "#faf5ff", x: 598, y: 68, stat: "Third party", desc: ["Outside coverage that", "readers already trust"], act: ["→ earn mentions", "→ pitch your own data"] },
  { name: "YouTube", color: "#92400e", bg: "#fffbeb", x: 113, y: 232, stat: "Video", desc: ["Explainers that answer", "one question clearly"], act: ["→ add transcripts", "→ use chapter markers"] },
  { name: "Wikipedia", color: "#166534", bg: "#f0fdf4", x: 307, y: 232, stat: "Reference", desc: ["Only if you meet its", "notability rules"], act: ["→ never self-promote", "→ disclose conflicts"] },
  { name: "Original Research", color: "#1d4ed8", bg: "#eff6ff", x: 501, y: 232, stat: "Your data", desc: ["Gives other sites", "something to cite"], act: ["→ publish the method", "→ state the limits"] },
];

export function SurfaceChart() {
  return (
    <Chart
      id="surfaces"
      height={402}
      title="Where to Build Presence for AI Citations"
      subtitle="Your website is one source among many that an assistant can draw on"
      desc="Seven tiles: brand website, review sites, communities, publications, YouTube, Wikipedia and original research, each with why it matters and what to do there."
      caption="Sources: Yext, 2025 (6.8 million citations); Ahrefs, November 2026. Figures describe one engine each."
      mobile={surfaces.map((s) => (
        <Card key={s.name} title={s.name} color={s.color} bg={s.bg}>
          <p className="m-0 font-bold" style={{ color: s.color }}>{s.stat}</p>
          <p className="m-0">{s.desc.join(" ")}</p>
          {s.act.map((line) => <p key={line} className="m-0 font-semibold" style={{ color: s.color }}>{line}</p>)}
        </Card>
      ))}
    >
      {surfaces.map((s) => (
        <g key={s.name}>
          <rect x={s.x} y={s.y} width="186" height="154" rx="9" fill={s.bg} stroke={s.color} strokeOpacity="0.35" strokeWidth="1.5" />
          <text x={s.x + 93} y={s.y + 23} fontSize={HEADING} fontWeight="700" fill={s.color} textAnchor="middle">{s.name}</text>
          <text x={s.x + 93} y={s.y + 51} fontSize={TITLE} fontWeight="800" fill={s.color} textAnchor="middle">{s.stat}</text>
          <Lines x={s.x + 93} y={s.y + 75} anchor="middle" size={SMALL} fill="#4b5563" lines={s.desc} />
          <Lines x={s.x + 93} y={s.y + 118} anchor="middle" size={SMALL} weight={600} fill={s.color} gap={17} lines={s.act} />
        </g>
      ))}
    </Chart>
  );
}

const stages = [
  { n: 1, title: "Pick a Question", color: "#2563eb", bg: "#eff6ff", lines: ["• Test buyer prompts", "• Find weak or missing", "  answers", "• Write a content brief"], goal: "Goal: a real gap" },
  { n: 2, title: "Write", color: "#7c3aed", bg: "#f5f3ff", lines: ["• Answer in the opening", "• Make sections stand", "  alone", "• Name every source", "• Use tables and lists"], goal: "Goal: easy to quote" },
  { n: 3, title: "Publish", color: "#047857", bg: "#f0fdf4", lines: ["• Serve text in HTML", "• Allow search crawlers", "• Add accurate schema", "• Earn mentions on", "  other sites"], goal: "Goal: easy to find" },
  { n: 4, title: "Update", color: "#b45309", bg: "#fffbeb", lines: ["• Re-run your prompts", "• Fix outdated facts", "• Add missing questions", "• Change dates only", "  with real edits"], goal: "Goal: stay accurate" },
];

export function FrameworkChart() {
  return (
    <Chart
      id="framework"
      height={274}
      title="4-Stage AI Content Writing Framework"
      subtitle="From choosing the question to keeping the answer current"
      desc="Four stages: pick a question, write, publish, then measure and update."
      mobile={stages.map((s) => (
        <Card key={s.n} title={`${s.n}. ${s.title}`} color={s.color} bg={s.bg}>
          {joinWrapped(s.lines).map((line) => <p key={line} className="m-0">{line}</p>)}
          <p className="m-0 mt-2 text-gray-500">{s.goal}</p>
        </Card>
      ))}
    >
      {stages.map((s, i) => {
        const x = 14 + i * 196;
        return (
          <g key={s.n}>
            <rect x={x} y="68" width="184" height="190" rx="10" fill={s.bg} stroke={s.color} strokeWidth="1.5" />
            <circle cx={x + 24} cy="92" r="13" fill={s.color} />
            <text x={x + 24} y="96.5" fontSize={HEADING} fontWeight="800" fill="white" textAnchor="middle">{s.n}</text>
            <text x={x + 44} y="96.5" fontSize={HEADING} fontWeight="700" fill="#111827">{s.title}</text>
            <Lines x={x + 12} y={129} gap={19} lines={s.lines} />
            <text x={x + 12} y="243" fontSize={SMALL} fill="#4b5563">{s.goal}</text>
          </g>
        );
      })}
    </Chart>
  );
}
