// Make the static export work from any sub-path (the artifact host serves it below a folder).
import fs from 'node:fs'; import path from 'node:path';
const out = path.resolve('out');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(out)) {
  if (!/\.(html|js|css)$/.test(f)) continue;
  let s = fs.readFileSync(f, 'utf8'); const o = s;
  if (f.endsWith('.css')) s = s.replaceAll('url(/_next/static/media/', 'url(../media/');
  else s = s.replace(/(^|[^.\w])\/_next\//g, '$1./_next/');
  if (f.endsWith('.html')) s = s.replace(/(href|src)="\/(?!\/)/g, '$1="./');
  if (s !== o) fs.writeFileSync(f, s);
}
fs.rmSync(path.join(out, 'index.txt'), { force: true }); fs.rmSync(path.join(out, '404.html'), { force: true });
console.log('relativized');

// The artifact host reserves names starting with "_": move _next to "next" and drop files the app router never loads.
fs.renameSync(path.join(out, '_next'), path.join(out, 'next'));
for (const f of walk(out)) {
  const rel = path.relative(out, f);
  if (rel.split(path.sep).some((seg) => seg.startsWith('_'))) { fs.rmSync(f); continue; }
  if (!/\.(html|js|css)$/.test(f)) continue;
  const s = fs.readFileSync(f, 'utf8'); const n = s.replaceAll('./_next/', './next/').replaceAll('"/_next/', '"./next/');
  if (n !== s) fs.writeFileSync(f, n);
}
const clean = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) { clean(path.join(d, e.name)); if (!fs.readdirSync(path.join(d, e.name)).length) fs.rmdirSync(path.join(d, e.name)); } };
clean(out);
console.log('renamed');
