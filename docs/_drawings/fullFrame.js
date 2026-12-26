// SVG drawings for the optional full frame upgrade (docs/full-frame.mdx).
// The base frame is drawn in normal colours and the new parts in orange (.new), as in the stage drawings.

export const fullFrameSide = `<svg viewBox="0 0 800 500" role="img" aria-label="Side view of the full frame, front on the left">
  <g transform="translate(120,50)">
    <path class="dim" d="M-90 400 H580"/>
    <text x="0" y="-22" font-weight="600">FRONT</text><text x="500" y="-22" text-anchor="end" font-weight="600">REAR</text>
    <rect class="hidden" x="160" y="189" width="180" height="100"/><text x="250" y="244" text-anchor="middle" class="small">electronics box</text>
    <rect class="hidden" x="378" y="199" width="96" height="90"/><text x="408" y="270" text-anchor="middle" class="small">battery</text>
    <rect class="wood" x="0" y="289" width="500" height="6"/>
    <rect class="alu" x="0" y="295" width="500" height="20"/>
    <rect class="alu" x="160" y="155" width="20" height="140"/><rect class="alu" x="320" y="155" width="20" height="140"/>
    <rect class="alu" x="160" y="135" width="20" height="20"/><rect class="alu" x="320" y="135" width="20" height="20"/>
    <rect class="alu new" x="40" y="135" width="20" height="160"/><rect class="alu new" x="440" y="135" width="20" height="160"/>
    <rect class="alu new" x="0" y="115" width="500" height="20"/>
    <rect class="new" x="0" y="109" width="500" height="6"/>
    <polygon class="new" points="24,295 40,295 40,279"/><polygon class="new" points="60,295 76,295 60,279"/>
    <polygon class="new" points="424,295 440,295 440,279"/><polygon class="new" points="460,295 476,295 460,279"/>
    <polygon class="new" points="24,135 40,135 40,151"/><polygon class="new" points="60,135 76,135 60,151"/>
    <polygon class="new" points="424,135 440,135 440,151"/><polygon class="new" points="460,135 476,135 460,151"/>
    <polygon class="new" points="144,135 160,135 160,151"/><polygon class="new" points="180,135 196,135 180,151"/>
    <polygon class="new" points="304,135 320,135 320,151"/><polygon class="new" points="340,135 356,135 340,151"/>
    <rect class="box" x="322" y="81" width="36" height="28" rx="3"/><ellipse class="estop" cx="340" cy="76" rx="20" ry="7"/>
    <circle class="tire" cx="60" cy="335" r="65"/><circle cx="60" cy="335" r="11" fill="var(--jr-paper)"/>
    <circle class="tire" cx="440" cy="335" r="65"/><circle cx="440" cy="335" r="11" fill="var(--jr-paper)"/>
    <text x="250" y="102" text-anchor="middle" class="lbl">D3 top deck</text>
    <text x="250" y="130" text-anchor="middle" class="small">T rail (left side)</text>
    <text x="66" y="220" class="lbl">F</text><text x="466" y="220" class="lbl">F</text>
    <text x="186" y="230" class="small">P</text><text x="346" y="230" class="small">P</text>
    <text x="186" y="150" class="small">U</text><text x="250" y="310" text-anchor="middle" class="small">R rail</text>
    <path class="dim" d="M-40 135 V295 M-46 135 H-34 M-46 295 H-34"/><text x="-48" y="219" text-anchor="end" class="small">F 160</text>
    <path class="dim" d="M530 155 V295 M524 155 H536 M524 295 H536"/><text x="538" y="229" class="small">P 140</text>
    <path class="dim" d="M590 109 V295 M584 109 H596 M584 295 H596"/><text x="598" y="200" class="small">186 to</text><text x="598" y="214" class="small">deck top</text><text x="598" y="228" class="small">(D2 was 166)</text>
    <path class="dim" d="M0 92 H40 M0 86 V98 M40 86 V98"/><text x="20" y="84" text-anchor="middle" class="small">40</text>
    <path class="dim" d="M460 92 H500 M460 86 V98 M500 86 V98"/><text x="480" y="84" text-anchor="middle" class="small">40</text>
    <path class="dim" d="M0 428 H500 M0 422 V434 M500 422 V434"/><text x="250" y="446" text-anchor="middle" class="small">500</text>
  </g>
</svg>`;

export const topDeckD3 = `<svg viewBox="0 0 660 640" role="img" aria-label="Top deck D3 cutting and drilling, seen from above, front at the top">
  <g transform="translate(120,60)">
    <text x="200" y="-34" text-anchor="middle" font-weight="600">FRONT</text>
    <polygon class="wood" points="0,0 400,0 400,500 120,500 120,370 0,370"/>
    <rect class="hidden" x="0" y="0" width="20" height="500"/><rect class="hidden" x="380" y="0" width="20" height="500"/>
    <rect class="hidden" x="40" y="390" width="60" height="50"/><text x="70" y="419" text-anchor="middle" class="small">master</text>
    <circle class="hidden" cx="200" cy="340" r="22"/><text x="200" y="378" text-anchor="middle" class="small">e-stop box: same spot as on D2</text>
    <circle class="hole" cx="10" cy="40" r="5"/><circle class="hole" cx="10" cy="190" r="5"/><circle class="hole" cx="10" cy="340" r="5"/>
    <circle class="hole" cx="390" cy="40" r="5"/><circle class="hole" cx="390" cy="250" r="5"/><circle class="hole" cx="390" cy="460" r="5"/>
    <text x="22" y="44" class="small">40</text><text x="22" y="194" class="small">190</text><text x="22" y="344" class="small">340</text>
    <text x="378" y="44" text-anchor="end" class="small">40</text><text x="378" y="254" text-anchor="end" class="small">250</text><text x="378" y="464" text-anchor="end" class="small">460</text>
    <text x="200" y="200" text-anchor="middle">D3 · 6 mm plywood</text>
    <text x="200" y="218" text-anchor="middle" class="small">6 holes 5.5 mm, 10 mm in from the side edges</text>
    <text x="200" y="234" text-anchor="middle" class="small">dashed: T rails, master switch and e-stop underneath</text>
    <path class="dim" d="M0 -14 H400 M0 -20 V-8 M400 -20 V-8"/><text x="200" y="-18" text-anchor="middle" class="small">400</text>
    <path class="dim" d="M430 0 V500 M424 0 H436 M424 500 H436"/><text x="440" y="254" class="small">500</text>
    <path class="dim" d="M0 528 H120 M0 522 V534 M120 522 V534"/><text x="60" y="546" text-anchor="middle" class="small">notch 120</text>
    <path class="dim" d="M-24 370 V500 M-30 370 H-18 M-30 500 H-18"/><text x="-30" y="440" text-anchor="end" class="small">130</text>
    <text x="260" y="530" text-anchor="middle" font-weight="600">REAR · battery slides in here</text>
  </g>
</svg>`;

export const fullFrameCuts = `<svg viewBox="0 0 760 120" role="img" aria-label="How to cut the two spare bars for the full frame">
  <g font-size="11">
    <text x="0" y="22">Bar 5</text>
    <rect class="alu" x="60" y="8" width="250" height="22"/><text x="185" y="23" text-anchor="middle">T 500</text>
    <rect class="alu" x="312" y="8" width="250" height="22"/><text x="437" y="23" text-anchor="middle">T 500</text>
    <rect class="alu" x="564" y="8" width="80" height="22"/><text x="604" y="23" text-anchor="middle">F 160</text>
    <rect class="waste" x="646" y="8" width="24" height="22"/>
    <text x="0" y="72">Bar 6</text>
    <rect class="alu" x="60" y="58" width="80" height="22"/><text x="100" y="73" text-anchor="middle">F 160</text>
    <rect class="alu" x="142" y="58" width="80" height="22"/><text x="182" y="73" text-anchor="middle">F 160</text>
    <rect class="alu" x="224" y="58" width="80" height="22"/><text x="264" y="73" text-anchor="middle">F 160</text>
    <rect class="waste" x="306" y="58" width="364" height="22"/><text x="488" y="73" text-anchor="middle" class="small">~730 mm left: keep for later</text>
    <text x="680" y="23" class="small">~50 left</text>
    <text x="60" y="110" class="small">Drawn to scale, 1 px = 2 mm. Bar 4's ~790 mm offcut stays untouched for V2.</text>
  </g>
</svg>`;
