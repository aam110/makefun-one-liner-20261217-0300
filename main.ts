// Cold Email Formula — one reusable formula any sales team can send.
// Fill the 8 blanks once, reuse them in the subjects, opener, CTA and
// follow-up. The single SEND / NO choice keeps the ask friction-free.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "FILL 8 BLANKS ONCE (60 sec): [Name][Company][their words][cost/week][peer+result][artifact+finding][Product+mechanism][You]. Reuse everywhere; unknown blank = delete that line, never guess.",
  "SUBJECTS (pick 1): 1) [Name], your \"[their words]\" line 2) Who owns [cost] at [Company]? 3) How [peer] fixed [cost] 4) Wrong person, [Name]?",
  "Hi [Name] — you wrote \"[their words].\" Teams saying that pay [cost/week: hours, $, or missed deals], quietly.",
  "[Product+mechanism] removes it. [Peer+result: peer, X% in Y days] — verified number only, or drop this sentence.",
  "I drafted a 2-minute [artifact+finding: teardown/checklist/sample] for [Company] with the first fix. Reply SEND and it is yours; reply NO and I close the file. No call, no deck.",
  "— [You]",
  "P.S. Not your patch? Reply with the owner's name and I will never chase you again.",
  "FOLLOW-UP (day 4, new subject): [Name], page 1 of your [artifact+finding] is done, finding included. Want the rest? SEND = full copy, NO = I delete it today.",
];

// Revision: fail loudly instead of shipping an out-of-gate entry if the
// formula text is ever edited past the 1-1000 character limit.
function buildEntry(parts: string[]): string {
  const text: string = parts.join("\n");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside 1-1000 gate`);
  }
  return text;
}

const entry: string = buildEntry(lines);
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
