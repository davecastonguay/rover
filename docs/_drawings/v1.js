// SVG drawings for the V1 build book. Classes are styled in src/css/custom.css (.jr-drawing).

export const topView = `<svg viewBox="0 0 720 660" role="img" aria-label="Top view of the frame with dimensions">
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
    <path class="dim" d="M0 -18 H400 M0 -24 V-12 M400 -24 V-12"/><text x="200" y="-22" text-anchor="middle" class="small">400</text>
    <path class="dim" d="M-80 0 V500 M-86 0 H-74 M-86 500 H-74"/><text x="-90" y="254" text-anchor="end" class="small">500</text>
    <path class="dim" d="M470 0 V30 M470 170 V330 M464 30 H476 M464 170 H476 M464 330 H476 M464 470 H476 M470 330 V470"/>
    <text x="480" y="34" class="small">30</text><text x="480" y="174" class="small">170</text><text x="480" y="334" class="small">330</text><text x="480" y="474" class="small">470</text>
    <text x="480" y="500" class="small">cross-member centres from front</text>
    <path class="dim" d="M-62 60 H-100"/><text x="-104" y="64" text-anchor="end" class="small">axle 60</text>
    <path class="dim" d="M-62 440 H-100"/><text x="-104" y="444" text-anchor="end" class="small">axle 440</text>
  </g>
</svg>`;

export const barCuts = `<svg viewBox="0 0 760 210" role="img" aria-label="How to cut the four bars">
  <g font-size="11">
    <text x="0" y="22">Bar 1</text>
    <rect class="alu" x="60" y="8" width="250" height="22"/><text x="185" y="23" text-anchor="middle">R 500</text>
    <rect class="alu" x="312" y="8" width="250" height="22"/><text x="437" y="23" text-anchor="middle">R 500</text>
    <rect class="alu" x="564" y="8" width="70" height="22"/><text x="599" y="23" text-anchor="middle">P 140</text>
    <rect class="waste" x="636" y="8" width="34" height="22"/>
    <text x="0" y="72">Bar 2</text>
    <rect class="alu" x="60" y="58" width="180" height="22"/><text x="150" y="73" text-anchor="middle">X 360</text>
    <rect class="alu" x="242" y="58" width="180" height="22"/><text x="332" y="73" text-anchor="middle">X 360</text>
    <rect class="alu" x="424" y="58" width="180" height="22"/><text x="514" y="73" text-anchor="middle">X 360</text>
    <rect class="waste" x="606" y="58" width="64" height="22"/>
    <text x="0" y="122">Bar 3</text>
    <rect class="alu" x="60" y="108" width="180" height="22"/><text x="150" y="123" text-anchor="middle">X 360</text>
    <rect class="alu" x="242" y="108" width="200" height="22"/><text x="342" y="123" text-anchor="middle">U 400</text>
    <rect class="alu" x="444" y="108" width="200" height="22"/><text x="544" y="123" text-anchor="middle">U 400</text>
    <rect class="waste" x="646" y="108" width="24" height="22"/>
    <text x="0" y="172">Bar 4</text>
    <rect class="alu" x="60" y="158" width="70" height="22"/><text x="95" y="173" text-anchor="middle">P 140</text>
    <rect class="alu" x="132" y="158" width="70" height="22"/><text x="167" y="173" text-anchor="middle">P 140</text>
    <rect class="alu" x="204" y="158" width="70" height="22"/><text x="239" y="173" text-anchor="middle">P 140</text>
    <rect class="waste" x="276" y="158" width="394" height="22"/><text x="473" y="173" text-anchor="middle" class="small">~790 mm left: keep for V2</text>
    <text x="680" y="23" class="small">74 left</text><text x="680" y="73" class="small">134 left</text><text x="680" y="123" class="small">54 left</text>
    <text x="60" y="204" class="small">Drawn to scale, 1 px = 2 mm. Allow about 3 mm per cut for the blade and filing.</text>
  </g>
</svg>`;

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
