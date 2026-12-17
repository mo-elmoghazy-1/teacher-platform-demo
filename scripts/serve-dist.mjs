// Serves dist/ like Cloudflare would: headers from dist/_headers ("/*" and "/assets/*" blocks) + SPA fallback.
// Usage: node serve-dist.mjs <distDir> <port>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [, , dist, port = '8788'] = process.argv;
const rules = [];
let cur = null;
for (const line of fs.readFileSync(path.join(dist, '_headers'), 'utf8').split(/\r?\n/)) {
  if (!line.trim() || line.trim().startsWith('#')) continue;
  if (!/^\s/.test(line)) { cur = { pattern: line.trim(), headers: {} }; rules.push(cur); continue; }
  const i = line.indexOf(':');
  cur.headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
}
const match = (p, url) => p.endsWith('*') ? url.startsWith(p.slice(0, -1)) : url === p;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(dist, url);
  if (url.endsWith('/') || !fs.existsSync(file) || fs.statSync(file).isDirectory() || url === '/_headers') file = path.join(dist, 'index.html');
  for (const r of rules) if (match(r.pattern, url)) for (const [k, v] of Object.entries(r.headers)) res.setHeader(k, v);
  res.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(Number(port), '127.0.0.1', () => console.log(`serving ${dist} on http://127.0.0.1:${port}`));
