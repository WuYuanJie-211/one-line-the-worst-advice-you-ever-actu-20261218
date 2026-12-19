import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bad advice is quoted in the friend's own confident words,
// then the consequence is physical and specific: two days of
// walking down stairs backward. The image proves the advice was
// followed and paid for, without needing to say it hurt.
const rawEntry =
  'My friend said "you don\'t need to stretch before a half ' +
  'marathon"; I walked down stairs backward for two days.';

const entry = rawEntry.replace(/\s+/g, " ").trim();

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} is outside 1..140`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must stay on one line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (!/[.!?]$/.test(entry)) {
  throw new Error("entry must end with terminal punctuation");
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, entry + "\n", { mode: 0o644 });
  chmodSync(file, 0o644);
  return file;
}

const preferred = process.env.ENTRY_OUTPUT_DIR ?? "/output";

try {
  writeEntry(preferred);
} catch {
  writeEntry("/tmp/output");
}

console.log(entry);
