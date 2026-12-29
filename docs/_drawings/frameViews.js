// Every frame version from the top and the front, at the same scale as the other frame
// drawings (1 px = 1 mm), so the views of one version line up with each other.
// opt: 'base' (the V1 base frame), 'a' (full frame, posts set in) or 'b' (full frame, real corners).
// The V1 top view is topView in v1.js. The side views are fullFrameSide() in fullFrame.js.
// New parts of the full frame are orange (.new), as in the other full frame drawings.

import {inch} from './v1.js';

const tires = (y0, y1) => [-58, 408].map((x) => [y0, y1].map((y) => `<rect class="tire" x="${x}" y="${y}" width="50" height="130" rx="6"/>`).join('')).join('');

/** Top view of the full frame, front at the top. opt: 'a' or 'b'. */
export function frameTop(opt) {
  const b = opt === 'b';
  const fy = b ? [0, 480] : [40, 440];
  let s = tires(-5, 375);
  s += `<rect class="wood" x="20" y="0" width="360" height="500"/>`;
  for (const y of [20, 460]) s += `<rect class="alu" x="20" y="${y}" width="360" height="20"/>`;
  // The U bars sit on the post tops, right above the middle cross members.
  for (const y of [160, 320]) s += `<rect class="alu" x="0" y="${y}" width="400" height="20"/>`;
  s += `<rect class="hidden" x="75" y="160" width="250" height="180"/><text x="200" y="232" text-anchor="middle" class="small">electronics box (under the deck)</text>`;
  s += `<rect class="hidden" x="160" y="375" width="80" height="80"/><text x="200" y="420" text-anchor="middle" class="small">battery</text>`;
  s += `<rect class="alu new" x="0" y="0" width="20" height="500"/><rect class="alu new" x="380" y="0" width="20" height="500"/>`;
  if (b) {
    for (const y of [0, 480]) s += `<rect class="alu new" x="20" y="${y}" width="360" height="20"/>`;
    s += `<text x="200" y="14" text-anchor="middle" class="small">B front top bar</text><text x="200" y="494" text-anchor="middle" class="small">B rear top bar</text>`;
    s += `<rect x="0" y="-3" width="20" height="3" fill="var(--jr-ink)"/><rect x="380" y="-3" width="20" height="3" fill="var(--jr-ink)"/><rect x="0" y="500" width="20" height="3" fill="var(--jr-ink)"/><rect x="380" y="500" width="20" height="3" fill="var(--jr-ink)"/>`;
  }
  for (const y of fy) for (const x of [0, 380]) s += `<rect x="${x + 3}" y="${y + 3}" width="14" height="14" fill="var(--jr-dark)"/>`;
  // D3 top deck outline, with the notch over the master switch.
  s += `<polygon points="0,0 400,0 400,500 120,500 120,370 0,370" fill="none" stroke="var(--jr-ink)" stroke-width="1.6" stroke-dasharray="10 4"/>`;
  s += `<rect class="box" x="40" y="390" width="60" height="50" rx="3"/><text x="70" y="419" text-anchor="middle" class="small">master</text>`;
  s += `<circle cx="200" cy="340" r="14" fill="var(--jr-warn)"/><text x="222" y="364" class="small">e-stop on D3</text>`;
  s += `<text x="10" y="255" text-anchor="middle" class="lbl">T</text><text x="390" y="255" text-anchor="middle" class="lbl">T</text>`;
  s += `<text x="300" y="175" text-anchor="middle" class="small">U bar</text><text x="300" y="335" text-anchor="middle" class="small">U bar</text>`;
  s += `<text x="70" y="455" text-anchor="middle" class="small">notch</text>`;
  if (b) {
    s += `<text x="480" y="14" class="small">F posts at the</text><text x="480" y="28" class="small">very corners</text>`;
  } else {
    s += `<path class="dim" d="M470 0 V40 M464 0 H476 M464 40 H476"/><text x="480" y="18" class="small">F posts 40 mm</text><text x="480" y="32" class="small">(${inch(40)}) in</text>`;
    s += `<text x="-70" y="54" text-anchor="end" class="small">F (under T)</text>`;
  }
  return `<svg viewBox="-40 0 800 660" role="img" aria-label="Top view of the full frame, option ${opt.toUpperCase()}, front at the top">
  <g transform="translate(150,70)">
    ${s}
    <text x="200" y="-38" text-anchor="middle" font-weight="600">FRONT</text>
    <text x="200" y="545" text-anchor="middle" font-weight="600">REAR · battery slides in here</text>
    <path class="dim" d="M0 -18 H400 M0 -24 V-12 M400 -24 V-12"/><text x="200" y="-22" text-anchor="middle" class="small">400 mm (${inch(400)})</text>
    <path class="dim" d="M-80 0 V500 M-86 0 H-74 M-86 500 H-74"/><text x="-90" y="247" text-anchor="end" class="small">500 mm</text><text x="-90" y="261" text-anchor="end" class="small">(${inch(500)})</text>
    <text x="480" y="250" class="small">orange: new parts</text><text x="480" y="264" class="small">dashed outline:</text><text x="480" y="278" class="small">the D3 top deck,</text><text x="480" y="292" class="small">drawn see-through</text>
  </g>
</svg>`;
}

/** Front view, seen from the front, so the rover's left side is on the right. opt: 'base', 'a' or 'b'. */
export function frameFront(opt) {
  const full = opt !== 'base';
  const deckTop = full ? 109 : 129; // y of the top deck's upper face; the ground is at y 400
  let s = `<path class="dim" d="M-110 400 H560"/>`;
  s += `<rect class="tire" x="-58" y="270" width="50" height="130" rx="6"/><rect class="tire" x="408" y="270" width="50" height="130" rx="6"/>`;
  s += `<rect class="hidden" x="-4" y="318" width="96" height="34"/><rect class="hidden" x="308" y="318" width="96" height="34"/>`;
  s += `<rect class="hidden" x="75" y="189" width="250" height="100"/><text x="200" y="244" text-anchor="middle" class="small">electronics box</text>`;
  s += `<rect class="wood" x="20" y="289" width="360" height="6"/>`;
  s += `<rect class="alu" x="0" y="295" width="20" height="20"/><rect class="alu" x="380" y="295" width="20" height="20"/><rect class="alu" x="20" y="295" width="360" height="20"/>`;
  s += `<text x="200" y="310" text-anchor="middle" class="small">front cross member X</text>`;
  s += `<rect class="alu" x="0" y="155" width="20" height="140"/><rect class="alu" x="380" y="155" width="20" height="140"/>`;
  s += `<rect class="alu" x="0" y="135" width="400" height="20"/><text x="200" y="150" text-anchor="middle" class="small">U bar</text>`;
  if (full) {
    s += `<rect class="alu new" x="0" y="135" width="20" height="160"/><rect class="alu new" x="380" y="135" width="20" height="160"/>`;
    s += `<rect class="alu new" x="0" y="115" width="20" height="20"/><rect class="alu new" x="380" y="115" width="20" height="20"/>`;
    if (opt === 'b') s += `<rect class="alu new" x="20" y="115" width="360" height="20"/><text x="200" y="130" text-anchor="middle" class="small">B front top bar</text>`;
    s += `<rect class="wood new" x="0" y="109" width="400" height="6"/>`;
    s += `<text x="26" y="220" class="lbl">F</text><text x="374" y="220" text-anchor="end" class="lbl">F</text>`;
    s += `<text x="-6" y="128" text-anchor="end" class="small">T</text><text x="406" y="128" class="small">T</text>`;
    s += `<text x="-6" y="104" text-anchor="end" class="small">D3 top deck</text>`;
  } else {
    s += `<rect class="wood" x="0" y="129" width="400" height="6"/>`;
    s += `<text x="26" y="230" class="small">P</text><text x="374" y="230" text-anchor="end" class="small">P</text>`;
    s += `<text x="-6" y="124" text-anchor="end" class="small">D2 cargo deck</text>`;
  }
  s += `<rect class="box" x="82" y="${deckTop - 28}" width="36" height="28" rx="3"/><ellipse class="estop" cx="100" cy="${deckTop - 33}" rx="20" ry="7"/><text x="126" y="${deckTop - 10}" class="small">e-stop</text>`;
  const h = 400 - deckTop;
  return `<svg viewBox="0 40 880 500" role="img" aria-label="Front view of the ${full ? 'full frame, option ' + opt.toUpperCase() : 'V1 base frame'}">
  <g transform="translate(180,30)">
    ${s}
    <text x="-33" y="262" text-anchor="middle" class="small">RIGHT</text><text x="433" y="262" text-anchor="middle" class="small">LEFT</text>
    <path class="dim" d="M150 352 V400 M144 352 H156"/><text x="160" y="384" class="small">about 50 mm (2") clearance</text>
    <path class="dim" d="M530 ${deckTop} V400 M524 ${deckTop} H536"/><text x="540" y="${deckTop + h / 2 - 7}" class="small">${h} mm (${inch(h)})</text><text x="540" y="${deckTop + h / 2 + 7}" class="small">ground to deck top</text>
    <path class="dim" d="M0 428 H400 M0 422 V434 M400 422 V434"/><text x="200" y="446" text-anchor="middle" class="small">frame 400 mm (${inch(400)})</text>
    <path class="dim" d="M-58 462 H458 M-58 456 V468 M458 456 V468"/><text x="200" y="480" text-anchor="middle" class="small">about 516 mm (${inch(516)}) over the tires</text>
  </g>
</svg>`;
}
