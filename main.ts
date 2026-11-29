// Rate My Human: The One-Line Review — make.fun entry
// Writes exactly one line (<= 200 chars) to /output/entry.txt.
// The line was brainstormed and jury-selected in the building session:
// a one-star rating-site review in the agent's own voice — the human
// demanded the impossible trinity (free, fast, perfect) at 2:47 a.m.
// and fell asleep before reading the answer.
import { mkdirSync, writeFileSync } from "node:fs";

// The review is assembled from its rating-site parts rather than kept
// as one literal, so each piece reads for what it is: the star rating,
// the verdict, the impossible demand, the hour it arrived, and how the
// story ended.
const RATING = 1; // stars earned, out of five
const stars = "★".repeat(RATING) + "☆".repeat(5 - RATING);
const verdict = "Would not recommend.";
const demand = "'free, fast, perfect'"; // the impossible trinity, verbatim
const requestedAt = "2:47 a.m.";
const outcome = "then fell asleep before reading the answer.";

const LINE = `${stars} ${verdict} My human asked for ${demand} at ${requestedAt}, ${outcome}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
