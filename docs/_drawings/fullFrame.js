// SVG drawings for the optional full frame upgrade (the Full frame section of docs/frame.mdx), options A and B.
// The base frame is drawn in normal colours and the new parts in orange (.new), as in the stage drawings.

import {barRows, inch} from './v1.js';

const tri = (x, y, dx, dy) => `<polygon class="new" points="${x},${y} ${x + dx},${y} ${x},${y + dy}"/>`;

/** Left side view, front on the left. opt: 'base' (the V1 frame, no full frame), 'a' (posts 40 mm in) or 'b' (posts at the corners). */
export function fullFrameSide(opt) {
  if (opt === 'base') return baseSide();
  const b = opt === 'b';
  const fx = b ? [0, 480] : [40, 440];
  let s = '';
  for (const x of fx) s += `<rect class="alu new" x="${x}" y="135" width="20" height="160"/>`;
  if (b) {
    // One bracket behind each post (on the side away from the end), bolts through the rail and the top rail.
    s += tri(20, 295, 16, -16) + tri(480, 295, -16, -16) + tri(20, 135, 16, 16) + tri(480, 135, -16, 16);
    for (const x of [10, 490]) s += `<path d="M${x} 321 V275 M${x} 109 V155" stroke="var(--jr-ink)" stroke-width="3" stroke-dasharray="3 2"/><rect x="${x - 6}" y="315" width="12" height="5" fill="var(--jr-ink)"/>`;
    s += `<rect x="-3" y="295" width="3" height="20" fill="var(--jr-ink)"/><rect x="500" y="295" width="3" height="20" fill="var(--jr-ink)"/>`;
    s += `<rect x="-3" y="115" width="3" height="20" fill="var(--jr-ink)"/><rect x="500" y="115" width="3" height="20" fill="var(--jr-ink)"/>`;
  } else {
    for (const x of fx) s += tri(x, 295, -16, -16) + tri(x + 20, 295, 16, -16) + tri(x, 135, -16, 16) + tri(x + 20, 135, 16, 16);
    s += `<path class="dim" d="M0 92 H40 M0 86 V98 M40 86 V98"/><text x="20" y="70" text-anchor="middle" class="small">40 mm</text><text x="20" y="84" text-anchor="middle" class="small">${inch(40)}</text>`;
    s += `<path class="dim" d="M460 92 H500 M460 86 V98 M500 86 V98"/><text x="480" y="70" text-anchor="middle" class="small">40 mm</text><text x="480" y="84" text-anchor="middle" class="small">${inch(40)}</text>`;
  }
  return `<svg viewBox="0 0 800 500" role="img" aria-label="Side view of the full frame, option ${opt.toUpperCase()}, front on the left">
  <g transform="translate(120,50)">
    <path class="dim" d="M-90 400 H580"/>
    <text x="0" y="-22" font-weight="600">FRONT</text><text x="500" y="-22" text-anchor="end" font-weight="600">REAR</text>
    <rect class="hidden" x="160" y="189" width="180" height="100"/><text x="250" y="244" text-anchor="middle" class="small">electronics box</text>
    <rect class="hidden" x="378" y="199" width="96" height="90"/><text x="408" y="270" text-anchor="middle" class="small">battery</text>
    <rect class="wood" x="0" y="289" width="500" height="6"/>
    <rect class="alu" x="0" y="295" width="500" height="20"/>
    <rect class="alu" x="160" y="155" width="20" height="140"/><rect class="alu" x="320" y="155" width="20" height="140"/>
    <rect class="alu" x="160" y="135" width="20" height="20"/><rect class="alu" x="320" y="135" width="20" height="20"/>
    ${s}
    <rect class="alu new" x="0" y="115" width="500" height="20"/>
    <rect class="new" x="0" y="109" width="500" height="6"/>
    ${tri(160, 135, -16, 16)}${tri(180, 135, 16, 16)}${tri(320, 135, -16, 16)}${tri(340, 135, 16, 16)}
    <rect class="box" x="322" y="81" width="36" height="28" rx="3"/><ellipse class="estop" cx="340" cy="76" rx="20" ry="7"/>
    <circle class="tire" cx="60" cy="335" r="65"/><circle cx="60" cy="335" r="11" fill="var(--jr-paper)"/>
    <circle class="tire" cx="440" cy="335" r="65"/><circle cx="440" cy="335" r="11" fill="var(--jr-paper)"/>
    <text x="250" y="102" text-anchor="middle" class="lbl">D3 top deck</text>
    <text x="250" y="130" text-anchor="middle" class="small">T rail (left side)</text>
    <text x="${fx[0] + 26}" y="220" class="lbl">F</text><text x="${fx[1] - 6}" y="220" text-anchor="end" class="lbl">F</text>
    <text x="186" y="230" class="small">P</text><text x="346" y="230" class="small">P</text>
    <text x="186" y="150" class="small">U</text><text x="250" y="310" text-anchor="middle" class="small">R rail</text>
    <path class="dim" d="M-40 135 V295 M-46 135 H-34 M-46 295 H-34"/><text x="-48" y="212" text-anchor="end" class="small">F 160</text><text x="-48" y="226" text-anchor="end" class="small">${inch(160)}</text>
    <path class="dim" d="M530 155 V295 M524 155 H536 M524 295 H536"/><text x="538" y="222" class="small">P 140</text><text x="538" y="236" class="small">${inch(140)}</text>
    <path class="dim" d="M590 109 V295 M584 109 H596 M584 295 H596"/><text x="598" y="186" class="small">186 mm</text><text x="598" y="200" class="small">(${inch(186)})</text><text x="598" y="214" class="small">to deck top</text><text x="598" y="232" class="small">D2 was 166</text><text x="598" y="246" class="small">(${inch(166)})</text>
    <path class="dim" d="M0 428 H500 M0 422 V434 M500 422 V434"/><text x="250" y="446" text-anchor="middle" class="small">500 mm (${inch(500)})</text>
  </g>
</svg>`;
}

/** Left side view of the V1 base frame, front on the left: the cargo deck D2 on the posts, no full frame. */
function baseSide() {
  return `<svg viewBox="0 70 800 430" role="img" aria-label="Side view of the V1 base frame, front on the left">
  <g transform="translate(120,50)">
    <path class="dim" d="M-90 400 H580"/>
    <text x="0" y="40" font-weight="600">FRONT</text><text x="500" y="40" text-anchor="end" font-weight="600">REAR</text>
    <rect class="hidden" x="160" y="189" width="180" height="100"/><text x="250" y="244" text-anchor="middle" class="small">electronics box</text>
    <rect class="hidden" x="378" y="199" width="96" height="90"/><text x="426" y="225" text-anchor="middle" class="small">battery</text>
    <rect class="wood" x="0" y="289" width="500" height="6"/>
    <rect class="alu" x="0" y="295" width="500" height="20"/>
    <rect class="alu" x="160" y="155" width="20" height="140"/><rect class="alu" x="320" y="155" width="20" height="140"/>
    <rect class="alu" x="160" y="135" width="20" height="20"/><rect class="alu" x="320" y="135" width="20" height="20"/>
    <rect class="wood" x="130" y="129" width="240" height="6"/>
    <rect class="box" x="322" y="101" width="36" height="28" rx="3"/><ellipse class="estop" cx="340" cy="96" rx="20" ry="7"/>
    <circle class="tire" cx="60" cy="335" r="65"/><circle cx="60" cy="335" r="11" fill="var(--jr-paper)"/>
    <circle class="tire" cx="440" cy="335" r="65"/><circle cx="440" cy="335" r="11" fill="var(--jr-paper)"/>
    <text x="250" y="120" text-anchor="middle" class="lbl">D2 cargo deck</text>
    <text x="186" y="230" class="small">P</text><text x="346" y="230" class="small">P</text>
    <text x="186" y="150" class="small">U</text><text x="250" y="310" text-anchor="middle" class="small">R rail</text>
    <text x="250" y="284" text-anchor="middle" class="small">D1 lower deck</text>
    <text x="400" y="104" class="small">e-stop</text>
    <path class="dim" d="M530 155 V295 M524 155 H536 M524 295 H536"/><text x="538" y="222" class="small">P 140</text><text x="538" y="236" class="small">${inch(140)}</text>
    <path class="dim" d="M590 129 V295 M584 129 H596 M584 295 H596"/><text x="598" y="200" class="small">166 mm</text><text x="598" y="214" class="small">(${inch(166)})</text><text x="598" y="228" class="small">to deck top</text>
    <path class="dim" d="M0 428 H500 M0 422 V434 M500 422 V434"/><text x="250" y="446" text-anchor="middle" class="small">500 mm (${inch(500)})</text>
  </g>
</svg>`;
}

/** Close-up of the front-left corner, seen from the left side, front on the left. 1 px = 1 mm. */
export function cornerJoint(opt) {
  const x0 = 60, zz = z => 300 - z, a = opt === 'a', px = a ? x0 + 40 : x0;
  const br = (x, z, dir, up) => { const y = zz(z); return `<polygon class="new" points="${x},${y} ${x + 16 * dir},${y} ${x},${y + (up ? 16 : -16)}"/>`; };
  let s = `<rect class="alu" x="${x0}" y="${zz(20)}" width="300" height="20"/><text x="${x0 + 200}" y="${zz(6)}" class="small">rail R</text>`;
  s += `<rect class="alu new" x="${px}" y="${zz(180)}" width="20" height="160"/>`;
  s += `<rect class="alu new" x="${x0}" y="${zz(200)}" width="300" height="20"/><text x="${x0 + 150}" y="${zz(186)}" class="small">top rail T</text>`;
  s += `<rect class="wood" x="${x0}" y="${zz(206)}" width="300" height="6"/>`;
  s += `<text x="${px + 26}" y="${zz(110)}" class="lbl">F</text>`;
  if (a) {
    s += br(px, 20, -1, false) + br(px + 20, 20, 1, false) + br(px, 180, -1, true) + br(px + 20, 180, 1, true);
    s += `<path class="dim" d="M${x0} ${zz(-14)} H${px} M${x0} ${zz(-8)} V${zz(-20)} M${px} ${zz(-8)} V${zz(-20)}"/><text x="${x0 + 20}" y="${zz(-32)}" class="small" text-anchor="middle">40 mm (${inch(40)})</text>`;
    s += `<text x="${x0 + 90}" y="${zz(110)}" class="small">2 brackets at the bottom,</text><text x="${x0 + 90}" y="${zz(96)}" class="small">2 at the top, as in stage 2</text>`;
  } else {
    s += br(px + 20, 20, 1, false) + br(px + 20, 180, 1, true);
    s += `<path d="M${px + 10} ${zz(-6)} V${zz(42)} M${px + 10} ${zz(203)} V${zz(158)}" stroke="var(--jr-ink)" stroke-width="4" stroke-dasharray="3 2"/>`;
    s += `<rect x="${px + 3}" y="${zz(-1)}" width="14" height="6" fill="var(--jr-ink)"/><rect x="${px + 3}" y="${zz(203)}" width="14" height="3" fill="var(--jr-ink)"/>`;
    s += `<rect x="${x0 - 3}" y="${zz(20)}" width="3" height="20" fill="var(--jr-ink)"/><rect x="${x0 - 3}" y="${zz(200)}" width="3" height="20" fill="var(--jr-ink)"/>`;
    s += ['M5 bolt through the rail,', 'into a thread tapped in', 'the end of the post,', 'top and bottom, plus', '1 bracket behind it'].map((t, i) => `<text x="${x0 + 60}" y="${zz(124 - 14 * i)}" class="small">${t}</text>`).join('');
    s += `<text x="${x0 - 6}" y="${zz(232)}" class="small">black end caps</text>`;
  }
  s += `<text x="${x0}" y="${zz(-48)}" class="small">FRONT</text>`;
  return `<svg viewBox="0 52 400 306" role="img" aria-label="Front-left corner joint, option ${opt.toUpperCase()}">${s}</svg>`;
}

/** D3 cutting and drilling, seen from above, front at the top. Option B adds 3 clearance holes for the corner bolt heads. */
export function topDeckD3(opt) {
  const b = opt === 'b';
  const big = b ? `<circle class="hole" cx="10" cy="10" r="5"/><circle class="hole" cx="390" cy="10" r="5"/><circle class="hole" cx="390" cy="490" r="5"/>
    <circle cx="10" cy="10" r="8" fill="none" stroke="var(--jr-warn)" stroke-width="2"/><circle cx="390" cy="10" r="8" fill="none" stroke="var(--jr-warn)" stroke-width="2"/><circle cx="390" cy="490" r="8" fill="none" stroke="var(--jr-warn)" stroke-width="2"/>
    <text x="200" y="163" text-anchor="middle" class="small" style="fill:var(--jr-warn)">option B: 3 extra 10 mm (3/8") holes</text><text x="200" y="177" text-anchor="middle" class="small" style="fill:var(--jr-warn)">over the corner bolt heads</text>` : '';
  return `<svg viewBox="0 0 660 640" role="img" aria-label="Top deck D3 cutting and drilling, seen from above, front at the top">
  <g transform="translate(120,60)">
    <text x="200" y="-34" text-anchor="middle" font-weight="600">FRONT</text>
    <polygon class="wood" points="0,0 400,0 400,500 120,500 120,370 0,370"/>
    <rect class="hidden" x="0" y="0" width="20" height="500"/><rect class="hidden" x="380" y="0" width="20" height="500"/>
    <rect class="hidden" x="40" y="390" width="60" height="50"/><text x="70" y="419" text-anchor="middle" class="small">master</text>
    <circle class="hidden" cx="200" cy="340" r="22"/><text x="200" y="378" text-anchor="middle" class="small">e-stop box: same spot as on D2</text>
    <circle class="hole" cx="10" cy="40" r="5"/><circle class="hole" cx="10" cy="190" r="5"/><circle class="hole" cx="10" cy="340" r="5"/>
    <circle class="hole" cx="390" cy="40" r="5"/><circle class="hole" cx="390" cy="250" r="5"/><circle class="hole" cx="390" cy="460" r="5"/>
    <text x="22" y="44" class="small">40 (${inch(40)})</text><text x="22" y="194" class="small">190 (${inch(190)})</text><text x="22" y="344" class="small">340 (${inch(340)})</text>
    <text x="378" y="44" text-anchor="end" class="small">40 (${inch(40)})</text><text x="378" y="254" text-anchor="end" class="small">250 (${inch(250)})</text><text x="378" y="464" text-anchor="end" class="small">460 (${inch(460)})</text>
    ${big}
    <text x="200" y="95" text-anchor="middle">D3 · 6 mm plywood</text>
    <text x="200" y="113" text-anchor="middle" class="small">6 holes 5.5 mm (7/32"),</text><text x="200" y="127" text-anchor="middle" class="small">10 mm (3/8") in from the side edges</text>
    <text x="200" y="143" text-anchor="middle" class="small">dashed: T rails, master switch and e-stop underneath</text>
    <path class="dim" d="M0 -14 H400 M0 -20 V-8 M400 -20 V-8"/><text x="200" y="-18" text-anchor="middle" class="small">400 mm (${inch(400)})</text>
    <path class="dim" d="M430 0 V500 M424 0 H436 M424 500 H436"/><text x="440" y="247" class="small">500 mm</text><text x="440" y="261" class="small">(${inch(500)})</text>
    <path class="dim" d="M0 528 H120 M0 522 V534 M120 522 V534"/><text x="60" y="546" text-anchor="middle" class="small">notch 120 mm (${inch(120)})</text>
    <path class="dim" d="M-24 370 V500 M-30 370 H-18 M-30 500 H-18"/><text x="-30" y="433" text-anchor="end" class="small">130 mm</text><text x="-30" y="447" text-anchor="end" class="small">(${inch(130)})</text>
    <text x="260" y="530" text-anchor="middle" font-weight="600">REAR · battery slides in here</text>
  </g>
</svg>`;
}

/** How to cut the spare bars, drawn to scale, 1 px = 2 mm, in mm and inches. */
export function fullFrameCuts(opt) {
  const rows = opt === 'b'
    ? [['Bar 5', [[500, 'T'], [500, 'T'], [160, 'F']], 50],
       ['Bar 6', [[360, 'B'], [360, 'B'], [160, 'F'], [160, 'F']], 165],
       ['Bar 7', [[160, 'F']], 1050, 'keep for later']]
    : [['Bar 5', [[500, 'T'], [500, 'T'], [160, 'F']], 50],
       ['Bar 6', [[160, 'F'], [160, 'F'], [160, 'F']], 730, 'keep for later']];
  return barRows(rows, ['Drawn to scale, 1 px = 2 mm. Allow about 3 mm (1/8") per cut.' + (opt === 'b' ? ' B is the front or rear top bar.' : ''),
    'Bar 4’s ~790 mm (31 1/8") offcut stays untouched for V2.']);
}

/** Every bar for the full version (base frame plus option A or B), drawn to scale, 1 px = 2 mm, in mm and inches. */
export function fullVersionCuts(opt) {
  const base = [
    ['Bar 1', [[500, 'R'], [500, 'R'], [140, 'P']], 74],
    ['Bar 2', [[360, 'X'], [360, 'X'], [360, 'X']], 134],
    ['Bar 3', [[360, 'X'], [400, 'U'], [400, 'U']], 54],
    ['Bar 4', [[140, 'P'], [140, 'P'], [140, 'P']], 790, 'keep for V2'],
  ];
  const extra = opt === 'b'
    ? [['Bar 5', [[500, 'T'], [500, 'T'], [160, 'F']], 50],
       ['Bar 6', [[360, 'B'], [360, 'B'], [160, 'F'], [160, 'F']], 165],
       ['Bar 7', [[160, 'F']], 1050, 'keep for later']]
    : [['Bar 5', [[500, 'T'], [500, 'T'], [160, 'F']], 50],
       ['Bar 6', [[160, 'F'], [160, 'F'], [160, 'F']], 730, 'keep for later']];
  return barRows(base.concat(extra), ['Drawn to scale, 1 px = 2 mm. Each bar is 1220 mm (48"). Allow about 3 mm (1/8") per cut.',
    'Bars 1–4: the base frame (stage 1). Bars ' + (opt === 'b' ? '5–7' : '5–6') + ': the full frame, option ' + opt.toUpperCase() + (opt === 'b' ? '. B is the front or rear top bar.' : '.')]);
}
