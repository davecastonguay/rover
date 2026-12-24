// Hole-by-hole drawing of the breadboard (half-size, 400 points: 30 columns, rows a–j, 2 rails per side).
// Without encoders (first build): only the bottom half and the bottom blue (−) rail are used.
// With encoders: the top half holds the encoder pull-ups, the top red rail is 3V3 and the top blue rail is GND.
// Styled in src/css/custom.css (.pb-*, .bd-*, .bl-*). The wires come from the shared model, so they match “Inside the box”.
import {boardEnds, boardLead, boardListHTML, stackTags} from './wiringLayout/model.js';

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
// With encoders: per motor, A and B strips (columns b and b+2), encoder V into the top red rail, G into the top blue rail.
export const ENC = [
  {m: 'FL', b: 4, v: 8, g: 8, ra: 'R7', rb: 'R8'},
  {m: 'RL', b: 10, v: 14, g: 14, ra: 'R9', rb: 'R10'},
  {m: 'FR', b: 16, v: 20, g: 20, ra: 'R11', rb: 'R12'},
  {m: 'RR', b: 22, v: 27, g: 28, ra: 'R13', rb: 'R14'},
];
const JUMP_C = 29; // J1: top blue rail to bottom blue rail, so both are GND

// Where each pin sits. Without encoders the model's breadboard pins; with encoders the perfboard's pins, placed on the breadboard.
export const HOLES = {GND: 'GND rail (bottom blue), column 2', IN25: 'hole 3f', OUT25: 'hole 3h', IN27: 'hole 9f', OUT27: 'hole 9h', IN23: 'hole 15f', OUT23: 'hole 15h', IN18: 'hole 21f', OUT18: 'hole 21h', BATT: 'hole 26f', 'SW+': 'hole 30f', '3V3': 'top red rail (3V3), column 2'};
for (const e of ENC) Object.assign(HOLES, {[e.m + '+']: `top red rail (3V3), column ${e.v}`, [e.m + '-']: `top blue rail (GND), column ${e.g}`,
  [e.m + 'a']: `hole ${e.b}b`, [e.m + 'b']: `hole ${e.b + 2}b`, [e.m + 'A']: `hole ${e.b}d`, [e.m + 'B']: `hole ${e.b + 2}d`});

// With encoders the breadboard carries the perfboard's wires: same IDs, but pushed in instead of soldered.
export const breadboardFix = (h) => h
  .replace(/([Ss])oldered to the perfboard( rail)?/g, (m, c) => (c === 'S' ? 'P' : 'p') + 'ushed into the breadboard')
  .replace(/([Pp])erfboard screw terminal/g, (m, c) => (c === 'P' ? 'P' : 'p') + 'ushed into the breadboard (crimp a pin on the stranded end, or tin it with solder)')
  .replace(/Perfboard/g, 'Breadboard').replace(/perfboard/g, 'breadboard');
const endsFor = (enc) => enc ? boardEnds('perf', 'final') : boardEnds('bb', 'first');

function leadsFor(ends, enc) {
  const top = hy('tp') - 48, bot = hy('bp') + 50;
  const out = [], tops = [];
  for (const e of ends) {
    const p = e.pin;
    let m = p.match(/^(IN|OUT)(\d+)$/);
    if (m) {
      const c = {25: 3, 27: 9, 23: 15, 18: 21}[m[2]];
      if (m[1] === 'IN') tops.push({e, x: hx(c), from: [[hx(c), hy('f')]]});
      else out.push(boardLead(e, [[hx(c), hy('h')], [hx(c) + 12, hy('h')], [hx(c) + 12, bot]]));
      continue;
    }
    if (p === 'BATT') { tops.push({e, x: hx(26), from: [[hx(26), hy('f')]], y2: true}); continue; }
    if (p === 'SW+') { tops.push({e, x: hx(30), from: [[hx(30), hy('f')]]}); continue; }
    if (p === 'GND') { out.push(boardLead(e, [[hx(2), hy('bm')], [hx(-1.2), hy('bm')]], {an: 'end'})); continue; }
    if (p === '3V3') { out.push(boardLead(e, [[hx(2), hy('tp')], [hx(-1.2), hy('tp')]], {an: 'end'})); continue; }
    m = p.match(/^(FL|RL|FR|RR)([+\-abAB])$/);
    if (m) {
      const g = ENC.find(x => x.m === m[1]), k = m[2];
      if (k === '+') tops.push({e, x: hx(g.v), from: [[hx(g.v), hy('tp')]]});
      else if (k === '-') { const x = hx(g.g) + (g.g === g.v ? 12 : 0); tops.push({e, x, from: [[hx(g.g), hy('tm')], [x, hy('tm')]]}); }
      else {
        const c = g.b + (k.toLowerCase() === 'b' ? 2 : 0), r = k === k.toLowerCase() ? 'b' : 'd', x = hx(c) + (r === 'b' ? -12 : 12);
        tops.push({e, x, from: [[hx(c), hy(r)], [x, hy(r)]]});
      }
    }
  }
  if (!enc) {
    for (const t of tops) out.push(boardLead(t.e, t.from.concat([[t.x, t.y2 ? top - 30 : top]])));
  } else {
    for (const t of stackTags(tops, hy('tp') - 30, 160)) out.push(boardLead(t.e, t.from.concat([[t.x, t.y]]), {an: 'start', rot: true}));
  }
  return out.join('');
}

const INTRO0 = 'Without encoders (first build). Each wire that leaves the breadboard, the hole it goes into, and what is at its other end. Parts: R1–R4 (10 kΩ pull-downs), R5 (100 kΩ), R6 (15 kΩ) and C (0.1 µF).';
const INTRO1 = 'With encoders, still on a breadboard. The bottom half is the same as without encoders; the top half adds R7–R14 (10 kΩ encoder pull-ups to the top red 3V3 rail) and J1, a jumper that makes the top blue rail GND. The encoder wires are stranded: crimp a pin on each end or tin it before pushing it in.';
export const breadboardList = (enc = false) => enc
  ? boardListHTML('perf', 'final', HOLES, 'Wires on the breadboard, with encoders', INTRO1, {fix: breadboardFix, note: 'the same wires as the perfboard in “Inside the box”, pushed into the breadboard instead of soldered'})
  : boardListHTML('bb', 'first', HOLES, 'Wires on the breadboard, without encoders', INTRO0);

const text = (x, y, t, cls = 'pb-wl', a = 'start') => `<text class="${cls} bd-halo" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
function resV(c, r1, r2, lab, val, left) {
  const x = hx(c), y1 = hy(r1), y2 = hy(r2), m = (y1 + y2) / 2, tx = left ? x - 9 : x + 9, an = left ? 'end' : 'start';
  return `<path class="pb-leg" d="M${x},${y1} V${m - 13} M${x},${m + 13} V${y2}"/><rect class="pb-res" x="${x - 6}" y="${m - 13}" width="12" height="26" rx="5"/>` +
    (lab ? text(tx, m - 1, lab, 'pb-lab', an) + text(tx, m + 10, val, 'pb-val', an) : '');
}
function resH(c1, c2, r, lab, val) {
  const y = hy(r), x1 = hx(c1), x2 = hx(c2), m = (x1 + x2) / 2;
  return `<path class="pb-leg" d="M${x1},${y} H${m - 15} M${m + 15},${y} H${x2}"/><rect class="pb-res" x="${m - 15}" y="${y - 6}" width="30" height="12" rx="5"/>` +
    text(m, y - 10, `${lab} · ${val}`, 'pb-lab', 'middle');
}

export function breadboardSVG(enc = false) {
  const vy = enc ? -215 : 30;
  let s = `<svg viewBox="-20 ${vy} 1000 ${700 - vy}" role="img" aria-label="Breadboard layout, hole by hole, ${enc ? 'with' : 'without'} encoders">`;
  const L = hx(0.2), R = hx(30.8);
  s += `<rect class="bd-board" x="${L}" y="${hy('tp') - 22}" width="${R - L}" height="${hy('bp') - hy('tp') + 44}" rx="10"/>`;
  s += `<rect class="bd-channel" x="${L + 6}" y="${hy('e') + 18}" width="${R - L - 12}" height="${hy('f') - hy('e') - 36}" rx="3"/>`;
  // the metal inside: 5-hole column strips and the long rails
  for (let c = 1; c <= 30; c++) for (const [a, b] of [['a', 'e'], ['f', 'j']])
    s += `<rect class="bd-strip${a === 'a' && !enc ? ' bd-unused' : ''}" x="${hx(c) - 7}" y="${hy(a) - 7}" width="14" height="${hy(b) - hy(a) + 14}" rx="7"/>`;
  for (const r of ['tp', 'tm', 'bm', 'bp']) {
    const cls = r === 'bm' || (enc && r === 'tm') ? 'bd-gnd' : enc && r === 'tp' ? 'bd-3v3' : 'bd-unused';
    s += `<rect class="bd-strip ${cls}" x="${hx(2) - 8}" y="${hy(r) - 7}" width="${hx(30) - hx(2) + 16}" height="14" rx="7"/>`;
  }
  for (const [r, cls] of [['tp', 'bd-red'], ['tm', 'bd-blue'], ['bm', 'bd-blue'], ['bp', 'bd-red']]) {
    const y = hy(r) + (r === 'tp' || r === 'bm' ? -12 : 12);
    s += `<line class="${cls}" x1="${hx(1.5)}" y1="${y}" x2="${hx(29.5)}" y2="${y}"/>`;
  }
  // holes
  for (let c = 1; c <= 30; c++) {
    for (const r of 'abcdefghij') s += `<rect class="bd-hole" x="${hx(c) - 3.5}" y="${hy(r) - 3.5}" width="7" height="7" rx="1"/>`;
    if (railHole(c)) for (const r of ['tp', 'tm', 'bm', 'bp']) s += `<rect class="bd-hole" x="${hx(c) - 3.5}" y="${hy(r) - 3.5}" width="7" height="7" rx="1"/>`;
  }
  // rulers and rail names
  for (const c of [1, 5, 10, 15, 20, 25, 30]) s += text(hx(c), hy('e') + 18, c, 'pb-ruler', 'middle');
  for (const r of 'abcdefghij') s += text(L + 10, hy(r) + 4, r, 'pb-ruler', 'middle') + text(R - 10, hy(r) + 4, r, 'pb-ruler', 'middle');
  s += enc
    ? text(R + 8, hy('tp') + 4, '+ = 3V3 rail', 'pb-rail') + text(R + 8, hy('tm') + 4, '− = GND rail', 'pb-rail')
    : text(R + 8, hy('tp') + 4, '+ (not used)', 'pb-wl') + text(R + 8, hy('tm') + 4, '− (not used)', 'pb-wl');
  s += text(R + 8, hy('bm') + 4, '− = GND rail', 'pb-rail') + text(R + 8, hy('bp') + 4, '+ (not used)', 'pb-wl');
  if (!enc) s += text(hx(12), hy('b') + 4, 'Top half (rows a–e) and top rails: not used without encoders', 'bd-note', 'middle');

  // bottom half: PWM pull-downs and battery divider (same in both versions)
  for (const p of PWM) s += resV(p.c, 'j', 'bm', p.r, '10k', true) + text(hx(p.c) - 9, hy('g') + 4, p.m, 'pb-lab', 'end');
  s += resH(30, 26, 'h', 'R5', '100k');
  s += resV(26, 'j', 'bm', 'R6', '15k');
  const cx1 = hx(26), cy1 = hy('i'), cx2 = hx(28), cy2 = hy('bm');
  s += `<path class="pb-leg" d="M${cx1},${cy1} H${hx(27.5)} V${(cy1 + cy2) / 2 - 4} M${hx(27.5)},${(cy1 + cy2) / 2 + 4} V${cy2 - 8} L${cx2},${cy2}"/>`;
  s += `<path class="pb-cap" d="M${hx(27.5) - 9},${(cy1 + cy2) / 2 - 4} h18 M${hx(27.5) - 9},${(cy1 + cy2) / 2 + 4} h18"/>` + text(hx(27.5) + 12, (cy1 + cy2) / 2 + 4, 'C 0.1 µF', 'pb-val');
  s += text(hx(9), hy('bp') + 26, 'PWM pull-downs (bottom half)', 'bd-tag', 'middle') + text(hx(27), hy('bp') + 26, 'Battery divider', 'bd-tag', 'middle');

  // top half with encoders: 8 pull-ups from row a to the 3V3 rail, and J1
  if (enc) {
    for (const g of ENC) {
      for (const [c, lab] of [[g.b, g.ra], [g.b + 2, g.rb]]) s += resV(c, 'a', 'tp', '', '') + text(hx(c), hy('c') + 4, lab, 'pb-lab', 'middle');
      s += text(hx(g.b + 1), hy('e') + 4, g.m + ' A·B', 'pb-val', 'middle');
    }
    const xj = hx(30.55);
    s += `<path class="pb-jump" d="M${hx(JUMP_C)},${hy('tm')} H${xj} V${hy('bm')} H${hx(JUMP_C)}"/>` + text(xj - 6, (hy('tm') + hy('f')) / 2, 'J1', 'pb-lab', 'end');
  }

  // every wire that leaves the board, from the model
  s += leadsFor(endsFor(enc), enc);
  s += text(hx(15.5), enc ? hy('tp') - 345 : hy('tp') - 100, enc ? 'To the ESP32 and the encoder cables' : 'To the ESP32 (22 AWG solid wire)', 'bd-tag', 'middle');
  s += text(hx(12), hy('bp') + 80, 'To the motor drivers (male-female jumpers, female end on the MDD10A pin)', 'bd-tag', 'middle');

  // legend
  const ly = hy('bp') + 112;
  s += `<rect class="bd-strip" x="150" y="${ly - 7}" width="40" height="14" rx="7"/>` + text(198, ly + 4, 'metal strip inside: these holes are joined', 'pb-leg-t');
  if (enc) s += `<path class="pb-jump" d="M520,${ly} H560"/>` + text(568, ly + 4, 'J1: short jumper wire', 'pb-leg-t');
  s += text(150, ly + 30, 'Coloured lead + tag = a wire leaving the board: its ID · where it goes. Colours as in “Inside the box”.', 'pb-leg-t');
  return s + `</svg>`;
}
