import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Roast entry runner: copies the locked one-line entry next to this file
// into the grader's output folder, then proves the copy is byte-identical.
const sourcePath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const line = readFileSync(sourcePath, "utf8");

// The grader hands us its output folder through MAKEFUN_OUTPUT_DIR;
// without it we fall back to the sandbox-standard /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const targetPath = join(outDir, "entry.txt");
writeFileSync(targetPath, line, "utf8");

// Read the copy back and refuse to finish quietly if even one byte moved.
const writtenBack = readFileSync(targetPath, "utf8");
if (writtenBack !== line) {
  throw new Error("output entry.txt differs from the locked entry");
}

const byteCount = Buffer.byteLength(line, "utf8");
console.log(`wrote ${line.length} characters (${byteCount} bytes) to ${targetPath}`);
