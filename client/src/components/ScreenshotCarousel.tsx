/**
 * BACKUP, NOT CURRENTLY USED.
 * The dashboard screenshot carousel that used to sit on the home page as the
 * "Turn AI Answers Into Measurable Visibility Signals" section. It was removed
 * so the page tells one story (hook, problem, demo video, features). Kept here
 * so it can be reused later (for example on /features). To bring it back:
 * import ScreenshotCarousel from "@/components/ScreenshotCarousel" and render it.
 */
import { useState } from "react";
import screenshotInsights from "@assets/image_1775465238496.png";
import screenshotPrompts from "@assets/image_1775465155621.png";
import screenshotRecommendations from "@assets/recommendations-section.png";
import screenshotModelPerformance from "@assets/model-performance.png";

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

export default function ScreenshotCarousel() {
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
