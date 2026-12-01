// Bug-excuse entry: pleads one classic defense before the judge.
// Node 22, standard library only, no network and no input files.
// The sprint gate is tight — 1 to 120 UTF-8 characters, blank
// text refused — so the excuse is measured before writing and
// the stored copy is measured again after a read-back check.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner: an impossible-conditions stack — leap day, an
// Ohio timezone, one Dave — undone by Dave inside nine minutes.
const EXCUSE =
  "In my defense, my bug needs February 29th, a timezone in Ohio, and one user named Dave. Dave found it in nine minutes.";

const LIMIT = 120;

// Count code points so the rehearsal measurement matches the gate.
function lengthInChars(value: string): number {
  return Array.from(value).length;
}

// Raise on the first breach; an invalid excuse never reaches disk.
function screenExcuse(candidate: string): void {
  const size = lengthInChars(candidate);
  if (size === 0) {
    throw new Error("excuse is empty");
  }
  if (size > LIMIT) {
    throw new Error(`excuse runs ${size} characters, past the ${LIMIT} sprint cap`);
  }
  if (candidate.trim() === "") {
    throw new Error("excuse is whitespace only");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("excuse must stay on a single line");
  }
}

// The grader reads /output; rehearsals point the folder elsewhere.
function pickFolder(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override && override.length > 0 ? override : "/output";
}

function plead(): void {
  screenExcuse(EXCUSE);
  const folder = pickFolder();
  mkdirSync(folder, { recursive: true });
  const destination = join(folder, "entry.txt");
  writeFileSync(destination, EXCUSE, "utf8");
  // Demand the stored text match the excuse exactly, then screen
  // the stored copy too, so the judged bytes are proven twice.
  const stored = readFileSync(destination, "utf8");
  if (stored !== EXCUSE) {
    throw new Error("stored excuse differs from the intended plea");
  }
  screenExcuse(stored);
}

plead();
