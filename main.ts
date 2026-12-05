// The excuse blurted out the instant prod is gone.
// Writes a single line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

// Everything about the entry lives in one config object.
interface EntrySpec {
  text: string;
  minChars: number;
  maxChars: number;
}

const ENTRY: EntrySpec = {
  text: "The migration ran perfectly. It just ran on production instead of staging.",
  minChars: 1,
  maxChars: 140,
};

// Checks the entry against the competition gate: 1-140 chars, not only whitespace.
function validateEntry(spec: EntrySpec): string {
  const trimmed = spec.text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (spec.text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (spec.text.length < spec.minChars || spec.text.length > spec.maxChars) {
    throw new Error(
      `entry is ${spec.text.length} chars, must be ${spec.minChars}-${spec.maxChars}`,
    );
  }
  return spec.text;
}

// The rules name /output/entry.txt; a local run can point elsewhere via env.
function outputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

async function main(): Promise<void> {
  const line = validateEntry(ENTRY);
  const target = outputFile();
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, line, "utf8");
}

await main();
