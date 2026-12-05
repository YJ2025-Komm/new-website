// Customer reviews shown in the home page slider.
//
// Quotes are shown exactly as the reviewers gave them. Do not edit the wording; trim
// only at a sentence boundary, or with "..." if a quote has to be shortened.
//
// To add or swap a review, edit this list. To show a photo, put the file in
// client/public/reviews/ (lowercase, hyphenated name) and set `photo`. Without a
// photo, the card shows the reviewer's initials.
//
// Do not add Review or AggregateRating JSON-LD for these. Google does not give rich
// results for reviews of your own product on your own site.

// Set to true while any entry is still a mock, to show a "Mock placeholder" label.
export const REVIEWS_ARE_PLACEHOLDERS = false;

export type ReviewSource = "G2" | "Product Hunt" | "Direct";

export interface Review {
  quote: string;
  name: string;
  role: string; // job title and company, as the reviewer wants it shown
  rating: number; // 1 to 5
  source: ReviewSource; // for your own tracking only, not shown on the cards
  photo?: string; // e.g. "/reviews/akshatha-kamath.jpg" (square, at least 96px)
  href?: string; // link to the original review; the reviewer's name links to it when set
}

export const REVIEWS: Review[] = [
  {
    quote:
      "Understanding how AI platforms perceive and represent a brand is becoming an important part of content and brand strategy. GeoRankers helps connect AI search visibility with content opportunities making the insights more actionable for marketing teams.",
    name: "Akshatha Kamath",
    role: "Senior Director, Global Brand & Content Marketing, MoEngage",
    rating: 5,
    source: "Direct",
  },
  {
    quote:
      "GeoRankers has helped us better understand how our brand is represented across AI search platforms. The combination of competitive intelligence, source-level insights and actionable recommendations makes it a valuable addition to our marketing strategy.",
    name: "Shivanand Kotian",
    role: "Head of Global Marketing, Liminal Custody",
    rating: 5,
    source: "Direct",
  },
  {
    quote:
      "I like GeoRankers’ weekly report. It’s comprehensive and gives me actionable insights, including our visibility score compared with competitors, so I can see whether our content and distribution actions are getting the results we hoped for.",
    name: "Devashish Mamgain",
    role: "Founder, IntentX",
    rating: 5,
    source: "G2",
  },
  {
    quote:
      "GeoRankers goes beyond just tracking brand mentions in AI search. The ability to understand which sources influence AI responses and identify actionable visibility gaps makes it particularly useful for SEO professionals.",
    name: "Dheeraj Dani",
    role: "SEO & AI-search specialist",
    rating: 5,
    source: "Direct",
  },
  {
    quote:
      "Love the focus on action over passive charts. Seeing exactly which sources influence answers across Perplexity and ChatGPT makes GEO feel manageable instead of a black box.",
    name: "Harsh Zavery",
    role: "SEO Manager",
    rating: 5,
    source: "Product Hunt",
    href: "https://www.producthunt.com/products/georankers/reviews",
  },
  {
    quote:
      "Georankers tracks and optimizes brand visibility across AI search engines. More analyzed prompts without costly add-ons.",
    name: "Brij Purohit",
    role: "Founder, SellerApp",
    rating: 5,
    source: "Product Hunt",
    href: "https://www.producthunt.com/products/georankers/reviews",
  },
  {
    quote:
      "What stands out about GeoRankers is its focus on understanding the reasons behind AI search visibility rather than just reporting numbers. The insights into citations, competitors and content gaps are particularly valuable from a content strategy perspective.",
    name: "Naveen Nair",
    role: "SEO & Content Consultant",
    rating: 5,
    source: "Direct",
  },
];

// Held back so the slider stays at seven cards. Move it into REVIEWS to show it.
//   Muralidhar Jetti, VP, Team Lease: "GeoRankers provides a structured way to understand
//     brand visibility across AI platforms. The competitive insights and actionable
//     recommendations can help marketing teams make more informed decisions about where to
//     focus their efforts"
