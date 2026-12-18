// Precomputes land dots for the 3D globe from Natural Earth (world-atlas) so the browser loads a tiny JSON.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const require = createRequire(import.meta.url);
const topo = require('world-atlas/land-110m.json');
const land = feature(topo, topo.objects.land);
const pts = [];
const step = 1.6; // degrees between rows
for (let lat = -84; lat <= 84; lat += step) {
  const n = Math.max(1, Math.round((360 / step) * Math.cos((lat * Math.PI) / 180)));
  for (let i = 0; i < n; i++) {
    const lon = -180 + (360 * i) / n;
    if (geoContains(land, [lon, lat])) pts.push(Math.round(lat * 10) / 10, Math.round(lon * 10) / 10);
  }
}
fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync('public/data/land-dots.json', JSON.stringify(pts));
console.log('globe dots:', pts.length / 2);
