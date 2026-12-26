// Hole-by-hole drawing of the final-build perfboard (7 × 9 cm, 35 × 27 holes, 2.54 mm pitch).
// Front view: parts on the front, bare-wire traces on the back drawn "seen through" the board.
// Columns count from the left (0–34), rows from the top (0–26). Styled in src/css/custom.css (.pb-*, .bl-*).
// The off-board wires come from the shared model, so they match “Inside the box” exactly.
import {boardEnds, boardLead, boardListHTML} from './wiringLayout/model.js';

const P = 24, X0 = 230, Y0 = 250;
const hx = (c) => X0 + c * P, hy = (r) => Y0 + r * P;

// Encoder groups: V, G, A, B poles 2 holes apart (5.08 mm screw terminals).
export const GROUPS = [
  {m: 'FL', c: 2, a: 'GPIO34', b: 'GPIO35', ra: 'R1', rb: 'R2'},
  {m: 'RL', c: 10, a: 'GPIO36 (VP)', b: 'GPIO39 (VN)', ra: 'R3', rb: 'R4'},
  {m: 'FR', c: 18, a: 'GPIO16', b: 'GPIO17', ra: 'R5', rb: 'R6'},
  {m: 'RR', c: 26, a: 'GPIO4', b: 'GPIO13', ra: 'R7', rb: 'R8'},
];
export const PWM = [
  {m: 'FL', c: 3, gpio: 25, to: '#1 PWM1', r: 'R9'},
  {m: 'RL', c: 7, gpio: 27, to: '#1 PWM2', r: 'R10'},
  {m: 'FR', c: 11, gpio: 23, to: '#2 PWM1', r: 'R11'},
  {m: 'RR', c: 15, gpio: 18, to: '#2 PWM2', r: 'R12'},
];
const RAIL3 = 11, RAILG = 13;

const trace = (c1, r1, c2, r2, cls = 'pb-trace') => `<line class="${cls}" x1="${hx(c1)}" y1="${hy(r1)}" x2="${hx(c2)}" y2="${hy(r2)}"/>`;
const joint = (c, r) => `<circle class="pb-joint" cx="${hx(c)}" cy="${hy(r)}" r="4.2"/>`;
function resistor(c, r1, r2, label, value) {
  const x = hx(c), y1 = hy(r1), y2 = hy(r2), m = (y1 + y2) / 2;
  return `<path class="pb-leg" d="M${x},${y1} V${m - 15} M${x},${m + 15} V${y2}"/><rect class="pb-res" x="${x - 6}" y="${m - 15}" width="12" height="30" rx="5"/>` +
    `<text class="pb-lab" x="${x + 9}" y="${m - 2}">${label}</text><text class="pb-val" x="${x + 9}" y="${m + 10}">${value}</text>`;
}
// Where each perfboard pin of the model sits, and how its lead leaves the board.
const MOT = {FL: 2, RL: 10, FR: 18, RR: 26}, PWMC = {25: 3, 27: 7, 23: 11, 18: 15};
export const HOLES = {'3V3': 'col 0, row 11 (3V3 rail)', GND: 'col 0, row 13 (GND rail)', BATT: 'col 24, row 17', 'SW+': 'col 30, row 23'};
for (const [m, c] of Object.entries(MOT)) {
  Object.assign(HOLES, {[m + '+']: `terminal V, col ${c}`, [m + '-']: `terminal G, col ${c + 2}`, [m + 'a']: `terminal A, col ${c + 4}`, [m + 'b']: `terminal B, col ${c + 6}`,
    [m + 'A']: `col ${c + 4}, row 6`, [m + 'B']: `col ${c + 6}, row 6`});
}
for (const [g, c] of Object.entries(PWMC)) Object.assign(HOLES, {['IN' + g]: `col ${c}, row 20`, ['OUT' + g]: `col ${c}, row 23`});
function leadFor(e) {
  const p = e.pin;
  let m = p.match(/^(FL|RL|FR|RR)([+\-ab])$/);
  if (m) { const x = hx(MOT[m[1]] + {'+': 0, '-': 2, a: 4, b: 6}[m[2]]); return boardLead(e, [[x, hy(-0.4)], [x, hy(-1.6)]], {an: 'start', rot: true}); }
  m = p.match(/^(FL|RL|FR|RR)([AB])$/);
  if (m) { const c = MOT[m[1]] + (m[2] === 'A' ? 4 : 6); return boardLead(e, [[hx(c), hy(6)], [hx(c) + 12, hy(6)], [hx(c) + 12, hy(5.4)]], {an: 'start', rot: true}); }
  m = p.match(/^(IN|OUT)(\d+)$/);
  if (m) { const c = PWMC[m[2]]; return m[1] === 'IN' ? boardLead(e, [[hx(c), hy(20)], [hx(c) + 10, hy(20)]], {an: 'start'}) : boardLead(e, [[hx(c), hy(23)], [hx(c), hy(24.4)]], {an: 'start', rot: 'down'}); }
  if (p === 'BATT') return boardLead(e, [[hx(24), hy(17)], [hx(24), hy(18.4)]], {an: 'start', rot: 'down'});
  if (p === 'SW+') return boardLead(e, [[hx(30), hy(23)], [hx(30), hy(24.4)]], {an: 'start', rot: 'down'});
  if (p === '3V3' || p === 'GND') { const r = p === 'GND' ? RAILG : RAIL3; return boardLead(e, [[hx(0), hy(r)], [hx(-2), hy(r)]], {an: 'end'}); }
  return '';
}
const ENC_WIRE = (e) => /^E/.test(e.w[0]) || e.w[0] === 'L4';
const endsFor = (enc) => boardEnds('perf', 'final').filter((e) => enc || !ENC_WIRE(e));
export const perfboardList = (enc = true) => enc
  ? boardListHTML('perf', 'final', HOLES, 'Wires on the perfboard, with encoders', 'Final build. Each wire that leaves the perfboard, the hole or terminal it goes into, and what is at its other end. Parts on the board: R1–R8 (10 kΩ encoder pull-ups), R9–R12 (10 kΩ PWM pull-downs), R13 (100 kΩ), R14 (15 kΩ), C (0.1 µF) and 8 screw terminals.')
  : boardListHTML('perf', 'final', HOLES, 'Wires on the perfboard, without encoders', 'First build on a perfboard instead of a breadboard. Solder only the bottom part: the GND rail, R9–R12 (10 kΩ PWM pull-downs), R13 (100 kΩ), R14 (15 kΩ) and C (0.1 µF). Leave the encoder section empty; add it, in the same holes, when the encoders go in.', {ends: endsFor(false), note: 'the same wires as the breadboard in “Inside the box” (first build), soldered instead of pushed in'});

function pad(c, r, label, side = 'right', cls = 'pb-pad') {
  const x = hx(c), y = hy(r);
  const t = side === 'up'
    ? `<text class="pb-wl" transform="translate(${x + 4},${y - 9}) rotate(-90)">${label}</text>`
    : side === 'left'
      ? `<text class="pb-wl" x="${x - 12}" y="${y + 4}" text-anchor="end">${label}</text>`
      : side === 'down'
        ? `<text class="pb-wl" x="${x}" y="${y + 20}" text-anchor="middle">${label}</text>`
        : `<text class="pb-wl" x="${x + 10}" y="${y + 4}">${label}</text>`;
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="7"/>` + t;
}

export function perfboardSVG(enc = true) {
  let s = `<svg viewBox="70 ${enc ? 0 : 200} 1040 ${enc ? 1120 : 920}" role="img" aria-label="Perfboard layout, hole by hole, with every resistor, terminal, trace and wire">`;
  // board and holes
  s += `<rect class="pb-board" x="${hx(-0.9)}" y="${hy(-0.9)}" width="${35.8 * P}" height="${27.8 * P}" rx="8"/>`;
  for (const [c, r] of [[0, 0], [34, 0], [0, 26], [34, 26]]) s += `<circle class="pb-mount" cx="${hx(c)}" cy="${hy(r)}" r="8"/>`;
  for (let c = 0; c < 35; c++) for (let r = 0; r < 27; r++) {
    if ((c === 0 || c === 34) && (r === 0 || r === 26)) continue;
    s += `<circle class="pb-hole" cx="${hx(c)}" cy="${hy(r)}" r="3"/>`;
  }
  // column and row rulers
  for (let c = 0; c < 35; c += 2) s += `<text class="pb-ruler" x="${hx(c)}" y="${hy(-0.9) - 8}" text-anchor="middle">${c}</text>`;
  for (let r = 0; r < 27; r += 2) s += `<text class="pb-ruler" x="${hx(-0.9) - 8}" y="${hy(r) + 4}" text-anchor="end">${r}</text>`;

  // --- back side: rails and traces (bare wire) ---
  if (enc) s += trace(0, RAIL3, 33, RAIL3, 'pb-trace pb-r3');
  s += trace(0, RAILG, 33, RAILG, 'pb-trace pb-rg');
  if (enc) for (const g of GROUPS) {
    const V = g.c, G = g.c + 2, A = g.c + 4, B = g.c + 6;
    s += trace(V, 1, V, RAIL3) + trace(G, 1, G, 9) + trace(A, 1, A, 7) + trace(B, 1, B, 7);
  }
  for (const p of PWM) s += trace(p.c, 17, p.c, 23);
  s += trace(22, 17, 30, 17) + trace(26, RAILG, 26, 15) + trace(30, 21, 30, 23);

  // --- front side: parts ---
  // screw terminals: one 2-pole block per (V,G) and (A,B) pair
  if (!enc) s += `<rect class="pb-empty" x="${hx(0.4)}" y="${hy(-0.5)}" width="${33.2 * P}" height="${11.9 * P}" rx="6"/><text class="pb-sec bd-halo" x="${hx(17)}" y="${hy(5)}" text-anchor="middle">Encoder section: leave empty for now</text><text class="pb-val bd-halo" x="${hx(17)}" y="${hy(6)}" text-anchor="middle" style="font-size:12px">Terminals, R1–R8, the 3V3 rail and the G jumpers go here when the encoders arrive. Same holes as the full drawing.</text>`;
  if (enc) for (const g of GROUPS) {
    for (const k of [0, 4]) {
      const x1 = hx(g.c + k) - 0.9 * P, w = 3.8 * P;
      s += `<rect class="pb-term" x="${x1}" y="${hy(-0.4)}" width="${w}" height="${2.2 * P}" rx="3"/>`;
      for (const d of [0, 2]) s += `<rect class="pb-mouth" x="${hx(g.c + k + d) - 7}" y="${hy(-0.4) + 2}" width="14" height="9" rx="2"/><circle class="pb-screw" cx="${hx(g.c + k + d)}" cy="${hy(1)}" r="7"/>`;
    }
    ['V', 'G', 'A', 'B'].forEach((l, i) => { s += `<text class="pb-pole" x="${hx(g.c + 2 * i)}" y="${hy(2.3) + 4}" text-anchor="middle">${l}</text>`; });
    s += `<text class="pb-grp" x="${hx(g.c + 3)}" y="${hy(-1.6) - 168}" text-anchor="middle">${g.m} encoder cable</text>`;
    // pull-ups, G jumper, output pads
    s += resistor(g.c + 4, 7, RAIL3, g.ra, '10k') + resistor(g.c + 6, 7, RAIL3, g.rb, '10k');
    s += `<path class="pb-jump" d="M${hx(g.c + 2)},${hy(9)} C${hx(g.c + 2) + 20},${hy(10)} ${hx(g.c + 2) + 20},${hy(12)} ${hx(g.c + 2)},${hy(RAILG)}"/>`;
  }
  for (const p of PWM) {
    s += resistor(p.c, RAILG, 17, p.r, '10k');
  }
  // battery divider
  s += resistor(22, RAILG, 17, 'R14', '15k') + resistor(30, 17, 21, 'R13', '100k');
  s += `<path class="pb-leg" d="M${hx(26)},${hy(15)} V${hy(15.6)} M${hx(26)},${hy(16.4)} V${hy(17)}"/><path class="pb-cap" d="M${hx(26) - 9},${hy(15.6)} H${hx(26) + 9} M${hx(26) - 9},${hy(16.4)} H${hx(26) + 9}"/><text class="pb-lab" x="${hx(26) + 13}" y="${hy(16) - 2}">C</text><text class="pb-val" x="${hx(26) + 13}" y="${hy(16) + 10}">0.1 µF</text>`;
  // solder joints where parts meet traces
  if (enc) for (const g of GROUPS) for (const [c, r] of [[g.c + 4, 7], [g.c + 6, 7], [g.c + 4, RAIL3], [g.c + 6, RAIL3], [g.c + 2, 9], [g.c + 2, RAILG], [g.c, RAIL3]]) s += joint(c, r);
  for (const p of PWM) s += joint(p.c, RAILG) + joint(p.c, 17);
  for (const [c, r] of [[22, RAILG], [22, 17], [26, RAILG], [26, 15], [26, 17], [30, 17], [30, 21]]) s += joint(c, r);
  // section labels and rail names
  s += (enc ? `<text class="pb-rail" x="${hx(33.4)}" y="${hy(RAIL3) + 4}">3V3 rail</text>` : '') + `<text class="pb-rail" x="${hx(33.4)}" y="${hy(RAILG) + 4}">GND rail</text>`;
  s += `<text class="pb-sec bd-halo" x="${hx(5.3)}" y="${hy(12) + 5}">PWM pull-downs ↓</text><text class="pb-sec bd-halo" x="${hx(22)}" y="${hy(12) + 5}">Battery divider ↓</text>`;
  // every wire that leaves the board, from the model
  for (const e of endsFor(enc)) s += leadFor(e);
  // legend
  const ly = hy(27.2) + 150;
  s += `<line class="pb-trace" x1="150" y1="${ly}" x2="190" y2="${ly}"/><text class="pb-leg-t" x="198" y="${ly + 4}">bare wire on the back</text>`;
  s += `<path class="pb-jump" d="M390,${ly} H430"/><text class="pb-leg-t" x="438" y="${ly + 4}">insulated jumper on the front</text>`;
  s += `<text class="pb-leg-t" x="150" y="${ly + 28}">Coloured lead + tag = a wire leaving the board: its ID · where it goes.</text>`;
  return s + `</svg>`;
}
