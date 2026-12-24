// Hole-by-hole drawing of the first-build breadboard (half-size, 400 points: 30 columns, rows a–j, 2 rails per side).
// Only the bottom half (rows f–j) and the bottom blue (−) rail are used. Styled in src/css/custom.css (.pb-*, .bd-*, .bl-*).
// The wires come from the shared model, so they match “Inside the box” exactly.
import {boardEnds, boardLead, boardListHTML} from './wiringLayout/model.js';

const P = 24, X0 = 150, Y0 = 150;
const ROWS = {tp: 0, tm: 1, a: 2.6, b: 3.6, c: 4.6, d: 5.6, e: 6.6, f: 8.6, g: 9.6, h: 10.6, i: 11.6, j: 12.6, bm: 14.6, bp: 15.6};
const hx = (c) => X0 + (c - 1) * P, hy = (r) => Y0 + ROWS[r] * P;
const railHole = (c) => (c - 1) % 6 !== 0; // rails come in groups of 5 holes

export const PWM = [
  {m: 'FL', c: 3, gpio: 25, to: '#1 PWM1', r: 'R1', w: 'S1'},
  {m: 'RL', c: 9, gpio: 27, to: '#1 PWM2', r: 'R2', w: 'S3'},
  {m: 'FR', c: 15, gpio: 23, to: '#2 PWM1', r: 'R3', w: 'S5'},
  {m: 'RR', c: 21, gpio: 18, to: '#2 PWM2', r: 'R4', w: 'S7'},
];

// Where each breadboard pin of the model sits, and how its lead leaves the board.
export const HOLES = {GND: 'GND rail, column 2', IN25: 'hole 3f', OUT25: 'hole 3h', IN27: 'hole 9f', OUT27: 'hole 9h', IN23: 'hole 15f', OUT23: 'hole 15h', IN18: 'hole 21f', OUT18: 'hole 21h', BATT: 'hole 26f', 'SW+': 'hole 30f'};
function leadFor(e) {
  const top = hy('tp') - 48, top2 = hy('tp') - 78, bot = hy('bp') + 50;
  const up = (c, r, y = top) => boardLead(e, [[hx(c), hy(r)], [hx(c), y]]);
  const down = (c, r) => boardLead(e, [[hx(c), hy(r)], [hx(c) + 12, hy(r)], [hx(c) + 12, bot]]);
  const m = e.pin.match(/^(IN|OUT)(\d+)$/);
  if (m) { const c = {25: 3, 27: 9, 23: 15, 18: 21}[m[2]]; return m[1] === 'IN' ? up(c, 'f') : down(c, 'h'); }
  if (e.pin === 'BATT') return up(26, 'f', top2);
  if (e.pin === 'SW+') return up(30, 'f');
  if (e.pin === 'GND') return boardLead(e, [[hx(2), hy('bm')], [hx(-1.2), hy('bm')]], {an: 'end'});
  return '';
}
export const breadboardList = () => boardListHTML('bb', 'first', HOLES, 'Wires on the breadboard', 'First build. Each wire that leaves the breadboard, the hole it goes into, and what is at its other end. Parts on the board: R1–R4 (10 kΩ pull-downs), R5 (100 kΩ), R6 (15 kΩ) and C (0.1 µF).');
const text = (x, y, t, cls = 'pb-wl', a = 'start') => `<text class="${cls} bd-halo" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
function resV(c, r1, r2, lab, val, left) {
  const x = hx(c), y1 = hy(r1), y2 = hy(r2), m = (y1 + y2) / 2, tx = left ? x - 9 : x + 9, an = left ? 'end' : 'start';
  return `<path class="pb-leg" d="M${x},${y1} V${m - 13} M${x},${m + 13} V${y2}"/><rect class="pb-res" x="${x - 6}" y="${m - 13}" width="12" height="26" rx="5"/>` +
    text(tx, m - 1, lab, 'pb-lab', an) + text(tx, m + 10, val, 'pb-val', an);
}
function resH(c1, c2, r, lab, val) {
  const y = hy(r), x1 = hx(c1), x2 = hx(c2), m = (x1 + x2) / 2;
  return `<path class="pb-leg" d="M${x1},${y} H${m - 15} M${m + 15},${y} H${x2}"/><rect class="pb-res" x="${m - 15}" y="${y - 6}" width="30" height="12" rx="5"/>` +
    text(m, y - 10, `${lab} · ${val}`, 'pb-lab', 'middle');
}

export function breadboardSVG() {
  let s = `<svg viewBox="-20 30 1000 670" role="img" aria-label="Breadboard layout, hole by hole, with every resistor, wire and jumper of the first build">`;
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
  s += text(hx(12), hy('b') + 4, 'Top half (rows a–e) and top rails: not used', 'bd-note', 'middle');
  s += text(hx(12), hy('d') + 4, 'PWM pull-downs', 'bd-tag', 'middle') + text(hx(28), hy('d') + 4, 'Battery divider', 'bd-tag', 'middle');

  // parts
  for (const p of PWM) s += resV(p.c, 'j', 'bm', p.r, '10k', true) + text(hx(p.c) - 9, hy('g') + 4, p.m, 'pb-lab', 'end');
  // divider: SW+ col 30, node col 26
  s += resH(30, 26, 'h', 'R5', '100k');
  s += resV(26, 'j', 'bm', 'R6', '15k');
  const cx1 = hx(26), cy1 = hy('i'), cx2 = hx(28), cy2 = hy('bm');
  s += `<path class="pb-leg" d="M${cx1},${cy1} H${hx(27.5)} V${(cy1 + cy2) / 2 - 4} M${hx(27.5)},${(cy1 + cy2) / 2 + 4} V${cy2 - 8} L${cx2},${cy2}"/>`;
  s += `<path class="pb-cap" d="M${hx(27.5) - 9},${(cy1 + cy2) / 2 - 4} h18 M${hx(27.5) - 9},${(cy1 + cy2) / 2 + 4} h18"/>` + text(hx(27.5) + 12, (cy1 + cy2) / 2 + 4, 'C 0.1 µF', 'pb-val');
  // every wire that leaves the board, from the model
  for (const e of boardEnds('bb', 'first')) s += leadFor(e);
  s += text(hx(15.5), hy('tp') - 100, 'To the ESP32 (22 AWG solid wire)', 'bd-tag', 'middle');
  s += text(hx(12), hy('bp') + 80, 'To the motor drivers (male-female jumpers, female end on the MDD10A pin)', 'bd-tag', 'middle');

  // legend
  const ly = hy('bp') + 112;
  s += `<rect class="bd-strip" x="150" y="${ly - 7}" width="40" height="14" rx="7"/>` + text(198, ly + 4, 'metal strip inside: these holes are joined', 'pb-leg-t');
  s += text(150, ly + 30, 'Coloured lead + tag = a wire leaving the board: its ID · where it goes. Colours as in “Inside the box”.', 'pb-leg-t');
  return s + `</svg>`;
}
