import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rawEntry =
  "My barber swore bangs were low-maintenance; three weeks later my forehead had its own weather system, mostly rain.";

const entry = rawEntry.replace(/\s+/g, " ").trim();

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} is outside 1..140`);
}
if (entry.includes("\n")) {
  throw new Error("entry must stay on one line");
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
