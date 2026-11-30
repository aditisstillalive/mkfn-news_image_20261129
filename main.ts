// make.fun news-image-20261129 entry (Node 22, standard library only).
// Checks entry.png, then copies it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png outside the grader).
// A file that is not a PNG, is over 1 MiB, or is larger than 1024x1024 is refused with a clear message and exit code 1,
// and nothing is copied.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

/** Returns the PNG's width and height, or fails naming the first problem found. */
function checkPng(png: Buffer, name: string): { width: number; height: number } {
  if (png.length > MAX_BYTES) fail(`${name} is ${png.length} bytes; the limit is ${MAX_BYTES} (1 MiB)`);
  if (png.length < 33 || !PNG_SIGNATURE.every((v, i) => png[i] === v)) fail(`${name} is not a PNG (bad signature)`);
  // The first chunk must be IHDR, 13 bytes long: width and height are its first two big-endian 32-bit fields.
  if (png.readUInt32BE(8) !== 13 || png.toString('latin1', 12, 16) !== 'IHDR') fail(`${name} has no IHDR chunk after the signature`);
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width < 1 || height < 1) fail(`${name} is ${width}x${height} pixels; it must be at least 1x1`);
  if (width > MAX_SIDE || height > MAX_SIDE) fail(`${name} is ${width}x${height} pixels; the limit is ${MAX_SIDE}x${MAX_SIDE}`);
  // A PNG ends with an empty IEND chunk; without it the file is truncated.
  if (png.toString('latin1', png.length - 8, png.length - 4) !== 'IEND') fail(`${name} does not end with an IEND chunk (truncated?)`);
  return { width, height };
}

const source = fileURLToPath(new URL('./entry.png', import.meta.url));
let png: Buffer;
try {
  png = readFileSync(source);
} catch (err) {
  fail(`cannot read ${source}: ${(err as Error).message}`);
}
const { width, height } = checkPng(png, 'entry.png');

const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
try {
  writeFileSync(target, png);
} catch (err) {
  fail(`cannot write ${target}: ${(err as Error).message}`);
}
console.log(`main.ts: wrote ${target} (${png.length} bytes, ${width}x${height} PNG)`);
