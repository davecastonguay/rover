// How a motor attaches to the frame (stage 6). Classes are styled in src/css/custom.css (.jr-drawing).
// Measurements are in mm with inches in brackets.

/** Front view of the front-left corner: rail end-on, L-bracket under it, motor inward, coupler and wheel outward. 3 px = 1 mm. */
export const motorMountFront = `<svg viewBox="0 0 900 490" role="img" aria-label="Front view of one motor hanging under the side rail">
  <g transform="translate(440,140)">
    <path class="dim" d="M-260 315 H470"/>
    <rect class="wood" x="60" y="-78" width="360" height="18"/>
    <rect x="205" y="-80" width="16" height="22" fill="var(--jr-paper)"/>
    <rect class="alu" x="0" y="-60" width="60" height="60"/>
    <circle class="hole" cx="30" cy="-30" r="6"/>
    <rect x="21" y="-6" width="18" height="6" fill="var(--jr-paper)"/><rect x="21" y="-60" width="18" height="6" fill="var(--jr-paper)"/>
    <rect x="0" y="-39" width="6" height="18" fill="var(--jr-paper)"/><rect x="54" y="-39" width="6" height="18" fill="var(--jr-paper)"/>
    <rect x="18" y="-15" width="24" height="9" fill="var(--jr-dark)"/>
    <rect class="box" x="0" y="0" width="114" height="9"/>
    <rect class="box" x="0" y="9" width="9" height="171"/>
    <rect x="27" y="-12" width="6" height="21" fill="var(--jr-ink)"/><rect x="18" y="9" width="24" height="8" fill="var(--jr-ink)"/>
    <rect class="alu" x="9" y="43" width="84" height="111"/>
    <rect x="93" y="47" width="105" height="104" fill="var(--jr-dark)" fill-opacity=".55" stroke="var(--jr-dark)"/>
    <rect class="part" x="198" y="54" width="36" height="90"/>
    <text x="51" y="104" text-anchor="middle" class="small">gearbox</text>
    <text x="145" y="104" text-anchor="middle" style="fill:var(--jr-paper)" font-size="11">motor</text>
    <text x="216" y="104" text-anchor="middle" class="small">enc.</text>
    <rect x="-6" y="60" width="6" height="7" fill="var(--jr-ink)"/><rect x="-6" y="132" width="6" height="7" fill="var(--jr-ink)"/>
    <rect class="tire" x="-174" y="-75" width="150" height="390" rx="16"/>
    <rect x="-150" y="80" width="102" height="80" rx="6" fill="var(--jr-paper)" fill-opacity=".9" stroke="var(--jr-dark)"/>
    <rect x="-42" y="111" width="51" height="18" fill="var(--jr-ink)"/>
    <rect class="warnp" x="-42" y="102" width="36" height="36"/>
    <rect x="-186" y="114" width="12" height="12" fill="var(--jr-ink)"/>
    <path class="lg" d="M234 99 C 290 99, 213 40, 213 -100"/>

    <text x="-30" y="-96" text-anchor="end">side rail R (seen end-on)</text>
    <path class="dim" d="M-28 -100 L20 -62"/>
    <text x="234" y="-122">motor cable up through</text><text x="234" y="-107">the 16 mm (5/8") hole in D1</text>
    <text x="300" y="-44">D1 lower deck</text>
    <text x="124" y="26">2 × M5 × 10 up into T-nuts</text><text x="124" y="40" class="small">in the rail's bottom slot</text>
    <path class="dim" d="M120 22 L44 4"/>
    <text x="20" y="206">L-bracket: base under the rail,</text><text x="20" y="221">face flush with the rail's outer face</text>
    <path class="dim" d="M18 202 L6 176"/>
    <text x="256" y="128">motor body points inward,</text><text x="256" y="143">under the deck</text>
    <text x="-196" y="40" text-anchor="end">6 × M3 screws hold</text><text x="-196" y="55" text-anchor="end">the gearbox to the face</text>
    <path class="dim" d="M-194 50 L-8 64"/>
    <text x="-196" y="108" text-anchor="end">brass hex coupler,</text><text x="-196" y="123" text-anchor="end">grub screws on the</text><text x="-196" y="138" text-anchor="end">6 mm D shaft</text>
    <path class="dim" d="M-194 118 L-42 120"/>
    <text x="-196" y="196" text-anchor="end">wheel on the hex,</text><text x="-196" y="211" text-anchor="end">retaining screw outside</text>
    <path class="dim" d="M-194 200 L-174 200"/>
    <text x="-255" y="300" class="small">← OUTSIDE</text><text x="460" y="300" text-anchor="end" class="small">INSIDE →</text>
    <path class="dim" d="M150 154 V315 M144 154 H156 M144 315 H156"/><text x="160" y="240" class="small">about 50 mm (2") clearance</text>
    <path class="dim" d="M-235 120 V315 M-241 120 H-229 M-241 315 H-229"/><text x="-243" y="255" text-anchor="end" class="small">axle 65 mm</text><text x="-243" y="269" text-anchor="end" class="small">(2 9/16")</text>
    <text x="-24" y="345" class="small">2–3 mm (about 1/8") gap between the coupler and the bracket face</text>
  </g>
</svg>`;

/** Left rail from outside: where the brackets go along the rail. 1.4 px = 1 mm. */
export const motorMountSide = `<svg viewBox="0 0 820 250" role="img" aria-label="Left rail seen from outside, with the two motor brackets">
  <g transform="translate(60,60)">
    <text x="0" y="-44" font-weight="600">FRONT</text><text x="700" y="-44" text-anchor="end" font-weight="600">REAR</text>
    <circle cx="84" cy="98" r="91" fill="none" stroke="var(--jr-muted)" stroke-dasharray="6 4"/>
    <circle cx="616" cy="98" r="91" fill="none" stroke="var(--jr-muted)" stroke-dasharray="6 4"/>
    <rect class="alu" x="0" y="0" width="700" height="28"/>
    <rect class="hidden" x="28" y="0" width="28" height="28"/><rect class="hidden" x="644" y="0" width="28" height="28"/>
    <rect class="box" x="56" y="28" width="56" height="84"/><circle class="hole" cx="84" cy="98" r="9"/>
    <rect class="box" x="588" y="28" width="56" height="84"/><circle class="hole" cx="616" cy="98" r="9"/>
    <circle cx="70" cy="28" r="3.5" fill="var(--jr-ink)"/><circle cx="98" cy="28" r="3.5" fill="var(--jr-ink)"/>
    <circle cx="602" cy="28" r="3.5" fill="var(--jr-ink)"/><circle cx="630" cy="28" r="3.5" fill="var(--jr-ink)"/>
    <path class="dim" d="M0 -12 H84 M0 -18 V-6 M84 -18 V-6"/><text x="0" y="-24" class="small">60 mm (2 3/8")</text>
    <path class="dim" d="M0 -12 H616 M616 -18 V-6"/><text x="350" y="-16" text-anchor="middle" class="small">440 mm (17 5/16") to the rear motor's centre</text>
    <text x="120" y="60">bracket face, seen from outside</text><text x="120" y="75" class="small">shaft hole in the middle; the motor is behind it</text>
    <text x="120" y="100" class="small">● 2 screws in the bottom slot, 20 mm (13/16") apart,</text><text x="120" y="114" class="small">at 50 and 70 mm (1 15/16" and 2 3/4") from the front</text>
    <text x="120" y="136" class="small">dashed: the front and rear cross members, behind the rail</text>
    <text x="120" y="152" class="small">dashed circles: the wheels, which go on last</text>
  </g>
</svg>`;
