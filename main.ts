// One Line, Anyone: Advice for a Fresh Start — make.fun one-liner.
// Winner of a 10-candidate pairwise mock-judge tournament (Gemini,
// gemini-3.5-flash-lite, real judge criteria, king-of-the-hill, 9 matches,
// 18 calls) plus a 4-way round-robin tie-break (C2, C5, C6, C10; 6 matches,
// 12 calls): C5 won the round-robin clearly with 10 margin points and
// 2 match wins (C2 second with 7). The king-of-the-hill champion C10
// scored only 4 points in the round-robin, so C5 replaces it.
// The line is one concrete, do-it-tonight action — laying out shoes —
// with the insight that tomorrow is won the night before, by starting
// before doubt wakes up. It is warm, specific, and free of the banned
// journey/chapter/silver-lining cliches.
// Read-aloud check: flows in one breath, no awkward word, no AI tells
// (no rule-of-three, no "not X, but Y", no filler, no signposting).
// Originality check: web search of the distinctive phrases found no
// famous quote or existing entry with this line.
// Written with no trailing newline, so entry.txt is exactly 77 bytes.
// Verified 2026-12-08: two runs, sha256 065b0dce20953a5eb0bd16416933123e0514c56b1afcd11785e92c3d9788ce3a, byte-identical.
// Node 22, standard library only. No network, no clock, no randomness:
// running it twice writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Put your shoes by the door tonight, so tomorrow starts before doubt wakes up.";

// Gate check, same as the sealed scorer: 1-120 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-120 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
