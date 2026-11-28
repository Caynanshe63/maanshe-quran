import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = 'dist', files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } };
walk(root);
const list = files.map((p) => ({ url: relative(root, p).split('\\').join('/'), size: statSync(p).size }))
  .filter((f) => !['sw.js', 'precache.json'].includes(f.url));
const version = String(list.reduce((a, f) => a + f.size, 0));
writeFileSync(join(root, 'precache.json'), JSON.stringify({ version, files: list }));
console.log(`precache: ${list.length} files, version ${version}`);
