// Electronics box options (the Box options section of docs/wiring.mdx): the standard box and the compact box with stacked drivers.
// Everything is drawn to scale from the parts' real sizes, 2 px = 1 mm, seen from above, front at the top.
// Parts that change place in the compact box are drawn in orange (.new).

import {inch} from './v1.js';

const S = 2; // px per mm

// One part: [x, y, w, h] in mm inside the box, class, label, second label line.
function part([x, y, w, h], cls, l1, l2) {
  const X = x * S, Y = y * S, W = w * S, H = h * S;
  let s = `<rect class="${cls}" x="${X}" y="${Y}" width="${W}" height="${H}" rx="3"/>`;
  const big = W > 90 && H > 50;
  s += `<text x="${X + W / 2}" y="${Y + H / 2 + (l2 ? -2 : 4)}" text-anchor="middle" class="${big ? '' : 'small'}" font-size="${big ? 12 : ''}">${l1}</text>`;
  if (l2) s += `<text x="${X + W / 2}" y="${Y + H / 2 + 12}" text-anchor="middle" class="small">${l2}</text>`;
  return s;
}

const gland = (x, y) => `<circle cx="${x * S}" cy="${y * S}" r="9" class="hole"/>`;

const LAYOUTS = {
  // About 250 × 180 × 100 mm outside, 244 × 174 mm inside. Every board flat on the tray.
  standard: {
    out: [250, 180, 100], inn: [244, 174],
    parts: [
      [[8, 8, 84.5, 62], 'part', 'driver #1', 'MDD10A, 84.5 × 62'],
      [[8, 80, 84.5, 62], 'part', 'driver #2', 'MDD10A'],
      [[104, 8, 78, 66], 'part', 'ESP32', 'on its breakout'],
      [[104, 84, 90, 70], 'part', 'perfboard', '90 × 70'],
      [[190, 8, 21, 43], 'box', '5 V', ''],
      [[215, 8, 21, 43], 'box', '12 V', ''],
      [[202, 60, 35, 40], 'box', 'relay', ''],
      [[205, 108, 30, 54], 'box', 'WAGO', '× 3'],
      [[8, 150, 50, 15], 'box', '2 A fuse', ''],
    ],
    glands: [[2, 50], [2, 125], [242, 50], [242, 125], [100, 172], [150, 172]],
  },
  // About 200 × 150 × 100 mm outside, 194 × 144 mm inside. Drivers stacked, perfboard standing on the front wall.
  compact: {
    out: [200, 150, 100], inn: [194, 144],
    parts: [
      [[52, 3, 90, 14], 'new', 'perfboard, on the front wall', ''],
      [[6, 26, 84.5, 62], 'part', '', ''],
      [[100, 26, 78, 66], 'part', 'ESP32', 'on its breakout'],
      [[6, 98, 21, 43], 'box', '5 V', ''],
      [[31, 98, 21, 43], 'box', '12 V', ''],
      [[58, 98, 35, 40], 'box', 'relay', ''],
      [[100, 98, 54, 30], 'box', 'WAGO × 3', ''],
      [[150, 130, 40, 12], 'box', '2 A fuse', ''],
    ],
    top: [12, 36, 84.5, 62],
    glands: [[2, 45], [2, 115], [192, 45], [192, 115], [80, 142], [120, 142]],
  },
};

/** Top view of the inside of the box, to scale. opt: 'standard' or 'compact'. */
export function boxLayout(opt) {
  const L = LAYOUTS[opt];
  const [iw, ih] = L.inn, [ow, oh, od] = L.out;
  let s = `<rect class="box" x="${-3 * S}" y="${-3 * S}" width="${(iw + 6) * S}" height="${(ih + 6) * S}" rx="10" style="fill:none;stroke-width:2"/>`;
  s += `<rect class="wood" x="0" y="0" width="${iw * S}" height="${ih * S}"/>`;
  for (const [r, cls, l1, l2] of L.parts) s += part(r, cls, l1, l2);
  if (L.top) {
    s += `<text x="${6 * S + 6}" y="${26 * S + 14}" class="small">driver #1 (bottom)</text>`;
    const [x, y, w, h] = L.top.map((v) => v * S);
    s += `<rect class="new" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill-opacity:.55"/>`;
    s += `<text x="${x + w / 2}" y="${y + h / 2 + 10}" text-anchor="middle" font-size="12">driver #2 on top</text>`;
    s += `<text x="${x + w / 2}" y="${y + h / 2 + 24}" text-anchor="middle" class="small">right above #1, drawn</text><text x="${x + w / 2}" y="${y + h / 2 + 36}" text-anchor="middle" class="small">shifted to show both</text>`;
  }
  for (const [x, y] of L.glands) s += gland(x, y);
  const W = iw * S, H = ih * S;
  s += `<text x="${W / 2}" y="-26" text-anchor="middle" font-weight="600">FRONT</text>`;
  s += `<text x="${W / 2}" y="${H + 54}" text-anchor="middle" class="small">rear wall: battery and e-stop glands · side walls: one gland per motor</text>`;
  s += `<path class="dim" d="M${-6 * S} ${H + 18} H${W + 6 * S}"/><text x="${W / 2}" y="${H + 34}" text-anchor="middle" class="small">${ow} mm (${inch(ow)}) outside</text>`;
  s += `<path class="dim" d="M${W + 16} ${-6 * S} V${H + 6 * S}"/><text x="${W + 22}" y="${H / 2}" class="small">${oh} mm</text><text x="${W + 22}" y="${H / 2 + 14}" class="small">(${inch(oh)})</text>`;
  s += `<text x="${W + 22}" y="${H / 2 + 40}" class="small">${od} mm (${inch(od)})</text><text x="${W + 22}" y="${H / 2 + 54}" class="small">tall</text>`;
  // Same width for both boxes, so they're drawn at the same scale side by side on the page.
  const vbW = 244 * S + 200, vbH = H + 110;
  return `<svg viewBox="-30 -50 ${vbW} ${vbH}" role="img" aria-label="Inside the ${opt} electronics box, seen from above, to scale">${s}</svg>`;
}

/** Side view of the stacked drivers in the compact box, seen from the left, front on the left, to scale (3 px = 1 mm). */
export function driverStack() {
  const k = 3, z = (mm) => 330 - mm * k; // height above the box floor
  const x0 = 150, w = 62 * k; // the board is 62 mm front to back
  let s = `<path class="dim" d="M40 ${z(0)} H620"/>`;
  s += `<rect class="wood" x="${x0 - 60}" y="${z(6)}" width="${w + 120}" height="${6 * k}"/>`;
  const b0 = 6 + 10, t0 = b0 + 1.6 + 30, top = t0 + 1.6 + 15;
  for (const dx of [4, w - 4]) {
    s += `<rect class="box" x="${x0 + dx - 4}" y="${z(b0)}" width="8" height="${10 * k}"/>`;
    s += `<rect class="new" x="${x0 + dx - 4}" y="${z(t0)}" width="8" height="${30 * k}" style="stroke-width:1.2"/>`;
  }
  s += `<rect class="part" x="${x0}" y="${z(b0 + 1.6)}" width="${w}" height="${1.6 * k}"/>`;
  s += `<rect class="part" x="${x0 + 14}" y="${z(b0 + 1.6 + 12)}" width="${10 * k}" height="${12 * k}"/>`;
  s += `<rect class="part" x="${x0 + w - 60}" y="${z(b0 + 1.6 + 10)}" width="40" height="${10 * k}"/>`;
  s += `<rect class="new" x="${x0}" y="${z(t0 + 1.6)}" width="${w}" height="${1.6 * k}"/>`;
  s += `<rect class="new" x="${x0 + 14}" y="${z(t0 + 1.6 + 12)}" width="${10 * k}" height="${12 * k}" style="fill-opacity:.6"/>`;
  s += `<rect class="new" x="${x0 + w - 60}" y="${z(t0 + 1.6 + 10)}" width="40" height="${10 * k}" style="fill-opacity:.6"/>`;
  s += `<text x="${x0 - 70}" y="${z(t0 + 8)}" text-anchor="end">driver #2</text><text x="${x0 - 70}" y="${z(t0 + 8) + 14}" text-anchor="end" class="small">(top)</text>`;
  s += `<text x="${x0 - 70}" y="${z(b0 + 6)}" text-anchor="end">driver #1</text><text x="${x0 - 70}" y="${z(b0 + 6) + 14}" text-anchor="end" class="small">(bottom)</text>`;
  s += `<path class="dim" d="M${x0 - 66} ${z(t0 + 4)} H${x0 - 4} M${x0 - 66} ${z(b0 + 2)} H${x0 - 4}"/>`;
  s += `<text x="${x0 + 50}" y="${z(b0 + 8)}" class="small">terminals</text>`;
  const sx = x0 + w + 40;
  s += `<path class="dim" d="M${sx} ${z(b0 + 1.6)} V${z(t0)} M${sx - 6} ${z(b0 + 1.6)} H${sx + 6} M${sx - 6} ${z(t0)} H${sx + 6}"/>`;
  s += `<text x="${sx + 10}" y="${z(b0 + 14)}" class="small">30 mm (${inch(30)})</text><text x="${sx + 10}" y="${z(b0 + 14) + 14}" class="small">standoffs, screwed into</text><text x="${sx + 10}" y="${z(b0 + 14) + 28}" class="small">the bottom ones</text>`;
  const hx = sx + 160, H = Math.round(top / 5) * 5;
  s += `<path class="dim" d="M${hx} ${z(0)} V${z(top)} M${hx - 6} ${z(0)} H${hx + 6} M${hx - 6} ${z(top)} H${hx + 6}"/><text x="${hx + 10}" y="${z(top / 2)}" class="small">about</text><text x="${hx + 10}" y="${z(top / 2) + 14}" class="small">${H} mm</text><text x="${hx + 10}" y="${z(top / 2) + 28}" class="small">(${inch(H)})</text>`;
  s += `<path d="M40 ${z(94)} H620" stroke="var(--jr-muted)" stroke-dasharray="6 4"/><text x="44" y="${z(94) - 6}" class="small">inside of the lid, about 94 mm (${inch(94)}) up</text>`;
  s += `<text x="${x0}" y="${z(0) + 20}" class="small">FRONT</text><text x="${x0 + w}" y="${z(0) + 20}" text-anchor="end" class="small">REAR</text>`;
  return `<svg viewBox="0 30 720 340" role="img" aria-label="Side view of the two motor drivers stacked in the compact box">${s}</svg>`;
}
