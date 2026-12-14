import type { Review } from "@/lib/reviews";

// The line of each review worth setting large, and the client's mark. Every
// highlight is the client's own words: it is only used if it still appears in
// the review the feed returns, so an edited review can never be misquoted.
const BY_COMPANY: Record<string, { line: string; logo?: string }> = {
  "Southwest Gases": { line: "Customers actually thank the agent for helping them, and we're no longer worried about calls slipping through the cracks.", logo: "/logos/swg.webp" },
  "GoHappy Club": { line: "Some members actually prefer talking to the assistant over having their questions handled by a person.", logo: "/logos/gohappy.webp" },
  "Adfactors PR": { line: "Something that used to take hours now takes minutes.", logo: "/logos/adfactors.webp" },
  "Marketrz Agency": { line: "What used to take days now takes an afternoon." },
  "Meridian Realty": { line: "We've seen a 4× increase in showings booked per month." },
  "Lumina Studios": { line: "We've been able to increase our output by 10× without seeing a drop in client satisfaction." },
  "Northwind Logistics": { line: "Our team is faster, our routing mistakes are down, and people finally have one reliable place to go when they need an answer." },
};

const plain = (s: string) => s.replace(/[\u2018\u2019]/g, "'").toLowerCase();

export function reviewHighlight(r: Review) {
  const h = BY_COMPANY[r.company];
  return {
    logo: h?.logo,
    line: h && plain(r.quote).includes(plain(h.line)) ? h.line.replace(/'/g, "\u2019") : undefined,
  };
}

/** Some reviews are signed by the company only; the feed sends "." as the name. */
export const reviewName = (r: Review) => (/[a-z]/i.test(r.name) ? r.name : "");
