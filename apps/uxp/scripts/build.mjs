import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(root, 'plugin/index.js'),
  bundle: true,
  format: 'iife',
  target: 'es2020',
  sourcemap: true,
  platform: 'browser',
  logLevel: 'info',
});
