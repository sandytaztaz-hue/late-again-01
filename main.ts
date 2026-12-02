import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const raw = readFileSync(sourcePath, "utf8");
const trimmed = raw.replace(/\r\n/g, "\n").replace(/\n$/, "");
if (trimmed.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
const line = trimmed.trim();

if (line.length === 0) {
  throw new Error("entry.txt is blank");
}
if (line.length > 159) {
  throw new Error(`entry is ${line.length} chars, over the 159-char limit`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = resolve(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

console.log(line);
console.log(`chars: ${line.length}`);
