// Full-width colour bands (see .band-* in globals.css). "paper" is the plain page.
export type Tone = "ink" | "red" | "sand" | "paper";

export const TONE_CLASS: Record<Tone, string> = {
  ink: "band-ink",
  red: "band-red",
  sand: "band-sand",
  paper: "sheet",
};
