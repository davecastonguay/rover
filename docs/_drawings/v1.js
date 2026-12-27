// SVG drawings for the V1 build book. Classes are styled in src/css/custom.css (.jr-drawing).

export const topView = `<svg viewBox="-40 0 800 660" role="img" aria-label="Top view of the frame with dimensions">
  <g transform="translate(150,70)">
    <rect class="tire" x="-58" y="-5" width="50" height="130" rx="6"/>
    <rect class="tire" x="408" y="-5" width="50" height="130" rx="6"/>
    <rect class="tire" x="-58" y="375" width="50" height="130" rx="6"/>
    <rect class="tire" x="408" y="375" width="50" height="130" rx="6"/>
    <rect class="wood" x="20" y="0" width="360" height="500"/>
    <rect class="alu" x="0" y="0" width="20" height="500"/>
    <rect class="alu" x="380" y="0" width="20" height="500"/>
    <rect class="alu" x="20" y="20" width="360" height="20"/>
    <rect class="alu" x="20" y="160" width="360" height="20"/>
    <rect class="alu" x="20" y="320" width="360" height="20"/>
    <rect class="alu" x="20" y="460" width="360" height="20"/>
    <rect x="0" y="160" width="20" height="20" fill="var(--jr-dark)"/><rect x="380" y="160" width="20" height="20" fill="var(--jr-dark)"/>
    <rect x="0" y="320" width="20" height="20" fill="var(--jr-dark)"/><rect x="380" y="320" width="20" height="20" fill="var(--jr-dark)"/>
    <rect class="hidden" x="-4" y="41" width="96" height="38"/><rect class="hidden" x="308" y="41" width="96" height="38"/>
    <rect class="hidden" x="-4" y="421" width="96" height="38"/><rect class="hidden" x="308" y="421" width="96" height="38"/>
    <rect x="0" y="130" width="400" height="240" fill="none" stroke="var(--jr-ink)" stroke-width="1.4" stroke-dasharray="10 4"/>
    <rect class="part" x="75" y="160" width="250" height="180" rx="4"/>
    <text x="200" y="245" text-anchor="middle">Electronics box</text><text x="200" y="262" text-anchor="middle" class="small">250 × 180 × 100</text>
    <rect class="warnp" x="160" y="375" width="80" height="80" rx="3"/><text x="200" y="412" text-anchor="middle">DeWalt</text><text x="200" y="428" text-anchor="middle" class="small">adapter</text>
    <rect class="box" x="40" y="390" width="60" height="50" rx="3"/><text x="70" y="418" text-anchor="middle" class="small">master</text>
    <circle cx="300" cy="352" r="14" fill="var(--jr-warn)"/><text x="322" y="356" class="small">e-stop (on cargo deck)</text>
    <circle class="hole" cx="70" cy="95" r="8"/><circle class="hole" cx="328" cy="95" r="8"/>
    <circle class="hole" cx="70" cy="405" r="8"/><circle class="hole" cx="328" cy="405" r="8"/>
    <text x="200" y="-38" text-anchor="middle" font-weight="600">FRONT</text>
    <text x="200" y="545" text-anchor="middle" font-weight="600">REAR · battery slides in here</text>
    <text x="-33" y="64" text-anchor="middle" style="fill:var(--jr-paper)" font-size="11">FL</text><text x="433" y="64" text-anchor="middle" style="fill:var(--jr-paper)" font-size="11">FR</text>
    <text x="-33" y="444" text-anchor="middle" style="fill:var(--jr-paper)" font-size="11">RL</text><text x="433" y="444" text-anchor="middle" style="fill:var(--jr-paper)" font-size="11">RR</text>
    <path class="dim" d="M0 -18 H400 M0 -24 V-12 M400 -24 V-12"/><text x="200" y="-22" text-anchor="middle" class="small">400 mm (${inch(400)})</text>
    <path class="dim" d="M-80 0 V500 M-86 0 H-74 M-86 500 H-74"/><text x="-90" y="247" text-anchor="end" class="small">500 mm</text><text x="-90" y="261" text-anchor="end" class="small">(${inch(500)})</text>
    <path class="dim" d="M470 0 V30 M470 170 V330 M464 30 H476 M464 170 H476 M464 330 H476 M464 470 H476 M470 330 V470"/>
    <text x="480" y="34" class="small">30 (${inch(30)})</text><text x="480" y="174" class="small">170 (${inch(170)})</text><text x="480" y="334" class="small">330 (${inch(330)})</text><text x="480" y="474" class="small">470 (${inch(470)})</text>
    <text x="480" y="496" class="small">cross-member</text><text x="480" y="510" class="small">centres from</text><text x="480" y="524" class="small">front, mm</text>
    <path class="dim" d="M-62 60 H-100"/><text x="-104" y="57" text-anchor="end" class="small">axle 60 mm</text><text x="-104" y="71" text-anchor="end" class="small">(${inch(60)})</text>
    <path class="dim" d="M-62 440 H-100"/><text x="-104" y="437" text-anchor="end" class="small">axle 440 mm</text><text x="-104" y="451" text-anchor="end" class="small">(${inch(440)})</text>
  </g>
</svg>`;

// Millimetres to inches, rounded to the nearest 1/16", written as a fraction: 500 -> 19 11/16".
export function inch(mm) {
  const v = Math.round(mm / 25.4 * 16), w = Math.floor(v / 16);
  let n = v % 16, d = 16;
  while (n && n % 2 === 0) { n /= 2; d /= 2; }
  return (w ? String(w) : '') + (n ? (w ? ' ' : '') + n + '/' + d : '') + '"';
}

// One bar per row, drawn to scale (1 px = 2 mm), with each piece's length in mm inside and in inches underneath.
export function barRows(rows, foot) {
  let s = '';
  rows.forEach(([name, cuts, left, note], i) => {
    const y = 8 + i * 62;
    s += `<text x="0" y="${y + 15}">${name}</text>`;
    let x = 60;
    for (const [mm, t] of cuts) {
      const w = mm / 2;
      s += `<rect class="alu" x="${x}" y="${y}" width="${w}" height="22"/><text x="${x + w / 2}" y="${y + 15}" text-anchor="middle">${t} ${mm}</text>`;
      s += `<text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" class="small">${inch(mm)}</text>`;
      x += w + 2;
    }
    s += `<rect class="waste" x="${x}" y="${y}" width="${670 - x}" height="22"/>`;
    const lt = `~${left} mm left (${inch(left)})${note ? ': ' + note : ''}`;
    s += 670 - x > 200 ? `<text x="${(x + 670) / 2}" y="${y + 15}" text-anchor="middle" class="small">${lt}</text>`
      : `<text x="678" y="${y + 11}" class="small">~${left} mm</text><text x="678" y="${y + 25}" class="small">(${inch(left)}) left</text>`;
  });
  const lines = [].concat(foot), h = rows.length * 62 + 8 + lines.length * 15;
  lines.forEach((t, i) => { s += `<text x="60" y="${rows.length * 62 + 14 + i * 15}" class="small">${t}</text>`; });
  return `<svg viewBox="0 0 780 ${h}" role="img" aria-label="How to cut the bars"><g font-size="11">${s}</g></svg>`;
}

export const barCuts = barRows([
  ['Bar 1', [[500, 'R'], [500, 'R'], [140, 'P']], 74],
  ['Bar 2', [[360, 'X'], [360, 'X'], [360, 'X']], 134],
  ['Bar 3', [[360, 'X'], [400, 'U'], [400, 'U']], 54],
  ['Bar 4', [[140, 'P'], [140, 'P'], [140, 'P']], 790, 'keep for V2'],
], 'Drawn to scale, 1 px = 2 mm. Each bar is 1220 mm (48"). Allow about 3 mm (1/8") per cut for the blade and filing.');

export const powerWiring = `<svg viewBox="0 0 900 380" role="img" aria-label="Power wiring diagram">
  <rect class="box" x="10" y="40" width="120" height="56" rx="4"/><text x="70" y="64" text-anchor="middle">DeWalt 20V</text><text x="70" y="82" text-anchor="middle" class="small">2 Ah or 5 Ah</text>
  <rect class="warnp" x="170" y="40" width="100" height="56" rx="4"/><text x="220" y="64" text-anchor="middle">Main fuse</text><text x="220" y="82" text-anchor="middle" class="small">10 A blade</text>
  <rect class="warnp" x="310" y="40" width="110" height="56" rx="4"/><text x="365" y="64" text-anchor="middle">Master switch</text><text x="365" y="82" text-anchor="middle" class="small">→ SW+ bus</text>
  <rect class="warnp" x="460" y="40" width="120" height="56" rx="4"/><text x="520" y="64" text-anchor="middle">Relay 30 → 87</text><text x="520" y="82" text-anchor="middle" class="small">→ MOT+ bus</text>
  <rect class="box" x="640" y="10" width="120" height="50" rx="4"/><text x="700" y="32" text-anchor="middle">MDD10A #1</text><text x="700" y="49" text-anchor="middle" class="small">left motors</text>
  <rect class="box" x="640" y="80" width="120" height="50" rx="4"/><text x="700" y="102" text-anchor="middle">MDD10A #2</text><text x="700" y="119" text-anchor="middle" class="small">right motors</text>
  <rect class="box" x="800" y="10" width="90" height="50" rx="4"/><text x="845" y="40" text-anchor="middle">FL · RL</text>
  <rect class="box" x="800" y="80" width="90" height="50" rx="4"/><text x="845" y="110" text-anchor="middle">FR · RR</text>
  <path class="pw" d="M130 68 H170 M270 68 H310 M420 68 H460 M580 68 H610 V35 H640 M610 68 V105 H640 M760 35 H800 M760 105 H800"/>
  <rect class="box" x="310" y="170" width="120" height="50" rx="4"/><text x="370" y="192" text-anchor="middle">Buck 12 V</text><text x="370" y="209" text-anchor="middle" class="small">relay coil only</text>
  <rect class="box" x="310" y="260" width="120" height="50" rx="4"/><text x="370" y="282" text-anchor="middle">Buck 5 V 3 A</text><text x="370" y="299" text-anchor="middle" class="small">ESP32</text>
  <path class="pw" d="M440 68 V140 H290 V195 H310 M290 195 V285 H310" style="stroke-width:1.6"/>
  <text x="446" y="132" class="small">SW+ via 2 A fuse</text>
  <rect class="warnp" x="480" y="170" width="120" height="50" rx="4"/><text x="540" y="192" text-anchor="middle">E-stop (NC)</text><text x="540" y="209" text-anchor="middle" class="small">mushroom button</text>
  <path class="lg" d="M430 195 H480 M600 195 H630 V150 H520 V96"/>
  <text x="636" y="170" class="small">coil 86 / 85 + diode</text>
  <rect class="part" x="480" y="260" width="140" height="70" rx="4"/><text x="550" y="284" text-anchor="middle">ESP32</text><text x="550" y="302" text-anchor="middle" class="small">PWM + DIR × 4</text><text x="550" y="318" text-anchor="middle" class="small">encoders × 4</text>
  <path class="lg" d="M430 285 H480"/>
  <path class="lg" d="M620 280 H700 V130"/>
  <text x="706" y="220" class="small">PWM/DIR signals</text>
  <rect class="part" x="680" y="290" width="200" height="60" rx="4"/><text x="780" y="314" text-anchor="middle">Battery sense</text><text x="780" y="332" text-anchor="middle" class="small">SW+ → 100k / 15k → GPIO32</text>
  <path class="lg" d="M620 320 H680"/>
  <text x="10" y="372" class="small">All negatives meet at one GND bus (a WAGO lever connector). That's the only place motor ground and logic ground join.</text>
</svg>`;
