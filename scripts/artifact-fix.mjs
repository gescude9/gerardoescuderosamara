// Only for ARTIFACT=1 builds: make CSS font URLs relative to the CSS file.
import fs from 'node:fs'; import path from 'node:path';
const dir = 'out/_next/static/css';
for (const f of fs.readdirSync(dir)) {
  const p = path.join(dir, f); const s = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, s.replace(/url\((\.\/)?_next\/static\/media\//g, 'url(../media/'));
}
console.log('css urls fixed');

// Rename the _next folder (leading underscore is reserved on the artifact host).
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
if (fs.existsSync('out/_next')) fs.renameSync('out/_next', 'out/nx');
for (const f of walk('out')) {
  if (!/\.(html|js|css|txt|json)$/.test(f)) continue;
  const s = fs.readFileSync(f, 'utf8'); const t = s.replaceAll('_next/', 'nx/');
  if (s !== t) fs.writeFileSync(f, t);
}
fs.rmSync('out/404', { recursive: true, force: true });
console.log('renamed _next -> nx');
