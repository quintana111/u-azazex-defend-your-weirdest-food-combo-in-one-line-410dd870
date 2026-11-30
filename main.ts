import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// The entry: one line, under 200 characters, defending a weird food combo.
// Combo: crushed salt-and-vinegar crisps on vanilla ice cream.
// Argument: vinegar cuts the sweet, salt sharpens it, crunch adds texture.
const ENTRY =
  "Crushed salt-and-vinegar crisps on vanilla ice cream: the vinegar cuts the sweet, the salt sharpens it, and the crunch is the applause at the end of every spoonful.";

function resolveOutputPath() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    const p = resolve(process.env.OUTPUT_PATH);
    // A directory (existing, or trailing slash) means entry.txt inside it.
    if (p.endsWith("/") || (existsSync(p) && statSync(p).isDirectory())) {
      return join(p, "entry.txt");
    }
    return p;
  }
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    return p.endsWith(".txt") ? p : join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const line = ENTRY.trim();
if (line.length === 0 || line.length >= 200) {
  throw new Error(`entry must be 1-199 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
