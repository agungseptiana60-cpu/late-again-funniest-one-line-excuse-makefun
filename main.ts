// Entry program for the make.fun bounty
// "Late Again: Funniest One-Line Excuse"
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c).
//
// One single line, the funniest excuse for turning up late to work.
// The judge compares lines two at a time, most important first: it
// must read as a real excuse for being late, earn its laugh in the
// words themselves, keep a straight face as if said to a boss, find
// a premise the rest of the field will not use, and stay tight.
//
// My angle is an accidental flash mob. The field will be full of
// alarms, traffic and dogs, so I avoid all three. Instead the
// speaker gets swept into a street dance they never asked to join,
// and the joke is the escalation: by the time they have learned the
// steps, they are leading the performance. It reads like something
// a person would deadpan to a boss, it lands on its own with no
// setup or follow-up, and the premise is one the field is unlikely
// to repeat.
//
// All this program has to do is write that line to entry.txt in the
// output directory the grader points at, and fail loudly if the text
// ever stops fitting the gate (empty, or 160 characters or more).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Sorry I'm late — I got swept into a flash mob, and by the time I learned the dance, I was leading it.";

if (line.length === 0 || line.length >= 160) {
  console.error(`Line must be 1-159 characters, got ${line.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters).`);
