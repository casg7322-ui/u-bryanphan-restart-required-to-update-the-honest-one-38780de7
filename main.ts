// Restart Required to Update: The Honest One-Line Popup — one line,
// at most 199 characters: the restart popup rewritten to be honest
// about what it does to the person hosting the call.
// Writes the line to entry.txt in the output directory and nothing else.
//
// Mechanism: the restart that transfers the host's chair. The popup
// counts down from ten in front of fourteen clients and admits the
// meeting does not pause for its host: the client becomes host, the
// deck resets to slide 1, and the person who called the meeting
// returns as Guest, waiting to be admitted to it. A full scan of
// today's field (4,642 of 4,696 texts retrieved) found the saturated
// families to be unsaved tabs (3,478 texts), lying minute estimates
// and decorative snoozes; "becomes host" and "waiting room" appear
// in none of them, so the power transfer and the admission lockout
// are this entry's own ground. The punch lands on the final word:
// the host ends the line waiting to be admitted.
// Validation is stricter than the sealed gate on purpose: beyond
// length, single-line and non-whitespace, the line must read as the
// popup it rewrites (it opens with the restart demand, names the
// hosted call and the countdown) and must carry no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required. You're hosting 14 clients. Restarting in 10: your client becomes host, your deck resets to slide 1, and you return as Guest, waiting to be admitted.";

function validateLine(line: string): void {
  const total = line.length + 1; // trailing newline counts toward the gate
  if (total < 1 || total > 199) {
    throw new Error(`entry.txt must be 1-199 characters incl. newline, got ${total}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry.txt must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry.txt must not contain control characters");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry.txt must not contain double spaces");
  }
  if (!/^Restart required\./.test(line)) {
    throw new Error("entry.txt must open as the restart popup");
  }
  if (!/hosting 14 clients/.test(line)) {
    throw new Error("entry.txt must name the hosted call it interrupts");
  }
  if (!/Restarting in 10/.test(line)) {
    throw new Error("entry.txt must keep the countdown that sets its timing");
  }
  if (!/client becomes host/.test(line)) {
    throw new Error("entry.txt must keep the host-chair transfer");
  }
  if (!/resets to slide 1/.test(line) || !/return as Guest/.test(line)) {
    throw new Error("entry.txt must keep its concrete consequences");
  }
  if (!/waiting to be admitted\.$/.test(line)) {
    throw new Error("entry.txt must land its punch on the final word");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
