import { useState, useEffect, useRef } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { DesignPartnersRow } from "@/components/DesignPartners";
import {
  Brain,
  Eye,
  Search,
  BarChart3,
  Globe,
  Zap,
  TrendingUp,
  Rocket,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  HelpCircle,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { SiOpenai, SiGooglegemini, SiPerplexity, SiClaude, SiGithubcopilot } from "react-icons/si";
import Navbar from "@/components/Navbar";
import ChangelogAnnouncementBar from "@/components/ChangelogAnnouncementBar";
import Footer from "@/components/Footer";
import ReviewsSlider from "@/components/ReviewsSlider";
import VideoFacade from "@/components/VideoFacade";
import { BrandVisibilityError } from "@/components/BrandVisibilityResults";
import BrandVisibilityModal from "@/components/BrandVisibilityModal";
import { useBrandVisibility } from "@/hooks/useBrandVisibility";
import { ORGANIZATION_SCHEMA } from "@/data/organization";
import geminiLogo from "@assets/Gemini_1753958628531.png";
import grokLogo from "@assets/Grok_1753958628535.png";
import openaiLogo from "@assets/Open Ai_1753958628536.png";
import perplexityLogo from "@assets/Perplexity_1753958628538.png";
import screenshotInsights from "@assets/image_1775465238496.png";
import screenshotPrompts from "@assets/image_1775465155621.png";
import screenshotRecommendations from "@assets/recommendations-section.png";
import screenshotModelPerformance from "@assets/model-performance.png";

// Featured blog images
import strategicImage from '@assets/generated_images/Strategic_AI_search_leadership_2959319a.webp';
import buildingBlocksImage from '@assets/generated_images/AI_content_building_blocks_237b4917.webp';
import geoVsSeoImage from '@assets/generated_images/GEO_vs_SEO_comparison_96025f03.webp';
import heroDashboardImg from '@assets/hero-dashboard.webp';

// WordPress API types
interface WordPressBlogPost {
  id: number;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  link: string;
  date: string;
  categories: number[];
  featured_media: number;
  featured_image_url?: string;
  // Set for both the static fallback posts (intrinsic dims of the imported
  // asset) and live WordPress posts, where /api/blog/posts returns the dims
  // of whichever registered size it picked, so the <img> can always reserve
  // space and avoid layout shift.
  featured_image_width?: number;
  featured_image_height?: number;
}

interface WordPressCategory {
  id: number;
  name: string;
  slug: string;
}


function VisibilityGapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const problems = [
    {
      label: "PROBLEM 01: HIGH INTENT PROMPTS",
      title: "Missing from high intent prompts",
      description: "You do not appear when buyers ask for the best tools in your category. These high-intent moments are where purchase decisions are made, before a prospect ever visits your website.",
      visual: (
        <div className="bg-slate-900 rounded-xl p-5 font-mono">
          <div className="flex gap-1.5 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <p className="text-slate-400 text-xs mb-4">PROMPT: "Best B2B CRM for fintech startups"</p>
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 text-xs font-bold">✓</span>
              <span className="text-emerald-400 text-xs">Competitor A: mentioned 4 times</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 text-xs font-bold">✓</span>
              <span className="text-emerald-400 text-xs">Competitor B: mentioned 2 times</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-red-400 text-xs font-bold">✗</span>
              <span className="text-red-400 text-xs">Your Brand: not found in response</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "PROBLEM 02: COMPETITIVE SIGNALS",
      title: "Competitors dominate recommendations",
      description: "AI models rely on repeated signals across content and citations, often reinforcing the same vendors. Brands that appear consistently across authoritative sources get recommended first.",
      visual: (
        <div className="space-y-4">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">AI mention rate across 50 buyer-intent prompts</p>
          {[
            { name: "Competitor A", pct: 88, isYou: false },
            { name: "Competitor B", pct: 64, isYou: false },
            { name: "Your Brand", pct: 12, isYou: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className={`text-xs w-28 font-semibold flex-shrink-0 ${item.isYou ? 'text-red-500' : 'text-slate-600'}`}>{item.name}</span>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${item.pct}%`,
                    background: item.isYou ? '#ef4444' : 'linear-gradient(135deg, #2994FF, #7575FF)',
                  }}
                ></div>
              </div>
              <span className={`text-xs font-black w-8 flex-shrink-0 ${item.isYou ? 'text-red-500' : 'text-blue-500'}`}>{item.pct}%</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "PROBLEM 03: BRAND PERCEPTION",
      title: "Positioning is inconsistent",
      description: "Your product may be described incorrectly, placed in the wrong category, or ranked below where it should be. AI positioning distorts buyer perception before they ever reach you.",
      visual: (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">AI Response Excerpt</p>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">
            "[Your Brand] is primarily a reporting tool, best suited for analytics teams. For CRM use cases, consider Competitor A which offers deeper pipeline management..."
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-red-100 text-red-600 px-2.5 py-1 rounded-full font-semibold">Wrong Category</span>
            <span className="text-xs bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full font-semibold">Competitor Preferred</span>
            <span className="text-xs bg-yellow-100 text-yellow-600 px-2.5 py-1 rounded-full font-semibold">Misrepresented</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section ref={sectionRef} className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50/80 via-white to-violet-50/80">
      <div className="max-w-6xl mx-auto">
        {/* Centered header */}
        <div
          className="text-center mb-12"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
        >
          <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-4">THE PROBLEM</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-1">
            What You Cannot See in AI Search
          </h2>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] mb-5 bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
            Is Already Costing You
          </p>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Your SEO may look strong, yet AI systems can still exclude your brand, favor competitors, or misrepresent your positioning. That gap is invisible in traditional analytics, but it directly impacts pipeline.
          </p>
        </div>

        {/* Interactive tabs */}
        <div
          className="grid lg:grid-cols-[5fr_7fr] gap-6 items-start"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s' }}
        >
          {/* Left: clickable problem list */}
          <div className="space-y-3">
            {problems.map((p, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-full text-left rounded-[1.5rem] p-5 transition-all duration-300 ${
                  activeIndex === i
                    ? 'gradient-cta shadow-lg'
                    : 'glass border border-slate-100/80 hover:bg-white/90'
                }`}
              >
                <p className={`text-[10px] sm:text-xs font-black uppercase tracking-widest mb-1.5 ${activeIndex === i ? 'text-white/70' : 'text-blue-500'}`}>
                  {p.label}
                </p>
                <h3 className={`text-base font-bold leading-snug ${activeIndex === i ? 'text-white' : 'text-slate-900'}`}>
                  {p.title}
                </h3>
              </button>
            ))}

            {/* CTAs below tabs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://dashboard.georankers.co/register"
                className="inline-flex items-center justify-center px-6 py-3 gradient-cta text-white font-black rounded-xl hover:opacity-90 transition-all duration-200 shadow-lg"
                data-testid="cta-try-free-gap"
              >
                Try for Free
              </a>
              <a
                href="https://calendly.com/hello-georankers/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-300 text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-200"
                data-testid="cta-book-demo-gap"
              >
                Book a Demo
              </a>
            </div>
          </div>

          {/* Right: dynamic content panel */}
          <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-7 min-h-[320px]">
            {problems.map((p, i) => (
              <div
                key={i}
                style={{
                  display: activeIndex === i ? 'block' : 'none',
                }}
              >
                <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-blue-500 mb-3">{p.label}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-[1.3]">{p.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">{p.description}</p>
                {p.visual}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Static hero visual: a single pre-composed dashboard image (base Trends
// view with the AI Visibility, Priority Actions, Brand Mentions, and
// Strategic Recommendations cards already overlapping it), replacing the
// old rotating screenshot carousel.
function HeroDashboard() {
  return (
    // The floating Priority Actions card occupies the top 6.6% of the image,
    // so the browser window's own top edge starts below it. Pulling the image
    // up by that much lines the window up with the headline. The image renders
    // at 0.69x its width, and percentage margins resolve against width, so
    // 6.6% of height is 4.6% of width and stays correct as the layout scales.
    <div className="w-full relative lg:mt-[-4.6%]">
      <img
        src={heroDashboardImg}
        alt="GeoRankers dashboard showing AI Visibility Trend across ChatGPT, Google AI Search, and Perplexity, an AI Visibility Score of 68, and prioritized Strategic Recommendations"
        width={1417}
        height={980}
        // @ts-ignore -- fetchPriority is valid on <img> but missing from this React/DOM type version
        fetchPriority="high"
        className="w-full h-auto"
      />

      {/* Handwritten aside, dropped into the empty sidebar space below Reports
          and pointing up at the recommendations panel. Positioned in percentages
          so it tracks the image as it scales, and hidden below lg where the
          image is too small for it to sit cleanly. */}
      {/* Sat level with the Strategic Recommendations heading so the arrow can
          be a short nudge to the right, instead of a long curve sweeping up
          across the rows of the panel. */}
      <div className="hidden lg:flex absolute left-[8%] bottom-[24%] items-center gap-1.5 pointer-events-none">
        <span className="font-handwritten text-lg xl:text-xl text-violet-400 leading-[1.15] whitespace-nowrap">
          From visibility
          <br />
          to action
        </span>
        <svg width="46" height="26" viewBox="0 0 46 26" fill="none" className="text-violet-300 flex-shrink-0" aria-hidden="true">
          <path d="M2 20C14 18 28 14 40 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M40 6l-10 1M40 6l0 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

const screenshotSlides = [
  {
    src: screenshotInsights,
    w: 1400, h: 544,
    label: "Overall Insights",
    alt: "GeoRankers Overall Insights dashboard showing AI visibility score, brand mentions, sentiment, and competitive landscape",
    caption: "AI visibility score, brand mentions, sentiment, competitive landscape, and mention distribution, all at a glance.",
  },
  {
    src: screenshotPrompts,
    w: 1400, h: 490,
    label: "AI Prompts & Query Analysis",
    alt: "GeoRankers AI Prompts and Query Analysis view listing tracked buyer prompts and brand mention scores",
    caption: "See the exact prompts AI is answering about your industry and where your brand appears, or does not.",
  },
  {
    src: screenshotRecommendations,
    w: 1400, h: 568,
    label: "Strategic Recommendations",
    alt: "GeoRankers Strategic Recommendations list with impact, confidence, and effort scores on each suggested action",
    caption: "Data-driven actions prioritized by impact to boost your AI presence, with clear steps to execute each one.",
  },
  {
    src: screenshotModelPerformance,
    w: 1249, h: 460,
    label: "Model-Wise Performance",
    alt: "GeoRankers Model Performance Trend chart plotting visibility over time for ChatGPT, Google AI Search, and Perplexity",
    caption: "Track performance per AI model over time to see which model your visibility is rising or falling on.",
  },
];

function ScreenshotCarousel() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);

  const switchTo = (i: number) => {
    if (i === active) return;
    setVisible(false);
    setTimeout(() => {
      setActive(i);
      setVisible(true);
    }, 200);
  };

  const slide = screenshotSlides[active];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Tab pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {screenshotSlides.map((s, i) => (
          <button
            key={i}
            onClick={() => switchTo(i)}
            data-testid={`screenshot-tab-${i}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              i === active
                ? "bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-200"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Screenshot card */}
      <div
        className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xl bg-white"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 0.2s ease" }}
      >
        {/* Browser bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 font-medium flex-1">
            dashboard.georankers.co
          </div>
        </div>

        {/* Image — natural width, no cropping */}
        <img
          src={slide.src}
          alt={slide.alt}
          width={slide.w}
          height={slide.h}
          className="w-full block"
        />
      </div>

      {/* Caption */}
      <p className="text-center text-sm text-slate-500 mt-4 max-w-lg mx-auto leading-relaxed">
        {slide.caption}
      </p>
    </div>
  );
}

export default function Home() {
  useSEO({
    title: "GeoRankers: AI Search Intelligence Platform for B2B SaaS",
    description:
      "GeoRankers helps B2B SaaS companies track and optimize brand visibility across ChatGPT and Google AI Search, the AI search intelligence platform.",
    canonical: "https://georankers.ai/",
    ogTitle: "GeoRankers: AI Search Intelligence Platform",
    ogDescription:
      "Track, optimize, and build brand authority to get visible in AI search across ChatGPT and Google AI Search.",
    ogUrl: "https://georankers.ai/",
  });

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // Fallback blog posts shown until the live WordPress fetch resolves (or if it fails)
  const staticBlogPosts: WordPressBlogPost[] = [
    {
      id: 1,
      title: { rendered: "Strategic Imperatives for Marketing Leaders, Product Teams, and Founders in the Age of AI Search" },
      excerpt: { rendered: "Essential strategic frameworks for leadership teams navigating the fundamental shift from traditional search to AI-powered discovery." },
      link: "https://blog.georankers.ai/strategic-imperatives-for-marketing-leaders-product-teams-and-founders-in-the-age-of-ai-search/",
      date: "2025-08-19T00:00:00",
      categories: [1],
      featured_media: 1,
      featured_image_url: strategicImage,
      featured_image_width: 1400,
      featured_image_height: 764
    },
    {
      id: 2,
      title: { rendered: "Generative Engine Optimization: Building Blocks of AI‑Ready Content" },
      excerpt: { rendered: "Master the fundamental building blocks that make your content discoverable and recommendable by AI engines." },
      link: "https://blog.georankers.ai/generative-engine-optimization-building-blocks-of-ai%e2%80%91ready-content/",
      date: "2025-08-15T00:00:00",
      categories: [2],
      featured_media: 2,
      featured_image_url: buildingBlocksImage,
      featured_image_width: 1400,
      featured_image_height: 764
    },
    {
      id: 3,
      title: { rendered: "GEO vs SEO: What is Real, What is Hype, and What You Actually Need to Track" },
      excerpt: { rendered: "Cut through the noise and understand the practical differences between traditional SEO and generative engine optimization." },
      link: "https://blog.georankers.ai/hello-world/",
      date: "2025-08-08T00:00:00",
      categories: [2],
      featured_media: 3,
      featured_image_url: geoVsSeoImage,
      featured_image_width: 1400,
      featured_image_height: 764
    }
  ];

  const staticCategories: WordPressCategory[] = [
    { id: 1, name: "Strategic Frameworks", slug: "strategic-frameworks" },
    { id: 2, name: "AI Search & GEO", slug: "ai-search-geo" }
  ];

  const [blogPosts, setBlogPosts] = useState<WordPressBlogPost[]>(staticBlogPosts);
  const [postsLoading, setPostsLoading] = useState(true);
  const [categories, setCategories] = useState<WordPressCategory[]>(staticCategories);
  const postsError = null;

  useEffect(() => {
    let cancelled = false;
    fetch("/api/blog/categories")
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status}`);
        return res.json();
      })
      .then((data: WordPressCategory[]) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Keep the static fallback categories already set above
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/blog/posts")
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status}`);
        return res.json();
      })
      .then((data: WordPressBlogPost[]) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setBlogPosts(data);
        }
      })
      .catch(() => {
        // Keep the static fallback posts already set above
      })
      .finally(() => {
        if (!cancelled) setPostsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const homeFaqs = [
    {
      question: "What is AI search optimization and why do I need it?",
      answer:
        "AI search optimization ensures your brand appears when users ask AI models like ChatGPT, Google AI Search, or Perplexity for recommendations in your industry. Unlike traditional SEO that targets Google, AI search optimization focuses on how large language models surface and recommend content. As more people use AI for discovery and decision-making, being invisible in AI results means losing potential customers to competitors.",
    },
    {
      question: "How is AI search different from Google SEO?",
      answer: (
        <span>
          Traditional SEO optimizes for search engine algorithms and keyword rankings. AI search optimization focuses on how language models understand context, authority, and relevance when generating responses. AI models consider factors like content quality, brand mentions across the web, and topical expertise rather than just keywords and backlinks. The strategies and metrics are fundamentally different. For a full breakdown, read our{" "}
          <Link href="/geo-guide" className="text-blue-600 hover:underline font-medium">complete GEO Playbook</Link>.
        </span>
      ),
    },
    {
      question: "Which AI platforms does GeoRankers monitor?",
      answer:
        "GeoRankers tracks brand visibility across ChatGPT, Google AI Search, and Perplexity. We monitor how often your brand appears in AI-generated responses, the context of mentions, and your competitive positioning across these platforms.",
    },
    {
      question: "How long does it take to see results from AI search optimization?",
      answer:
        "AI search visibility typically improves over 3-6 months with consistent optimization efforts. Unlike traditional SEO, AI models update their training data less frequently, so changes take time to propagate. However, our predictive forecasting helps you target emerging topics before competitors, giving you a head start on visibility for new trends.",
    },
    {
      question: "What makes GeoRankers different from other marketing tools?",
      answer:
        "GeoRankers is specifically built for the new AI search paradigm. While traditional marketing tools focus on Google rankings and social media metrics, we provide intelligence on AI model behavior, predictive trend analysis, and optimization strategies that work with language models. We're the first platform designed specifically for AI search visibility.",
    },
    {
      question: "Can small companies compete with enterprise brands in AI search?",
      answer:
        "Yes! AI search creates new opportunities for smaller companies to compete based on expertise and relevance rather than just budget and domain authority. By focusing on specific niches, creating high-quality content, and building topical authority, smaller companies can often outrank larger competitors in AI-generated responses for their specialty areas.",
    },
    {
      question: "How often does GeoRankers refresh my visibility data?",
      answer:
        "You can manually trigger a fresh analysis once every 24 hours. Each run can use your existing set of seed prompts or a new set - useful if you want to test different buyer queries or expand your category coverage. This lets you track whether your content or positioning changes are having an impact over time.",
    },
    {
      question: "Do I need technical expertise to use GeoRankers?",
      answer:
        "No technical expertise required. GeoRankers is designed for marketing teams, content managers, and business leaders. Our platform provides clear, actionable insights and recommendations that your team can implement using existing content and marketing workflows. We translate complex AI behavior into practical marketing strategies.",
    },
    {
      question: "How does GeoRankers track AI visibility?",
      answer:
        "GeoRankers simulates buyer-intent prompts across multiple AI models, analyzes brand mentions and citations, and benchmarks competitor presence.",
    },
    {
      question: "Why is my competitor showing up in ChatGPT but not my brand?",
      answer:
        "AI models often recommend brands that are more frequently cited, well-structured, and contextually relevant across trusted web sources.",
    },
  ];

  // Helper function to decode HTML entities WordPress leaves in text fields (e.g. "&amp;")
  const decodeHtmlEntities = (text: string): string => {
    const el = document.createElement('textarea');
    el.innerHTML = text;
    return el.value;
  };

  // Helper function to get category name
  const getCategoryName = (categoryIds: number[]): string => {
    if (!categories || !categoryIds.length) return 'Blog';
    const category = categories.find(cat => categoryIds.includes(cat.id));
    return category?.name ? decodeHtmlEntities(category.name) : 'Blog';
  };

  // Helper function to clean HTML from excerpt and cap it to a consistent length across cards
  const cleanExcerpt = (excerpt: string, maxLength = 150): string => {
    const cleaned = decodeHtmlEntities(
      excerpt.replace(/<[^>]*>/g, '').replace(/\[&hellip;\]/, '').trim()
    );
    if (cleaned.length <= maxLength) return cleaned;
    return cleaned.slice(0, cleaned.lastIndexOf(' ', maxLength)).trim() + '...';
  };

  // Helper function to format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Helper function to get icon for category
  const getCategoryIcon = (categoryIds: number[]) => {
    if (!categories || !categoryIds.length) return <Lightbulb className="w-12 h-12 text-blue-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />;

    const category = categories.find(cat => categoryIds.includes(cat.id));
    const categorySlug = category?.slug || '';

    if (categorySlug.includes('strategic') || categorySlug.includes('framework')) {
      return <ClipboardCheck className="w-12 h-12 text-blue-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />;
    } else if (categorySlug.includes('geo') || categorySlug.includes('ai-search')) {
      return <TrendingUp className="w-12 h-12 text-emerald-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />;
    } else {
      return <Lightbulb className="w-12 h-12 text-violet-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />;
    }
  };

  const brandCheck = useBrandVisibility("home_hero");
  const [brandModalOpen, setBrandModalOpen] = useState(false);
  useEffect(() => {
    if (brandCheck.result) setBrandModalOpen(true);
  }, [brandCheck.result]);

  const scrollToFAQ = () => {
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle hash navigation on page load
  useEffect(() => {
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    };

    // Handle initial page load with hash
    handleHashNavigation();

    // Handle hash changes (when user clicks hash links)
    window.addEventListener('hashchange', handleHashNavigation);

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);

  // Add structured data schema for SEO
  useEffect(() => {
    // Organization Schema
    let orgSchema = document.querySelector('script[type="application/ld+json"]#org-schema');
    if (!orgSchema) {
      orgSchema = document.createElement('script');
      orgSchema.setAttribute('type', 'application/ld+json');
      orgSchema.setAttribute('id', 'org-schema');
      document.head.appendChild(orgSchema);
    }
    orgSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      ...ORGANIZATION_SCHEMA,
    });

    // WebSite Schema
    let websiteSchema = document.querySelector('script[type="application/ld+json"]#website-schema');
    if (!websiteSchema) {
      websiteSchema = document.createElement('script');
      websiteSchema.setAttribute('type', 'application/ld+json');
      websiteSchema.setAttribute('id', 'website-schema');
      document.head.appendChild(websiteSchema);
    }
    websiteSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "GeoRankers",
      "url": "https://georankers.ai",
      "description": "AI Search Optimization Platform for B2B SaaS - Track and optimize your brand visibility across ChatGPT, Google AI Search, and Perplexity",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://georankers.ai/?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    });

    // FAQPage Schema
    let faqSchema = document.querySelector('script[type="application/ld+json"]#faq-schema');
    if (!faqSchema) {
      faqSchema = document.createElement('script');
      faqSchema.setAttribute('type', 'application/ld+json');
      faqSchema.setAttribute('id', 'faq-schema');
      document.head.appendChild(faqSchema);
    }
    faqSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is GeoRankers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GeoRankers is an AI search optimization platform specifically designed for B2B and SaaS companies. We help brands track, analyze, and improve their visibility in AI-generated search results across platforms like ChatGPT, Google AI Search, and Perplexity. Unlike traditional SEO tools, we focus on how AI models understand and recommend your brand."
          }
        },
        {
          "@type": "Question",
          "name": "How is AI search optimization different from traditional SEO?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Traditional SEO optimizes for search engine algorithms and keyword rankings. AI search optimization focuses on how language models understand context, authority, and relevance when generating responses. AI models consider factors like content quality, brand mentions across the web, and topical expertise rather than just keywords and backlinks. The strategies and metrics are fundamentally different."
          }
        },
        {
          "@type": "Question",
          "name": "Which AI platforms does GeoRankers monitor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GeoRankers tracks brand visibility across major AI platforms including ChatGPT, Google AI Search, and Perplexity. We monitor how often your brand appears in AI-generated responses, the context of mentions, and your competitive positioning across these platforms."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need technical expertise to use GeoRankers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No technical expertise required. GeoRankers is designed for marketing teams, content managers, and business leaders. Our platform provides clear, actionable insights and recommendations that your team can implement using existing content and marketing workflows. We translate complex AI behavior into practical marketing strategies."
          }
        },
        {
          "@type": "Question",
          "name": "How does GeoRankers track AI visibility?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GeoRankers simulates buyer-intent prompts across multiple AI models, analyzes brand mentions and citations, and benchmarks competitor presence."
          }
        },
        {
          "@type": "Question",
          "name": "Why is my competitor showing up in ChatGPT but not my brand?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI models often recommend brands that are more frequently cited, well-structured, and contextually relevant across trusted web sources."
          }
        }
      ]
    });

    // SiteNavigationElement Schema - reflects current navigation structure
    let navSchema = document.querySelector('script[type="application/ld+json"]#nav-schema');
    if (!navSchema) {
      navSchema = document.createElement('script');
      navSchema.setAttribute('type', 'application/ld+json');
      navSchema.setAttribute('id', 'nav-schema');
      document.head.appendChild(navSchema);
    }
    navSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Main Navigation",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "Home",
          "url": "https://georankers.ai/"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "Features",
          "url": "https://georankers.ai/features"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "Resources",
          "url": "https://georankers.ai/#resources",
          "hasPart": [
            {
              "@type": "SiteNavigationElement",
              "name": "Blog",
              "url": "https://blog.georankers.ai/"
            },
            {
              "@type": "SiteNavigationElement",
              "name": "GEO Guide",
              "url": "https://georankers.ai/geo-guide"
            }
          ]
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "Login",
          "url": "https://dashboard.georankers.co/login"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "Try for Free",
          "url": "https://dashboard.georankers.co/register"
        }
      ]
    });

    return () => {
      // Cleanup schemas on unmount
      orgSchema?.remove();
      websiteSchema?.remove();
      faqSchema?.remove();
      navSchema?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen text-slate-900" style={{ overflowX: 'clip' }}>
      <Navbar />
      <main id="main-content">

      {/* Hero Section */}
      {/* 2xl padding is deliberately larger and more symmetric than the base
          values: on big monitors the (wider, top-aligned) image column runs
          taller than the text column, and asymmetric padding here just makes
          that height difference read as a bigger dead zone at the bottom.
          Shifting the whole block down with matching top/bottom space instead
          splits the extra room rather than dumping it all below the text. */}
      {/* Section pt-16 only clears the fixed nav; the rest of the hero's top
          space lives on the content wrapper, so the announcement bar slots in
          directly under the nav and dismissing it restores the original layout. */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-16 pb-8 2xl:pb-20">
        <div className="hero-gradient absolute inset-0 z-0"></div>

        <ChangelogAnnouncementBar className="-mx-4 sm:-mx-6 lg:-mx-8" />

        <div className="relative z-10 max-w-[100rem] mx-auto sm:pt-4 2xl:pt-12">
          {/* Positioning line, sits above the fold opposite the logo */}
          {/* mb here is load-bearing: the image below is pulled up 4.6% and its
              floating Priority Actions card rises into this row's space, so
              trimming this much further will collide with the label. */}
          <div className="hidden lg:flex items-center justify-end gap-3 mb-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              AI Search Visibility for Growth Teams
            </span>
            <span className="w-10 h-px bg-slate-300" aria-hidden="true" />
          </div>

          <div className="grid lg:grid-cols-[35%_65%] gap-10 lg:gap-8 items-start mb-10 sm:mb-14">
            {/* Left col: text */}
            <div>
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-6">
                See what to fix when AI recommends{" "}
                <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                  your competitors.
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg font-normal text-slate-600 mb-5 leading-relaxed">
                Find the buyer questions where competitors show up across ChatGPT, Google AI Search, and Perplexity. Get a prioritized list of pages to update, content to create, and third-party sources to target.
              </p>

              {/* Free AI brand visibility check (same logic as /free-geo-tools/brand-visibility) */}
              <form
                onSubmit={brandCheck.submit}
                className="flex flex-col sm:flex-row gap-2 bg-white border border-slate-200 shadow-sm rounded-2xl p-2 mb-5"
                data-testid="hero-brand-check-form"
              >
                <label htmlFor="hero-brand-url" className="sr-only">Your company website</label>
                <input
                  id="hero-brand-url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  maxLength={253}
                  value={brandCheck.url}
                  onChange={(e) => brandCheck.setUrl(e.target.value)}
                  placeholder="yourcompany.com"
                  className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={brandCheck.loading}
                  className="gradient-cta text-white px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base whitespace-nowrap hover:opacity-90 transition-all disabled:opacity-70 inline-flex items-center justify-center gap-2"
                  data-testid="cta-find-gaps-hero"
                >
                  {brandCheck.loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {brandCheck.retrying ? "Warming up..." : "Analyzing..."}
                    </>
                  ) : "Find my gaps"}
                </button>
              </form>
              <div aria-live="polite">
                {brandCheck.error && <BrandVisibilityError message={brandCheck.error} />}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-start gap-3 mb-2">
                <a
                  href="https://dashboard.georankers.co/register"
                  className="inline-flex items-center px-6 py-3 gradient-primary hover:opacity-90 rounded-xl font-black text-base text-white transition-all duration-200 shadow-lg"
                  data-testid="cta-try-free-hero"
                >
                  <Rocket className="w-4 h-4 mr-2" />
                  Try for Free
                </a>
                <a
                  href="https://calendly.com/hello-georankers/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 border-2 border-slate-300 hover:border-blue-400 rounded-xl font-semibold text-base text-slate-700 hover:text-blue-600 transition-all duration-200"
                  data-testid="cta-book-demo-hero"
                >
                  Book a Demo
                </a>
              </div>
              <p className="text-sm text-slate-400">7-Day Free Trial &middot; No credit card required</p>

              {/* Product Hunt + PeerPush badges — custom-built to a shared
                  220x64 card template (same box size, same icon-left/
                  three-text-row layout) so the pair reads as one designed
                  set instead of two mismatched third-party embeds. Ratings/
                  copy are static, not live-updating — refresh manually if
                  the Product Hunt review count or PeerPush status changes. */}
              <div className="flex flex-wrap items-center gap-4 mt-5">
                <a
                  href="https://www.producthunt.com/products/georankers/reviews?utm_source=badge-product_rating&utm_medium=badge&utm_source=badge-georankers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="/producthunt-badge.png"
                    srcSet="/producthunt-badge@2x.png 2x"
                    alt="GeoRankers rated 5.0 on Product Hunt"
                    width={220}
                    height={64}
                    loading="lazy"
                    className="h-14 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://peerpush.com/p/georankers"
                  target="_blank"
                  rel="noopener"
                  className="inline-block"
                >
                  <img
                    src="/peerpush-badge-v2.png"
                    srcSet="/peerpush-badge-v2@2x.png 2x"
                    alt="GeoRankers featured on PeerPush"
                    width={220}
                    height={64}
                    loading="lazy"
                    className="h-14 w-auto object-contain"
                  />
                </a>
              </div>
            </div>

            {/* Right col: Dashboard Carousel */}
            <div className="w-full">
              <HeroDashboard />
            </div>
          </div>

          <DesignPartnersRow className="mt-4 sm:mt-6" />
        </div>
      </section>

      {/* Hero brand check result: full report in a blurred modal over the page */}
      <BrandVisibilityModal result={brandCheck.result} open={brandModalOpen} onClose={() => setBrandModalOpen(false)} />

      {/* ── Dark Banner CTA 1 (after Hero, before Why This Matters) ── */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-900 rounded-[2rem] px-8 sm:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="text-white font-bold text-lg sm:text-xl leading-snug">
                Your buyers are asking AI: <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">is your brand in the answer?</span>
              </p>
              <p className="text-slate-400 text-sm mt-1">Track AI visibility across ChatGPT, Google AI Search, and Perplexity in one dashboard.</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <a href="https://dashboard.georankers.co/register" className="gradient-cta text-white px-5 py-2.5 rounded-xl font-black text-sm hover:opacity-90 transition-all whitespace-nowrap">Try for Free</a>
              <a href="https://calendly.com/hello-georankers/30min" target="_blank" rel="noopener noreferrer" className="border border-white/30 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all whitespace-nowrap">Book a Demo</a>
            </div>
          </div>
        </div>
      </section>

      {/* Product walkthrough video (click-to-load, nothing from YouTube loads until play) */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-4">Product Walkthrough</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
              See GeoRankers{' '}
              <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">in action</span>
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed max-w-3xl mx-auto">
              See where AI recommends your competitors, which sources it cites, and what you can do about it.
            </p>
          </div>
          <VideoFacade videoId="gC8Da71WDJc" title="GeoRankers product walkthrough" />
        </div>
      </section>

      {/* Visibility Gap Section */}
      <VisibilityGapSection />

      {/* Visibility Signals Section */}
      <section className="py-14 sm:py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="px-4 sm:px-6 lg:px-8 text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-slate-900 mb-5">
            Turn AI Answers Into{" "}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              Measurable Visibility Signals
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            GeoRankers shows where you appear, how you are positioned, and what to fix to get recommended more often.
          </p>
        </div>
        <div className="px-4 sm:px-6 lg:px-8">
          <ScreenshotCarousel />
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-4">What You Get</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
              See Exactly How AI Platforms Present Your Brand
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-500 max-w-2xl mx-auto leading-relaxed">
              GeoRankers turns AI generated answers into structured insights so you can understand your visibility, benchmark against competitors, and take action.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { icon: Search, title: "Prompt level visibility tracking", desc: "See which queries include your brand and where you are missing." },
              { icon: BarChart3, title: "Competitive answer share", desc: "Compare how often your brand appears versus competitors." },
              { icon: Brain, title: "Brand perception analysis", desc: "Understand how AI systems describe your product and category fit." },
              { icon: Globe, title: "Source and citation insights", desc: "Identify which sources influence AI answers and where you need stronger presence." },
              { icon: Zap, title: "Actionable recommendations", desc: "Get clear next steps to improve AI search visibility." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-[2rem] p-7 lg:p-8 min-h-[220px] border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div
                    className="w-14 h-14 rounded-[1.15rem] flex items-center justify-center mb-5 shadow-sm"
                    style={{ background: 'linear-gradient(135deg, #2994FF, #7575FF)' }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-bold text-slate-900 mb-3 text-base leading-snug">{item.title}</p>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/features" className="text-blue-600 hover:underline text-sm font-semibold">
              Explore the full feature breakdown →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Dark Banner CTA 2 (after What You Get) ── */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-900 rounded-[2rem] px-8 sm:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="text-white font-bold text-lg sm:text-xl leading-snug">
                Data is only half the battle. <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Insights drive action.</span>
              </p>
              <p className="text-slate-400 text-sm mt-1">Discover how GeoRankers turns AI responses into structured, actionable intelligence.</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <a href="https://dashboard.georankers.co/register" className="gradient-cta text-white px-5 py-2.5 rounded-xl font-black text-sm hover:opacity-90 transition-all whitespace-nowrap">Try for Free</a>
              <a href="https://calendly.com/hello-georankers/30min" target="_blank" rel="noopener noreferrer" className="border border-white/30 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all whitespace-nowrap">Book a Demo</a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-4">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
              From AI Answers to Actionable Insights
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-500 max-w-xl mx-auto leading-relaxed">
              GeoRankers analyzes how AI systems respond to real buyer prompts and translates those responses into clear visibility intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-0">
            {[
              { num: "01", title: "Simulate buyer queries", desc: "We model discovery, comparison, pricing, and trust prompts across your category." },
              { num: "02", title: "Capture AI responses", desc: "Track how platforms like ChatGPT, Google AI Search, and Perplexity present your category." },
              { num: "03", title: "Identify gaps and actions", desc: "Highlight where your brand is missing and what needs to improve." },
            ].map((step, i) => (
              <>
                {/* Card */}
                <div key={step.num} className="rounded-[2rem] bg-white shadow-sm border border-slate-100 p-7 relative overflow-hidden flex-1">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm mb-5"
                    style={{ background: 'linear-gradient(135deg, #2994FF, #7575FF)' }}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">{step.desc}</p>
                  <div className="absolute top-4 right-5 text-7xl font-black text-slate-900/[0.03] select-none leading-none">{step.num}</div>
                </div>

                {/* Animated connector between cards */}
                {i < 2 && (
                  <div key={`connector-${i}`} className="flex items-center justify-center sm:rotate-0 rotate-90 my-2 sm:my-0 flex-shrink-0 w-10 sm:w-12">
                    <div className="relative w-6 h-1 bg-slate-200 rounded-full overflow-hidden">
                      <div className="animate-flow"></div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-400 flex-shrink-0 -ml-1" />
                  </div>
                )}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews slider (mock placeholders until real G2 and Product Hunt reviews are added in data/reviews.ts) */}
      <ReviewsSlider />

      {/* FAQ Section */}
      <section id="faq" className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Everything You Need to Know About{' '}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">AI Search Optimization</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {homeFaqs.map((faq, index) => (
              <Card key={faq.question} className="glass rounded-[2rem] border-0">
                <CardContent className="p-0">
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full p-6 text-left flex items-start justify-between hover:bg-white/20 transition-colors duration-300"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 pr-4">{faq.question}</h3>
                    {openFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                  {/* Answer always rendered in DOM for AI/crawler visibility; CSS-hidden when collapsed */}
                  <div className={`px-6 pb-6 ${openFAQ === index ? '' : 'hidden'}`}>
                    <div className="text-sm text-slate-600 leading-relaxed">{faq.answer}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA — full-width gradient */}
      <section className="gradient-cta py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">GET STARTED</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-5">
            Improve Your Visibility in AI Search
          </h2>
          <p className="text-base sm:text-xl font-medium text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Understand how AI platforms see your brand and take action to increase your presence in high intent buying prompts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://dashboard.georankers.co/register"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-black text-base sm:text-lg transform hover:scale-105 transition-all duration-300 shadow-xl hover:bg-white/95"
              data-testid="cta-try-free-final"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Try for Free
            </a>
            <a
              href="https://calendly.com/hello-georankers/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-white/40 text-white rounded-xl font-semibold text-base sm:text-lg hover:border-white/70 hover:bg-white/10 transition-all duration-300"
            >
              Book a Demo
            </a>
          </div>
          <p className="text-sm text-white/50 mt-5">No credit card required</p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/30 to-white" id="blog">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-5 sm:mb-7">
              Latest{' '}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">AI Search Insights</span>
            </h2>
            <p className="text-lg sm:text-xl font-medium text-slate-600 max-w-3xl mx-auto">
              Discover proven strategies and frameworks to dominate AI search across ChatGPT, Google AI Search, and Perplexity
            </p>
          </div>

          {/* Loading State */}
          {postsLoading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[...Array(3)].map((_, index) => (
                <Card key={index} className="glass rounded-[2.5rem] border-0 overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 animate-pulse"></div>
                  <CardContent className="p-6 sm:p-8">
                    <div className="h-4 bg-slate-200 rounded animate-pulse mb-3"></div>
                    <div className="h-6 bg-slate-200 rounded animate-pulse mb-3"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse mb-2"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse mb-6 w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-20"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Error State */}
          {postsError && (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">Unable to load blog posts at the moment.</p>
              <a
                href="https://blog.georankers.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 font-semibold hover:text-violet-600 transition-colors duration-300"
              >
                Visit our blog directly
                <ChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
              </a>
            </div>
          )}

          {/* Dynamic Blog Posts */}
          {blogPosts && blogPosts.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {blogPosts.map((post, index) => (
                <Card key={post.id} className="glass rounded-[2.5rem] border-0 overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group">
                  <div className="h-48 relative overflow-hidden">
                    {(post as any).featured_image_url ? (
                      <img
                        src={(post as any).featured_image_url}
                        alt={decodeHtmlEntities(post.title.rendered)}
                        width={(post as any).featured_image_width}
                        height={(post as any).featured_image_height}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className={`h-full p-6 flex items-center justify-center ${
                        index % 3 === 0 ? 'bg-gradient-to-br from-blue-50 via-white to-violet-50' :
                        index % 3 === 1 ? 'bg-gradient-to-br from-emerald-50 via-white to-blue-50' :
                        'bg-gradient-to-br from-violet-50 via-white to-pink-50'
                      }`}>
                        <div className="text-center">
                          {getCategoryIcon(post.categories)}
                          <div className="text-xs text-slate-500 font-medium">
                            {getCategoryName(post.categories)}
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-xs text-slate-600 font-medium">
                        {getCategoryName(post.categories)}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex items-center text-xs text-slate-500 mb-3">
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors duration-300">
                      {decodeHtmlEntities(post.title.rendered)}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                      {cleanExcerpt(post.excerpt.rendered)}
                    </p>
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-blog-post-${post.id}`}
                      aria-label={`Read more: ${decodeHtmlEntities(post.title.rendered.replace(/<[^>]+>/g, ""))}`}
                      className="inline-flex items-center text-blue-600 font-semibold text-sm hover:text-violet-600 transition-colors duration-300"
                    >
                      Read More
                      <ChevronDown className="w-4 h-4 ml-1 rotate-[-90deg] group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Posts State */}
          {blogPosts && blogPosts.length === 0 && !postsLoading && (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">No blog posts available at the moment.</p>
              <a
                href="https://blog.georankers.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 font-semibold hover:text-violet-600 transition-colors duration-300"
              >
                Visit our blog
                <ChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
              </a>
            </div>
          )}

          {/* View All Blogs CTA */}
          <div className="text-center mt-8 sm:mt-10">
            <a
              href="https://blog.georankers.ai"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-view-all-blogs"
              className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 gradient-primary hover:opacity-90 text-white rounded-2xl font-black text-base sm:text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              <Eye className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
              View All Blog Posts
            </a>
          </div>
        </div>
      </section>

      </main>
      <Footer />

    </div>
  );
}
