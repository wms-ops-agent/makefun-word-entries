import fs from 'node:fs';
import { join } from 'node:path';

export const word = 'Hangover';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(join(outputDir, 'entry.txt'), word);
