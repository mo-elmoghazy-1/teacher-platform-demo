// Builds the client demo for GitHub Pages.
// - base path /<repo>/ so asset URLs work under username.github.io/<repo>/
// - 404.html = index.html so deep links (/app/courses) load the app instead of a GitHub 404
// - .nojekyll so GitHub serves files as-is
// Usage: node scripts/build-pages.mjs <repo-name>
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const repo = process.argv[2] ?? 'teacher-platform-demo';
execSync('npx tsc --noEmit', { stdio: 'inherit' });
execSync(`npx vite build --base=/${repo}/`, { stdio: 'inherit' });
fs.copyFileSync('dist/index.html', 'dist/404.html');
fs.writeFileSync('dist/.nojekyll', '');
fs.rmSync('dist/_headers', { force: true }); // Cloudflare-only file
console.log(`\nReady: dist/ for https://<user>.github.io/${repo}/`);
