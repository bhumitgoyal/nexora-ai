import type { Tone } from "@/lib/tones";

// Each kind of briefing has its own cover colour, on the index and the article.
export const briefingTone = (category: string): Tone =>
  category === "Report" ? "ink" : category === "Position" ? "red" : "sand";
