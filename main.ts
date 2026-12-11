// Restart Required to Update: The Honest One-Line Popup — one line,
// at most 199 characters: the restart popup rewritten to be honest
// about what it does to the person hosting the call.
// Writes the line to entry.txt in the output directory and nothing else.
//
// Mechanism: the restore that betrays the host. The popup admits the
// meeting survives the restart — it continues without its host, the
// deck back on slide 1, camera on and background off — and lands its
// punch on the final word: the host returns as Guest. A full scan of
// the field's texts found the saturated families to be 40 unsaved
// tabs, lying minute estimates and decorative snoozes; no scanned
// text used hosting, a slide-1 restore, a camera-on return or a
// guest rejoin, so every concrete detail here is the entry's own.
// Validation is stricter than the sealed gate on purpose: beyond
// length, single-line and non-whitespace, the line must read as the
// popup it rewrites (it opens with the restart demand and names the
// hosted call it interrupts) and must carry no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required. You're hosting the client call. It continues without you, deck on slide 1, camera on, background off — and you return as Guest.";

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
  if (!/hosting the client call/.test(line)) {
    throw new Error("entry.txt must name the hosted call it interrupts");
  }
  if (!/continues without you/.test(line)) {
    throw new Error("entry.txt must keep the meeting-continues turn");
  }
  if (!/slide 1/.test(line) || !/camera on/.test(line) || !/background off/.test(line)) {
    throw new Error("entry.txt must keep its three concrete consequences");
  }
  if (!/return as Guest\.$/.test(line)) {
    throw new Error("entry.txt must land its punch on the final word");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
