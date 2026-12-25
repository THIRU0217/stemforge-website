// Builds the browser files, then the server bundle, then writes the HTML pages.
// OUT_DIR changes the output folder; BLOG_DRAFTS=1 includes drafts for review (never deploy that).
import { execFileSync } from 'node:child_process';

const out = process.env.OUT_DIR || 'out';
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });
run('npx', ['vite', 'build', '--outDir', out, '--emptyOutDir']);
run('npx', ['vite', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', '.ssr', '--emptyOutDir']);
run('node', ['scripts/prerender.mjs', out]);
