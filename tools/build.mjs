// One command: synthesise audio, then render the MP4.  Extra args go to render.mjs
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const dir = path.dirname(fileURLToPath(import.meta.url));
execFileSync(process.execPath, [path.join(dir, 'audio.mjs'), ...process.argv.slice(2)], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(dir, 'render.mjs'), ...process.argv.slice(2)], { stdio: 'inherit' });
