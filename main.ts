// news-image-20261128 entry: "The World in One Day".
//
// The picture is entry.png next to this file (a 1024x1024 newspaper
// front page summing up Saturday, 28 November 2026). This program
// copies it to the harness output directory so the judge sees exactly
// those bytes. Node 22, standard library only, no network, no fonts,
// no writes into the repo.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The picture lives beside this file; the output dir comes from the
// harness (MAKEFUN_OUTPUT_DIR) and defaults to /output.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Validate the source image BEFORE copying so a missing or invalid
// entry.png fails fast instead of producing a bad output.
if (!existsSync(source)) {
  console.error(`main.ts: source image missing: ${source}`);
  process.exit(1);
}
const sourceProblems = checkPicture(source);
for (const p of sourceProblems) console.error(`main.ts: ${p}`);
if (sourceProblems.length > 0) process.exit(1);

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy is byte-for-byte identical to the source and still
// passes the gate limits; report the byte count on success.
const sourceBytes = readFileSync(source);
const copiedBytes = readFileSync(target);
if (!sourceBytes.equals(copiedBytes)) {
  console.error('main.ts: copied entry.png differs from the source image');
  process.exit(1);
}
const problems = checkPicture(target);
for (const p of problems) console.error(`main.ts: ${p}`);
if (problems.length > 0) process.exit(1);
console.error(`main.ts: copied entry.png OK (${sourceBytes.length.toLocaleString('en-US')} bytes, byte-identical)`);

// ---- picture checks (own implementation) ----

// Reads the PNG header of `file` and reports every gate limit it breaks:
// at most 1 MiB, at most 1024x1024 pixels, and it must really be a PNG.
function checkPicture(file: string): string[] {
  const found: string[] = [];
  const bytes = statSync(file).size;
  if (bytes > 1048576) {
    found.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes (max 1,048,576)`);
  }
  const head = readFileSync(file).subarray(0, 32);
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = pngMagic.every((v, i) => head[i] === v);
  if (!isPng) {
    found.push('entry.png is not a PNG file');
    return found;
  }
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    found.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
  }
  return found;
}
