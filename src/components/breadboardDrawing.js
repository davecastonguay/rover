// Hole-by-hole drawing of the first-build breadboard (half-size, 400 points: 30 columns, rows a–j, 2 rails per side).
// Only the bottom half (rows f–j) and the bottom blue (−) rail are used. Styled in src/css/custom.css (.pb-* and .bd-*).

const P = 24, X0 = 150, Y0 = 90;
const ROWS = {tp: 0, tm: 1, a: 2.6, b: 3.6, c: 4.6, d: 5.6, e: 6.6, f: 8.6, g: 9.6, h: 10.6, i: 11.6, j: 12.6, bm: 14.6, bp: 15.6};
const hx = (c) => X0 + (c - 1) * P, hy = (r) => Y0 + ROWS[r] * P;
const railHole = (c) => (c - 1) % 6 !== 0; // rails come in groups of 5 holes

export const PWM = [
  {m: 'FL', c: 3, gpio: 25, to: '#1 PWM1', r: 'R1', w: 'S1'},
  {m: 'RL', c: 9, gpio: 27, to: '#1 PWM2', r: 'R2', w: 'S3'},
  {m: 'FR', c: 15, gpio: 23, to: '#2 PWM1', r: 'R3', w: 'S5'},
  {m: 'RR', c: 21, gpio: 18, to: '#2 PWM2', r: 'R4', w: 'S7'},
];

const ring = (c, r, cls = 'pb-pad') => `<circle class="${cls}" cx="${hx(c)}" cy="${hy(r)}" r="7.5"/>`;
const text = (x, y, t, cls = 'pb-wl', a = 'start') => `<text class="${cls} bd-halo" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
function resV(c, r1, r2, lab, val) {
  const x = hx(c), y1 = hy(r1), y2 = hy(r2), m = (y1 + y2) / 2;
  return `<path class="pb-leg" d="M${x},${y1} V${m - 13} M${x},${m + 13} V${y2}"/><rect class="pb-res" x="${x - 6}" y="${m - 13}" width="12" height="26" rx="5"/>` +
    text(x + 9, m - 1, lab, 'pb-lab') + text(x + 9, m + 10, val, 'pb-val');
}
function resH(c1, c2, r, lab, val) {
  const y = hy(r), x1 = hx(c1), x2 = hx(c2), m = (x1 + x2) / 2;
  return `<path class="pb-leg" d="M${x1},${y} H${m - 15} M${m + 15},${y} H${x2}"/><rect class="pb-res" x="${m - 15}" y="${y - 6}" width="30" height="12" rx="5"/>` +
    text(m, y - 10, `${lab} · ${val}`, 'pb-lab', 'middle');
}

export function breadboardSVG() {
  let s = `<svg viewBox="0 50 1080 580" role="img" aria-label="Breadboard layout, hole by hole, with every resistor, wire and jumper of the first build">`;
  const L = hx(0.2), R = hx(30.8);
  s += `<rect class="bd-board" x="${L}" y="${hy('tp') - 22}" width="${R - L}" height="${hy('bp') - hy('tp') + 44}" rx="10"/>`;
  s += `<rect class="bd-channel" x="${L + 6}" y="${hy('e') + 18}" width="${R - L - 12}" height="${hy('f') - hy('e') - 36}" rx="3"/>`;
  // the metal inside: 5-hole column strips and the long rails
  for (let c = 1; c <= 30; c++) for (const [a, b] of [['a', 'e'], ['f', 'j']])
    s += `<rect class="bd-strip${a === 'a' ? ' bd-unused' : ''}" x="${hx(c) - 7}" y="${hy(a) - 7}" width="14" height="${hy(b) - hy(a) + 14}" rx="7"/>`;
  for (const r of ['tp', 'tm', 'bm', 'bp']) s += `<rect class="bd-strip ${r === 'bm' ? 'bd-gnd' : 'bd-unused'}" x="${hx(2) - 8}" y="${hy(r) - 7}" width="${hx(30) - hx(2) + 16}" height="14" rx="7"/>`;
  for (const [r, cls] of [['tp', 'bd-red'], ['tm', 'bd-blue'], ['bm', 'bd-blue'], ['bp', 'bd-red']]) {
    const y = hy(r) + (r === 'tp' || r === 'bm' ? -12 : 12);
    s += `<line class="${cls}" x1="${hx(1.5)}" y1="${y}" x2="${hx(29.5)}" y2="${y}"/>`;
  }
  // holes
  for (let c = 1; c <= 30; c++) {
    for (const r of 'abcdefghij') s += `<rect class="bd-hole" x="${hx(c) - 3.5}" y="${hy(r) - 3.5}" width="7" height="7" rx="1"/>`;
    if (railHole(c)) for (const r of ['tp', 'tm', 'bm', 'bp']) s += `<rect class="bd-hole" x="${hx(c) - 3.5}" y="${hy(r) - 3.5}" width="7" height="7" rx="1"/>`;
  }
  // rulers
  for (const c of [1, 5, 10, 15, 20, 25, 30]) { s += text(hx(c), hy('a') - 13, c, 'pb-ruler', 'middle'); }
  for (const r of 'abcdefghij') s += text(L + 10, hy(r) + 4, r, 'pb-ruler', 'middle') + text(R - 10, hy(r) + 4, r, 'pb-ruler', 'middle');
  s += text(R + 8, hy('tp') + 4, '+ (not used)', 'pb-wl') + text(R + 8, hy('tm') + 4, '− (not used)', 'pb-wl');
  s += text(R + 8, hy('bm') + 4, '− = GND rail', 'pb-rail') + text(R + 8, hy('bp') + 4, '+ (not used)', 'pb-wl');
  s += text((L + R) / 2, hy('c') + 5, 'Top half (rows a–e) and top rails: not used in the first build', 'bd-note', 'middle');

  // parts
  for (const p of PWM) {
    s += resV(p.c, 'j', 'bm', p.r, '10k');
    s += ring(p.c, 'f') + text(hx(p.c) + 11, hy('f') - 9, `${p.w} ← GPIO${p.gpio} · ${p.m}`);
    s += ring(p.c, 'h', 'pb-pad pb-jpad') + text(hx(p.c) + 11, hy('h') + 4, `jumper → ${p.to}`, 'pb-wl bd-small');
  }
  // divider: SW+ col 30, node col 26
  s += ring(30, 'f', 'pb-pad bd-bat') + text(hx(30) - 4, hy('f') - 30, 'P13 from SW+', 'pb-wl', 'middle') + `<path class="pb-leg" d="M${hx(30)},${hy('f') - 26} V${hy('f') - 8}"/>`;
  s += resH(30, 26, 'h', 'R5', '100k');
  s += ring(26, 'f') + text(hx(26), hy('f') - 30, 'P13 → GPIO32', 'pb-wl', 'middle') + `<path class="pb-leg" d="M${hx(26)},${hy('f') - 26} V${hy('f') - 8}"/>`;
  s += resV(26, 'j', 'bm', 'R6', '15k');
  const cx1 = hx(26), cy1 = hy('i'), cx2 = hx(28), cy2 = hy('bm');
  s += `<path class="pb-leg" d="M${cx1},${cy1} H${hx(27.5)} V${(cy1 + cy2) / 2 - 4} M${hx(27.5)},${(cy1 + cy2) / 2 + 4} V${cy2 - 8} L${cx2},${cy2}"/>`;
  s += `<path class="pb-cap" d="M${hx(27.5) - 9},${(cy1 + cy2) / 2 - 4} h18 M${hx(27.5) - 9},${(cy1 + cy2) / 2 + 4} h18"/>` + text(hx(27.5) + 12, (cy1 + cy2) / 2 + 4, 'C 0.1 µF', 'pb-val');
  // GND in
  s += ring(2, 'bm') + text(hx(2) - 12, hy('bm') + 4, 'L5 from ESP32 GND', 'pb-wl', 'end');
  s += text(hx(28), hy('bp') + 26, 'Battery divider', 'bd-tag', 'middle') + text(hx(12), hy('bp') + 26, 'PWM pull-downs', 'bd-tag', 'middle');

  // legend
  const ly = hy('bp') + 62;
  s += `<rect class="bd-strip" x="150" y="${ly - 7}" width="40" height="14" rx="7"/>` + text(198, ly + 4, 'metal strip inside: these holes are joined', 'pb-leg-t');
  s += ring(18, 'bp', 'pb-pad').replace(`cx="${hx(18)}" cy="${hy('bp')}"`, `cx="520" cy="${ly}"`) + text(534, ly + 4, '22 AWG solid wire from the ESP32', 'pb-leg-t');
  s += `<circle class="pb-pad pb-jpad" cx="770" cy="${ly}" r="7.5"/>` + text(784, ly + 4, 'male end of a jumper to the MDD10A', 'pb-leg-t');
  return s + `</svg>`;
}
