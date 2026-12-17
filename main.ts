import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Official ruling: you're both right, both exhausting, and the trophy goes to whoever stops typing first.";

function checkGate(text: string): number {
  const words = text.trim().split(/\s+/).length;
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside gate 1-280`);
  }
  if (words > 25) throw new Error(`entry has ${words} words, over 25`);
  if (text.includes("\n") || text.trim() === "") {
    throw new Error("entry must be one non-blank line");
  }
  return words;
}

function outputDirectory(env: NodeJS.ProcessEnv): string {
  return env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

const words = checkGate(entry);
const outputDir = outputDirectory(process.env);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars, ${words} words`);
