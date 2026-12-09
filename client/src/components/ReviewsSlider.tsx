import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { REVIEWS, REVIEWS_ARE_PLACEHOLDERS } from "@/data/reviews";

// Dependency-free slider: CSS scroll-snap does the sliding, so the cards are real
// HTML (visible to crawlers and prerendered) and swipe works natively on touch.
// The arrows and dots only scroll the track. The review platform is deliberately not
// shown on the cards; the reviewer's name links to the original review when one is set.

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function ReviewsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const step = (direction: 1 | -1) => {
    const next = Math.min(REVIEWS.length - 1, Math.max(0, active + direction));
    scrollToIndex(next);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = (track.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
    const index = Math.round(track.scrollLeft / (cardWidth + 24));
    setActive(Math.min(REVIEWS.length - 1, Math.max(0, index)));
  };

  return (
    <section
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-4">Reviews</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
            What Our Users Say
          </h2>
          {REVIEWS_ARE_PLACEHOLDERS && (
            <p className="inline-block mt-4 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700">
              Mock placeholder: replace with real reviews before publishing
            </p>
          )}
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {REVIEWS.map((review, i) => (
              <figure
                key={i}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${REVIEWS.length}`}
                className="snap-start shrink-0 basis-[88%] sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)] rounded-[2rem] bg-white border border-slate-100 shadow-sm p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-200" aria-hidden="true" />
                </div>

                <blockquote className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed flex-1">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3">
                  {review.photo ? (
                    <img
                      src={review.photo}
                      alt={review.name}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-11 h-11 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-sm font-black text-white"
                      style={{ background: "linear-gradient(135deg, #2994FF, #7575FF)" }}
                    >
                      {initials(review.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900">
                      {review.href ? (
                        <a
                          href={review.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {review.name}
                        </a>
                      ) : (
                        review.name
                      )}
                    </p>
                    <p className="text-xs font-medium text-slate-500 leading-snug">{review.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={active === 0}
            aria-label="Previous review"
            className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-blue-500" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={active === REVIEWS.length - 1}
            aria-label="Next review"
            className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
