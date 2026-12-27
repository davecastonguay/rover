// Stage-by-stage drawings of the V1 build: a top view of the rover that fills in as the stages go.
// Same geometry as docs/_drawings/v1.js (topView): 1 px = 1 mm, frame 400 × 500, front at the top.
// Parts added in the stage being shown are drawn in orange ("new") and labelled. Earlier parts are
// drawn normally, without labels. Thumbnails (thumb = true) leave out all text.

import {inch} from '../../docs/_drawings/v1.js';

const FRONT_REAR = `<text x="200" y="-38" text-anchor="middle" font-weight="600">FRONT</text>
  <text x="200" y="548" text-anchor="middle" font-weight="600">REAR</text>`;

// Each layer: [stage it's added in, svg drawn normally, label text (shown under the rover when new)]
// "@" in the svg is replaced by " new" when the layer is new, so its shapes pick up the orange style.
const LAYERS = [
  // Stage 6: tires (drawn first, under the frame)
  [6, `<rect class="tire@" x="-58" y="-5" width="50" height="130" rx="6"/><rect class="tire@" x="408" y="-5" width="50" height="130" rx="6"/>
       <rect class="tire@" x="-58" y="375" width="50" height="130" rx="6"/><rect class="tire@" x="408" y="375" width="50" height="130" rx="6"/>`,
   '4 wheels on hex couplers'],
  // Stage 3: lower deck D1
  [3, `<rect class="wood@" x="20" y="0" width="360" height="500"/>`, '', 0, 0],
  // Stage 2: frame
  [2, `<rect class="alu@" x="0" y="0" width="20" height="500"/><rect class="alu@" x="380" y="0" width="20" height="500"/>
       <rect class="alu@" x="20" y="20" width="360" height="20"/><rect class="alu@" x="20" y="160" width="360" height="20"/>
       <rect class="alu@" x="20" y="320" width="360" height="20"/><rect class="alu@" x="20" y="460" width="360" height="20"/>
       <rect class="post@" x="0" y="160" width="20" height="20"/><rect class="post@" x="380" y="160" width="20" height="20"/>
       <rect class="post@" x="0" y="320" width="20" height="20"/><rect class="post@" x="380" y="320" width="20" height="20"/>`,
   'Rails, 4 cross members, 4 posts with upper bars'],
  // Stage 6: motors under the rails
  [6, `<rect class="hidden@" x="-4" y="41" width="96" height="38"/><rect class="hidden@" x="308" y="41" width="96" height="38"/>
       <rect class="hidden@" x="-4" y="421" width="96" height="38"/><rect class="hidden@" x="308" y="421" width="96" height="38"/>`,
   '4 motors under the rails'],
  // Stage 3: cable holes, box, adapter, master switch
  [3, `<circle class="hole@" cx="70" cy="95" r="8"/><circle class="hole@" cx="328" cy="95" r="8"/>
       <circle class="hole@" cx="70" cy="405" r="8"/><circle class="hole@" cx="328" cy="405" r="8"/>
       <rect class="part@" x="75" y="160" width="250" height="180" rx="4"/>
       <rect class="warnp@" x="160" y="375" width="80" height="80" rx="3"/>
       <rect class="box@" x="40" y="390" width="60" height="50" rx="3"/>`,
   'Deck D1, electronics box, adapter, master switch'],
  // Stage 4: power and safety on the tray
  [4, `<rect class="box@" x="90" y="175" width="70" height="48" rx="3"/><rect class="box@" x="240" y="175" width="70" height="48" rx="3"/>
       <rect class="box@" x="90" y="238" width="44" height="30" rx="2"/><rect class="box@" x="140" y="238" width="44" height="30" rx="2"/>
       <rect class="box@" x="196" y="238" width="34" height="30" rx="2"/>
       <rect class="box@" x="244" y="238" width="18" height="30"/><rect class="box@" x="266" y="238" width="18" height="30"/><rect class="box@" x="288" y="238" width="18" height="30"/>
       <path class="pw@" d="M160 410 H100 M70 390 V340"/><rect class="warnp@" x="122" y="403" width="16" height="14"/>
       <path class="lg@" d="M300 340 V352"/><circle class="estop@" cx="300" cy="352" r="14"/>
       <rect class="batt@" x="165" y="458" width="70" height="44" rx="4"/>`,
   'Drivers, bucks, relay, buses, fuse, e-stop, battery'],
  // Stage 7: ESP32, perfboard and the motor and encoder cables
  [7, `<rect class="part@" x="96" y="282" width="84" height="44" rx="3"/><rect class="part@" x="196" y="282" width="110" height="44" rx="3"/>
       <path class="lg@" d="M100 175 L70 103 M300 175 L328 103 M100 326 L70 397 M300 326 L328 397"/>`,
   'ESP32, perfboard, motor and encoder cables'],
  // Stage 8: the phone
  [8, `<rect class="box@" x="476" y="150" width="58" height="104" rx="9"/><circle class="part@" cx="505" cy="202" r="16"/>
       <path class="wifi@" d="M466 186 q-14 16 0 32 M454 176 q-24 26 0 52"/>`,
   'Phone joystick over Wi-Fi'],
  // Stage 9: speed control: matching arrows on every wheel
  [9, `<path class="arrow@" d="M-33 100 V20 M-41 32 L-33 20 L-25 32 M433 100 V20 M425 32 L433 20 L441 32
       M-33 480 V400 M-41 412 L-33 400 L-25 412 M433 480 V400 M425 412 L433 400 L441 412"/>`,
   'All 4 wheels at the same speed'],
  // Stage 10: cargo deck, cargo and grass
  [10, `<rect class="cargo@" x="0" y="130" width="400" height="240"/><rect class="box@" x="130" y="190" width="140" height="96" rx="4"/>
        <circle class="estop@" cx="300" cy="352" r="14"/>
        <path class="grass@" d="M-120 520 l6 -18 l6 18 M-100 520 l6 -14 l6 14 M480 520 l6 -18 l6 18 M500 520 l6 -14 l6 14 M-130 300 l6 -18 l6 18 M510 330 l6 -16 l6 16"/>`,
   'Cargo deck with 3 kg, e-stop on top, outdoors'],
];

function benchMotor(isNew) {
  // Stage 5 only: one motor and the ESP32 on the bench, beside the rover.
  return `<rect class="hidden${isNew ? ' new' : ''}" x="470" y="320" width="96" height="38"/>
    <rect class="part${isNew ? ' new' : ''}" x="478" y="384" width="70" height="34" rx="3"/>
    <path class="lg${isNew ? ' new' : ''}" d="M512 358 V384"/>`;
}

function cutPieces(thumb) {
  // Stage 1: the pieces laid out (bars to scale, plywood not to scale).
  const t = (x, y, s) => (thumb ? '' : `<text x="${x}" y="${y}" class="small">${s}</text>`);
  // Two lines: count, name and mm, then inches.
  const t2 = (x, y, n, mm) => t(x, y, `${n} ${mm} mm`) + t(x, y + 14, `(${inch(mm)})`);
  return `<g class="newgrp">
    <rect class="alu new" x="0" y="0" width="20" height="500"/><rect class="alu new" x="30" y="0" width="20" height="500"/>
    ${t(0, 520, `2 × R 500 mm (${inch(500)})`)}
    <rect class="alu new" x="80" y="0" width="360" height="20"/><rect class="alu new" x="80" y="30" width="360" height="20"/>
    <rect class="alu new" x="80" y="60" width="360" height="20"/><rect class="alu new" x="80" y="90" width="360" height="20"/>
    ${t2(450, 56, '4 × X', 360)}
    <rect class="alu new" x="80" y="130" width="400" height="20"/><rect class="alu new" x="80" y="160" width="400" height="20"/>
    ${t2(490, 150, '2 × U', 400)}
    <rect class="alu new" x="80" y="200" width="140" height="20"/><rect class="alu new" x="240" y="200" width="140" height="20"/>
    <rect class="alu new" x="80" y="230" width="140" height="20"/><rect class="alu new" x="240" y="230" width="140" height="20"/>
    ${t2(390, 226, '4 × P', 140)}
    <rect class="wood new" x="80" y="280" width="180" height="220"/>${t(92, 382, 'D1 lower deck')}${t(92, 396, '500 × 358 mm')}${t(92, 410, `(${inch(500)} × ${inch(358)})`)}
    <rect class="wood new" x="280" y="280" width="170" height="120"/>${t(290, 330, 'D2 cargo deck')}${t(290, 344, '400 × 240 mm')}${t(290, 358, `(${inch(400)} × ${inch(240)})`)}
    ${t(0, 546, 'Bars to scale. Plywood smaller than scale.')}
  </g>`;
}

function computer(thumb) {
  // Stage 0: the computer with the Arduino IDE and the simulator.
  return `<rect class="box new" x="40" y="80" width="320" height="210" rx="10"/>
    <rect class="part" x="60" y="100" width="280" height="170" rx="4"/>
    <rect class="box" x="120" y="150" width="90" height="70" rx="3"/>
    <circle class="estop" cx="250" cy="185" r="12" style="fill:#4cc2cc;stroke:none"/>
    <path class="lg" d="M210 175 H238 M210 195 H238"/>
    <path class="box new" d="M10 300 H390 L370 330 H30 Z"/>
    ${thumb ? '' : `<text x="165" y="190" text-anchor="middle" class="small">ESP32</text>
    <text x="200" y="372" text-anchor="middle" class="lbl">Arduino IDE + simulator, your first blink</text>
    <text x="200" y="398" text-anchor="middle" class="small">No rover parts yet</text>`}`;
}

/** The SVG (string) for one stage. thumb = small version without text. */
export function stageSvg(stage, thumb = false) {
  let body;
  if (stage === 0) body = computer(thumb);
  else if (stage === 1) body = cutPieces(thumb);
  else {
    const parts = [];
    const labels = [];
    for (const [n, svg, label] of LAYERS) {
      if (n > stage) continue;
      parts.push(svg.replace(/@/g, n === stage ? ' new' : ''));
      if (n === stage && label) labels.push(label);
    }
    if (stage === 5) {
      parts.push(benchMotor(true));
      labels.push('one motor + ESP32 on the bench (right)');
    }
    const labelLine = labels.length ? `<text x="215" y="592" text-anchor="middle" class="lbl">New: ${labels.join(' · ')}</text>` : '';
    body = parts.join('\n') + (thumb ? '' : labelLine + FRONT_REAR);
  }
  const vb = stage === 1 ? '-20 -20 620 590' : stage === 0 ? '-20 -20 560 560' : '-150 -70 730 680';
  return `<svg viewBox="${vb}" role="img" aria-label="JellyRover after stage ${stage}">${body}</svg>`;
}

/** One line per stage: what the orange parts are. */
export const stageNews = [
  'The computer: Arduino IDE and the simulator.',
  'Every extrusion piece and both plywood decks, cut and labelled.',
  'The frame: two rails, four cross members, four posts and two upper bars.',
  'Deck D1 with the electronics box, the DeWalt adapter, the master switch and the four cable holes.',
  'Inside the box: both motor drivers, the 12 V and 5 V bucks, the relay and the three buses. Outside: the fuse, the main power wires, the e-stop and the battery.',
  'One motor and the ESP32 on the bench, to check every motor before it goes on.',
  'The four motors under the rails, and the four wheels.',
  'The ESP32 and the perfboard in the box, and the motor and encoder cables to each corner.',
  'The phone, driving it over Wi-Fi.',
  'Speed control: all four wheels turning at the same speed.',
  'The cargo deck with the e-stop on top, 3 kg of cargo, and the outdoors.',
];
