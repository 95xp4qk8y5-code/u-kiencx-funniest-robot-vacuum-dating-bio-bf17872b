import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 160;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const VACUUM_BIO =
  '3.6 inches tall (3.8 on rugs), own my own dock, and still end most nights passed out two inches from home because a shoelace overwhelmed me.';

const charCount = [...VACUUM_BIO].length;
const byteCount = Buffer.byteLength(VACUUM_BIO, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  VACUUM_BIO.trim().length === 0 ||
  /[\r\n]/.test(VACUUM_BIO)
) {
  throw new RangeError(`Invalid robot vacuum bio line (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, VACUUM_BIO, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
