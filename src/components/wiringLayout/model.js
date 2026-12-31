// Wiring layout drawings for JellyRover V1: whole rover, inside the box (first build and final), side view.
// Shared by src/components/WiringLayout.js and the standalone artifact. Wire IDs match docs/_data/wiring.js.

// ---------- wire kinds ----------
export const K = {
  bat: 'Battery + (SW+)', mot: 'Motor power', gnd: 'Ground', ctl: '12 V e-stop loop',
  v5: '5 V logic', v33: '3.3 V', sig: 'Driver signals and battery sense', enc: 'Encoder signals', cab: 'Motor cable (6 wires)'
};

// ---------- components ----------
export const C = {
  adapter: {n:'DeWalt battery adapter', at:'Outside: rear of the lower deck', g:'out', part:'dwa', d:'The 20 V DeWalt pack clicks into it from the back. Its two thick leads are the rover’s only power source.'},
  xt:      {n:'XT60 plug', at:'Outside: on the adapter leads', g:'out', part:'xt', d:'Lets you unplug the adapter. The female (shrouded) side goes on the adapter, because that side is live.'},
  fuse10:  {n:'10 A main fuse', at:'Outside: within 10 cm of the adapter', g:'out', part:'fuse', d:'Blows before a short can melt the wires. A DeWalt pack can push over 50 A into a short.'},
  msw:     {n:'Master switch', at:'Outside: rear left of the lower deck', g:'out', part:'msw', d:'Cuts everything. The wire that leaves it is called SW+ (switched battery plus).'},
  estop:   {n:'E-stop button', at:'Outside: back of the cargo deck', g:'deck', part:'es', d:'Normally-closed mushroom button. Slapping it breaks the 12 V coil loop, so the relay drops and the motors lose power, even if the code has crashed.'},
  mFL:     {n:'FL motor and encoder', at:'Under the frame: front left', g:'under', part:'mot', d:'JGB37-3530, 24 V, with a Hall encoder on its back. 6-wire cable: red/white motor, blue/black encoder power, yellow/green encoder A/B.'},
  mRL:     {n:'RL motor and encoder', at:'Under the frame: rear left', g:'under', part:'mot', d:'Same motor as FL. Its cable comes up through the rear-left deck hole.'},
  mFR:     {n:'FR motor and encoder', at:'Under the frame: front right', g:'under', part:'mot', d:'Same motor, facing the other way, which is why the right-side wheels start inverted in the firmware.'},
  mRR:     {n:'RR motor and encoder', at:'Under the frame: rear right', g:'under', part:'mot', d:'Same motor, facing the other way.'},
  box:     {n:'Electronics box', at:'On the lower deck, middle', g:'wall', part:'enc', d:'IP65 plastic box, about 250 × 180 × 100 mm. Plastic so Wi-Fi gets out. Everything inside sits on a removable plywood tray.'},
  gBat:    {n:'PG9 gland: battery', at:'Box wall: rear', g:'wall', part:'gl', d:'P3 and P4 come in here, under one adhesive heat-shrink sleeve so the gland seals around them. 15.5 mm hole, 30 mm above the box floor.'},
  gEs:     {n:'PG7 gland: e-stop', at:'Box wall: rear', g:'wall', part:'gl', d:'The 2-core e-stop cable (C1, C2) leaves here and goes up to the cargo deck.'},
  gFL:     {n:'PG7 gland: FL motor', at:'Box wall: left, front', g:'wall', part:'gl', d:'One 6-wire motor cable, its wires wrapped in an adhesive heat-shrink sleeve where the gland grips them. 12.5 mm hole, 30 mm above the floor. Leave a drip loop under it.'},
  gRL:     {n:'PG7 gland: RL motor', at:'Box wall: left, rear', g:'wall', part:'gl', d:'One 6-wire motor cable, with a drip loop.'},
  gFR:     {n:'PG7 gland: FR motor', at:'Box wall: right, front', g:'wall', part:'gl', d:'One 6-wire motor cable, with a drip loop.'},
  gRR:     {n:'PG7 gland: RR motor', at:'Box wall: right, rear', g:'wall', part:'gl', d:'One 6-wire motor cable, with a drip loop.'},
  swb:     {n:'SW+ bus', at:'In the box: tray, rear', g:'in', part:'wago', d:'A 5-way WAGO lever connector. Switched battery plus: everything that needs battery voltage starts here.'},
  motb:    {n:'MOT+ bus', at:'In the box: tray, rear', g:'in', part:'wago', d:'A 5-way WAGO. Motor power after the relay: dead whenever the e-stop is pressed.'},
  gndb:    {n:'GND bus', at:'In the box: tray, rear', g:'in', part:'wago', d:'A 5-way WAGO. All the negatives meet here.'},
  rly:     {n:'40 A relay', at:'In the box: tray, rear', g:'in', part:'rly', d:'A switch worked by a 12 V coil (pins 86 and 85). Coil powered, e-stop up: pin 30 connects to 87 and MOT+ goes live.'},
  diode:   {n:'1N4007 diode', at:'In the box: across relay pins 86 and 85', g:'in', part:'diode', d:'Stripe (cathode) to 86, the + side. It soaks up the voltage spike when the coil turns off (wire C4).'},
  fuse2:   {n:'2 A buck fuse', at:'In the box: tray, on the buck feed', g:'in', part:'fuse', d:'Inline fuse that protects the thin wires to the two bucks.'},
  buck12:  {n:'12 V buck', at:'In the box: tray, right', g:'in', part:'bk', d:'LM2596. Turns 18–20 V into 12.0 V for the relay coil, through the e-stop.'},
  buck5:   {n:'5 V buck', at:'In the box: tray, right', g:'in', part:'bk', d:'LM2596. Turns battery voltage into 5.1 V for the ESP32. Set it before connecting anything.'},
  mdd1:    {n:'Motor driver #1 (left wheels)', at:'In the box: tray, left half, front', g:'in', part:'drv', d:'Cytron MDD10A on nylon standoffs. Channel 1 drives FL, channel 2 drives RL. PWM sets speed, DIR sets direction.'},
  mdd2:    {n:'Motor driver #2 (right wheels)', at:'In the box: tray, left half, rear', g:'in', part:'drv', d:'Cytron MDD10A. Channel 1 drives FR, channel 2 drives RR.'},
  esp:     {n:'ESP32 on its breakout', at:'In the box: tray, right half', g:'in', part:'esp', d:'The brain, plugged into a screw-terminal breakout board. Keep its USB port toward the lid so you can flash it. Pin 2 is the blue LED.'},
  bb:      {n:'Breadboard (first build)', at:'In the box: tray, beside the ESP32', g:'in', part:'bb', only:'first', d:'Half-size breadboard in place of the perfboard, for the first build without encoders. It holds the 4 × 10 kΩ pull-downs on the PWM lines and the 100k/15k battery divider with its 0.1 µF capacitor. Stick it down with its adhesive back and tape over the jumpers so bumps can’t pull them out. Keep the SW+ rows (battery voltage) away from the ESP32 wires.'},
  perf:    {only:'final', n:'Perfboard', at:'In the box: tray, beside the ESP32', g:'in', part:'perf', d:'3V3 and GND rails, 8 × 10 kΩ pull-ups (encoder signals to 3V3), 4 × 10 kΩ pull-downs (PWM lines to GND), the 100k/15k battery divider with a 0.1 µF capacitor, and screw terminals for the encoder wires.'},
};
export const GROUPS = [['out','Outside the box'],['deck','On the cargo deck'],['under','Under the frame'],['wall','The box and its glands'],['in','Inside the box, on the tray']];

// ---------- box view geometry (front at top) ----------
export const B = {
  mdd1:  {x:110,y:95,w:340,h:220, l1:'MDD10A #1', l2:'left wheels: FL, RL', cls:'brd', p:{b:['M1A','M1B','VB+','VB-|VB−','M2A','M2B'], r:['GND','PWM1','DIR1','PWM2','DIR2','-']}},
  mdd2:  {x:110,y:400,w:340,h:220, l1:'MDD10A #2', l2:'right wheels: FR, RR', cls:'brd', p:{b:['M1A','M1B','VB+','VB-|VB−','M2A','M2B'], r:['GND','PWM1','DIR1','PWM2','DIR2','-']}},
  esp:   {x:560,y:95,w:260,h:380, l1:'ESP32', l2:'on breakout', cls:'brd', p:{
    l:['3V3','EN','VP|VP 36','VN|VN 39','34','35','32','33','25','26','27','14','12','GNDL|GND','13','SD2','SD3','CMD','5V'],
    r:['GNDR1|GND','23','22','TX','RX','21','GNDR2|GND','19','18','5','17','16','4','0','2','15','SD1','SD0','CLK']}},
  buck12:{x:880,y:100,w:100,h:220, l1:'12 V buck', l2:'set 12.0 V', cls:'blk', p:{t:['OUT+','OUT-|OUT−'], b:['IN+','IN-|IN−']}},
  buck5: {x:1000,y:100,w:100,h:220, l1:'5 V buck', l2:'set 5.1 V', cls:'blk', p:{t:['OUT+','OUT-|OUT−'], b:['IN+','IN-|IN−']}},
  perf:  {only:'final', x:560,y:540,w:400,h:110, l1:'Perfboard', l2:'12 × 10k · divider · encoder terminals', cls:'brd', p:{
    t:['-','-','3V3','GND','BATT|BATT','FLA|FL A','FLB|FL B','RLA|RL A','RLB|RL B','FRA|FR A','FRB|FR B','RRA|RR A','RRB|RR B'],
    b:['-','-','-','-','FL+|V','FL-|G','FLa|A','FLb|B','RL+|V','RL-|G','RLa|A','RLb|B','FR+|V','FR-|G','FRa|A','FRb|B','RR+|V','RR-|G','RRa|A','RRb|B'],
    r:['SW+|SW+'],
    l:['-','-','IN25|25 in','OUT25|→#1 PWM1','IN27|27 in','OUT27|→#1 PWM2','IN23|23 in','OUT23|→#2 PWM1','IN18|18 in','OUT18|→#2 PWM2']}},
  bb:    {x:560,y:540,w:400,h:130, l1:'Breadboard', l2:'first build', cls:'bbd', only:'first', p:{
    t:['GND','IN25|25','OUT25|→PWM1','IN27|27','OUT27|→PWM2','IN23|23','OUT23|→PWM1','IN18|18','OUT18|→PWM2','BATT|→32'],
    b:['-','-','-','-','-','-','-','-','-','SW+|SW+']}},
  fuse2: {x:780,y:806,w:120,h:36, l1:'2 A fuse', cls:'wg', p:{l:['in'], r:['out']}},
  swb:   {x:90,y:780,w:140,h:46, l1:'SW+', cls:'wg', p:{t:['1','2','3','4','5']}},
  motb:  {x:250,y:780,w:140,h:46, l1:'MOT+', cls:'wg', p:{t:['1','2','3','4','5']}},
  gndb:  {x:410,y:780,w:140,h:46, l1:'GND', cls:'wg', p:{t:['1','2','3','4','5']}},
  rly:   {x:620,y:776,w:110,h:84, l1:'Relay', l2:'40 A', cls:'blk', p:{l:['30','87'], t:['86','85']}},
  gBat:  {pt:[300,900,'n'], l1:'PG9', side:'s', ext:'battery: from master switch and adapter'},
  gEs:   {pt:[1060,900,'n'], l1:'PG7', side:'s', ext:'e-stop cable, up to the cargo deck'},
  gFL:   {pt:[40,250,'e'], l1:'PG7', side:'w', ext:'FL motor'},
  gRL:   {pt:[40,560,'e'], l1:'PG7', side:'w', ext:'RL motor'},
  gFR:   {pt:[1160,250,'w'], l1:'PG7', side:'e', ext:'FR motor'},
  gRR:   {pt:[1160,560,'w'], l1:'PG7', side:'e', ext:'RR motor'},
};
const BOX = {x:40,y:60,w:1120,h:840};

// [id, kind, a, b, via, wire, note, far]
export const W = [
  ['P3','bat','gBat.c','swb.1','x244 y724','14 AWG red','From the master switch. Label it SW+.','msw'],
  ['P4','gnd','gBat.c','gndb.1','x400 y728','14 AWG black','From the adapter − through the XT60.','adapter'],
  ['P5','bat','swb.2','rly.30','y732 x596','14 AWG','Relay socket lead.'],
  ['P6','mot','rly.87','motb.1','x592 y736','14 AWG','Label it MOT+.'],
  ['P7','mot','motb.2','mdd1.VB+','y740 x458 y384','14 AWG red','Strip 8 mm and crimp a ferrule.'],
  ['P8','mot','motb.3','mdd2.VB+','','14 AWG red','Strip 8 mm and crimp a ferrule.'],
  ['P9','gnd','gndb.2','mdd1.VB-','y744 x464 y390','14 AWG black','Check polarity twice: the MDD10A has no reverse protection.'],
  ['P10','gnd','gndb.3','mdd2.VB-','','14 AWG black','Check polarity twice.'],
  ['P11','bat','swb.3','fuse2.in','y748 x756','18 AWG red','Feeds both bucks through the 2 A fuse.'],
  ['P11','bat','fuse2.out','buck12.IN+','x1004 y344','18 AWG red','Splits after the fuse.'],
  ['P11','bat','fuse2.out','buck5.IN+','x1008 y348','18 AWG red','Splits after the fuse.'],
  ['P12','gnd','gndb.4','buck12.IN-','y752 x980 y352','18 AWG black','Return path for the 12 V buck.'],
  ['P12','gnd','gndb.5','buck5.IN-','y756 x984 y356','18 AWG black','Return path for the 5 V buck.'],
  ['P13','bat','swb.4','perf.SW+','y760 x976','22 AWG','To the 100 kΩ resistor of the battery divider.'],
  ['P13','sig','perf.BATT','esp.32','y478 x492 y225','22 AWG','Divider node: about battery voltage × 0.13 (2.5 V at 19.5 V).'],
  ['C1','ctl','buck12.OUT+','gEs.c','x990 y876','22 AWG, 2-core cable','Up to one side of the e-stop’s NC contact.','estop'],
  ['C2','ctl','gEs.c','rly.86','y716','22 AWG, same cable','Back from the other side of the e-stop contact.','estop'],
  ['C3','ctl','rly.85','buck12.OUT-','y720 x994 y78','22 AWG','Closes the coil loop.'],
  ['L1','v5','buck5.OUT+','esp.5V','y72 x540 y465','22 AWG','Set the buck to 5.1 V before connecting.'],
  ['L2','gnd','buck5.OUT-','esp.GNDR1','y66 x840','22 AWG','The ESP32’s power return. The buck’s IN− and OUT− are joined inside it, so this ground is also the battery ground.'],
  ['L3','gnd','esp.GNDL','mdd1.GND','','22 AWG','Common signal ground: the driver reads PWM and DIR as voltages measured from this GND.'],
  ['L3','gnd','esp.GNDL','mdd2.GND','','22 AWG','Common signal ground: the driver reads PWM and DIR as voltages measured from this GND.'],
  ['L4','v33','esp.3V3','perf.3V3','x534 y524','22 AWG','Powers the encoders and pull-ups.'],
  ['L5','gnd','esp.GNDL','perf.GND','x528 y520','22 AWG','GND rail for the pull-downs, the divider and the encoders.'],
  ['S2','sig','esp.26','mdd1.DIR1','','22 AWG / jumper','FL direction.'],
  ['S4','sig','esp.14','mdd1.DIR2','','22 AWG / jumper','RL direction.'],
  ['S6','sig','esp.5','mdd2.DIR1','x868 y486 x483','22 AWG / jumper','FR direction.'],
  ['S8','sig','esp.19','mdd2.DIR2','x860 y494 x480','22 AWG / jumper','RR direction.'],
  // FL motor cable
  ['M1','mot','gFL.c','mdd1.M1A','x56 y346','motor red, extended with 18 AWG','FL motor +.','mFL'],
  ['M1','mot','gFL.c','mdd1.M1B','x60 y352','motor white, extended with 18 AWG','FL motor −.','mFL'],
  ['E-pwr','v33','gFL.c','perf.FL+','x64 y666','encoder blue','Encoder VCC: 3.3 V, not 5 V.','mFL'],
  ['E-pwr','gnd','gFL.c','perf.FL-','x68 y670','encoder black','Encoder GND.','mFL'],
  ['E1','enc','gFL.c','perf.FLa','x72 y674','encoder yellow','Encoder A.','mFL'],
  ['E1','enc','gFL.c','perf.FLb','x76 y678','encoder green','Encoder B.','mFL'],
  ['E1','enc','perf.FLA','esp.34','y514 x508 y185','22 AWG','FL A, with a 10 kΩ pull-up to 3V3.'],
  ['E1','enc','perf.FLB','esp.35','y510 x512 y205','22 AWG','FL B, with a 10 kΩ pull-up to 3V3.'],
  // RL
  ['M2','mot','gRL.c','mdd1.M2A','x80 y360','motor red, extended with 18 AWG','RL motor +.','mRL'],
  ['M2','mot','gRL.c','mdd1.M2B','x84 y366','motor white, extended with 18 AWG','RL motor −.','mRL'],
  ['E-pwr','v33','gRL.c','perf.RL+','x88 y682','encoder blue','Encoder VCC: 3.3 V.','mRL'],
  ['E-pwr','gnd','gRL.c','perf.RL-','x92 y686','encoder black','Encoder GND.','mRL'],
  ['E2','enc','gRL.c','perf.RLa','x96 y690','encoder yellow','Encoder A.','mRL'],
  ['E2','enc','gRL.c','perf.RLb','x100 y694','encoder green','Encoder B.','mRL'],
  ['E2','enc','perf.RLA','esp.VP','y506 x500 y145','22 AWG','RL A to GPIO36 (VP), with a pull-up.'],
  ['E2','enc','perf.RLB','esp.VN','y502 x504 y165','22 AWG','RL B to GPIO39 (VN), with a pull-up.'],
  // FR
  ['M3','mot','gFR.c','mdd2.M1A','x1150 y700','motor red, extended with 18 AWG','FR motor +.','mFR'],
  ['M3','mot','gFR.c','mdd2.M1B','x1146 y704','motor white, extended with 18 AWG','FR motor −.','mFR'],
  ['E-pwr','v33','gFR.c','perf.FR+','x1142 y666','encoder blue','Encoder VCC: 3.3 V.','mFR'],
  ['E-pwr','gnd','gFR.c','perf.FR-','x1138 y670','encoder black','Encoder GND.','mFR'],
  ['E3','enc','gFR.c','perf.FRa','x1134 y674','encoder yellow','Encoder A.','mFR'],
  ['E3','enc','gFR.c','perf.FRb','x1130 y678','encoder green','Encoder B.','mFR'],
  ['E3','enc','perf.FRA','esp.16','y518 x840 y325','22 AWG','FR A, with a pull-up.'],
  ['E3','enc','perf.FRB','esp.17','y514 x846 y305','22 AWG','FR B, with a pull-up.'],
  // RR
  ['M4','mot','gRR.c','mdd2.M2A','x1126 y708','motor red, extended with 18 AWG','RR motor +.','mRR'],
  ['M4','mot','gRR.c','mdd2.M2B','x1122 y712','motor white, extended with 18 AWG','RR motor −.','mRR'],
  ['E-pwr','v33','gRR.c','perf.RR+','x1118 y682','encoder blue','Encoder VCC: 3.3 V.','mRR'],
  ['E-pwr','gnd','gRR.c','perf.RR-','x1114 y686','encoder black','Encoder GND.','mRR'],
  ['E4','enc','gRR.c','perf.RRa','x1110 y690','encoder yellow','Encoder A.','mRR'],
  ['E4','enc','gRR.c','perf.RRb','x1106 y694','encoder green','Encoder B.','mRR'],
  ['E4','enc','perf.RRA','esp.4','y510 x852 y345','22 AWG','RR A, with a pull-up.'],
  ['E4','enc','perf.RRB','esp.13','y498 x516 y385','22 AWG','RR B, with a pull-up.'],
];

// Rover view cables: [id, kind, comps, points, wire, note]
const CAB = 'The motor’s own cable, extended by soldering each wire with heat-shrink. Make the joints outside the box, before the gland.';
export const R = [
  ['P1','bat',['adapter','xt','fuse10'],[[424,640],[424,606],[352,606]],'14 AWG','Adapter + through the XT60 to the 10 A fuse.','Adapter lead soldered into the female XT60 (heat-shrink). The male XT60 is soldered to the fuse-holder lead. Unplug here.'],
  ['P2','bat',['fuse10','msw'],[[316,606],[306,606],[306,690]],'14 AWG red','About 15 cm.','Fuse-holder lead soldered to the 14 AWG wire (heat-shrink). Crimped ring or spade terminal on switch terminal 1.'],
  ['P3','bat',['msw','gBat'],[[290,716],[272,716],[272,588],[326,588],[326,568]],'14 AWG red','Into the box through the PG9 gland, to the SW+ bus.','Ring or spade terminal on switch terminal 2. WAGO lever on the SW+ bus inside the box.'],
  ['P4','gnd',['adapter','xt','gBat'],[[396,640],[396,582],[334,582],[334,568]],'14 AWG black','Adapter − through the XT60 and the PG9 gland to the GND bus.','Adapter lead soldered into the female XT60. The male XT60 is soldered to the black wire. WAGO lever on the GND bus.'],
  ['C1','ctl',['estop','gEs'],[[470,600],[530,600],[530,568]],'22 AWG, 2-core','The e-stop cable carries C1 and C2 between the box and the cargo deck.','Screw terminals on the e-stop contact block, with ferrules. Inside the box, see C1 and C2.'],
  ['FL cable','cab',['mFL','gFL'],[[300,236],[300,264],[244,264],[244,401],[260,401]],'6-wire motor cable','Up through the 16 mm (5/8") deck hole, then into the left-front gland.',CAB],
  ['RL cable','cab',['mRL','gRL'],[[300,664],[300,636],[244,636],[244,481],[260,481]],'6-wire motor cable','Up through the rear-left deck hole into the left-rear gland.',CAB],
  ['FR cable','cab',['mFR','gFR'],[[520,236],[520,264],[576,264],[576,401],[560,401]],'6-wire motor cable','Up through the deck hole into the right-front gland.',CAB],
  ['RR cable','cab',['mRR','gRR'],[[520,664],[520,636],[576,636],[576,481],[560,481]],'6-wire motor cable','Up through the deck hole into the right-rear gland.',CAB],
];

// First build: no encoders, a breadboard instead of the perfboard.
const FINAL_ONLY = w => /^E/.test(w[0]) || w[0] === 'L4' || w[2].startsWith('perf.') || w[3].startsWith('perf.');
// Final build: the PWM lines pass through the perfboard, where their pull-downs are.
const JUMP = 'half a male-female jumper';
const W2 = [
  ['S1','sig','esp.25','perf.IN25','x520','22 AWG','FL speed, into the perfboard.'],
  ['S1','sig','perf.OUT25','mdd1.PWM1','x468 y150',JUMP,'Cut end soldered to the perfboard, female end on the header pin. R9 pulls it to GND.'],
  ['S3','sig','esp.27','perf.IN27','x524','22 AWG','RL speed, into the perfboard.'],
  ['S3','sig','perf.OUT27','mdd1.PWM2','x471 y223',JUMP,'R10 pulls it to GND.'],
  ['S5','sig','esp.23','perf.IN23','x872 y482 x486','22 AWG','FR speed, into the perfboard.'],
  ['S5','sig','perf.OUT23','mdd2.PWM1','x474 y455',JUMP,'R11 pulls it to GND.'],
  ['S7','sig','esp.18','perf.IN18','x864 y490 x489','22 AWG','RR speed, into the perfboard.'],
  ['S7','sig','perf.OUT18','mdd2.PWM2','x477 y528',JUMP,'R12 pulls it to GND.'],
];
const W1 = [
  ['S1','sig','esp.25','bb.IN25','x524 y516','22 AWG solid','FL speed, into a breadboard row.'],
  ['S1','sig','bb.OUT25','mdd1.PWM1','y512 x500 y150','female-to-male jumper','Same row as a 10 kΩ pull-down to the GND rail.'],
  ['S3','sig','esp.27','bb.IN27','x520 y520','22 AWG solid','RL speed, into a breadboard row.'],
  ['S3','sig','bb.OUT27','mdd1.PWM2','y508 x506 y223','female-to-male jumper','Same row as a 10 kΩ pull-down.'],
  ['S5','sig','esp.23','bb.IN23','x872 y482','22 AWG solid','FR speed, into a breadboard row.'],
  ['S5','sig','bb.OUT23','mdd2.PWM1','y504 x512 y455','female-to-male jumper','Same row as a 10 kΩ pull-down.'],
  ['S7','sig','esp.18','bb.IN18','x864 y490','22 AWG solid','RR speed, into a breadboard row.'],
  ['S7','sig','bb.OUT18','mdd2.PWM2','y500 x518 y528','female-to-male jumper','Same row as a 10 kΩ pull-down.'],
  ['L5','gnd','esp.GNDL','bb.GND','x528 y524','22 AWG solid','To the breadboard’s blue (−) rail.'],
  ['P13','bat','swb.4','bb.SW+','y760','22 AWG','To the 100 kΩ of the battery divider. Battery voltage: keep these rows away from the ESP32 wires.'],
  ['P13','sig','bb.BATT','esp.32','y478 x496 y225','22 AWG solid','Divider node: about battery voltage × 0.13 (2.5 V at 19.5 V).'],
];
export const VERSIONS = {first: 'First build: no encoders, breadboard', final: 'Final: encoders, perfboard'};
export const wiresFor = ver => ver === 'first' ? W.filter(w => !FINAL_ONLY(w)).concat(W1) : W.concat(W2);
const shown = (c, ver) => !c.only || c.only === ver;
const MOTORS = {mFL:'gFL', mRL:'gRL', mFR:'gFR', mRR:'gRR'};

// ---------- helpers ----------
export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D = {n:[0,-1], s:[0,1], e:[1,0], w:[-1,0]};
export const pinMap = {};

function layoutPins(id, c) {
  if (c.pt) { pinMap[id + '.c'] = {x:c.pt[0], y:c.pt[1], d:c.pt[2], lab:''}; return; }
  for (const side of ['t','b','l','r']) {
    const arr = c.p[side] || [];
    arr.forEach((raw, i) => {
      if (raw === '-') return;
      const [name, lab] = raw.includes('|') ? raw.split('|') : [raw, raw];
      const f = (i + .5) / arr.length;
      let x, y, d;
      if (side === 't') { x = c.x + f * c.w; y = c.y; d = 'n'; }
      if (side === 'b') { x = c.x + f * c.w; y = c.y + c.h; d = 's'; }
      if (side === 'l') { x = c.x; y = c.y + f * c.h; d = 'w'; }
      if (side === 'r') { x = c.x + c.w; y = c.y + f * c.h; d = 'e'; }
      pinMap[id + '.' + name] = {x, y, d, lab, side, comp:id};
    });
  }
}
for (const [id, c] of Object.entries(B)) layoutPins(id, c);

function stub(p, len) { const v = D[p.d]; return [p.x + v[0] * len, p.y + v[1] * len]; }
function rounded(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [cx, cy] = pts[i], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(cx - px, cy - py), l2 = Math.hypot(nx - cx, ny - cy);
    if (!l1 || !l2) continue;
    const r = Math.min(7, l1 / 2, l2 / 2);
    d += ` L${cx - (cx - px) / l1 * r},${cy - (cy - py) / l1 * r} Q${cx},${cy} ${cx + (nx - cx) / l2 * r},${cy + (ny - cy) / l2 * r}`;
  }
  const e = pts[pts.length - 1];
  return d + ` L${e[0]},${e[1]}`;
}
function route(a, b, via) {
  const A = pinMap[a], Bp = pinMap[b];
  if (!A || !Bp) { console.warn('missing pin', a, b); return ''; }
  const la = A.lab === '' ? 6 : 14, lb = Bp.lab === '' ? 6 : 14;
  const s = stub(A, la), e = stub(Bp, lb);
  if (!via) {
    const k = Math.max(30, Math.hypot(e[0] - s[0], e[1] - s[1]) * .4);
    const va = D[A.d], vb = D[Bp.d];
    return `M${A.x},${A.y} L${s[0]},${s[1]} C${s[0] + va[0] * k},${s[1] + va[1] * k} ${e[0] + vb[0] * k},${e[1] + vb[1] * k} ${e[0]},${e[1]} L${Bp.x},${Bp.y}`;
  }
  const pts = [[A.x, A.y], s];
  let [x, y] = s;
  for (const t of via.split(' ')) { const v = +t.slice(1); if (t[0] === 'x') x = v; else y = v; pts.push([x, y]); }
  if (x !== e[0] && y !== e[1]) pts.push(Bp.d === 'n' || Bp.d === 's' ? [e[0], y] : [x, e[1]]);
  pts.push(e, [Bp.x, Bp.y]);
  return rounded(pts);
}
export const compOf = p => p.split('.')[0];
export const pinLabel = p => { const q = pinMap[p]; const c = C[compOf(p)]; return c.n + (q && q.lab ? ' ' + q.lab : ''); };

// ---------- box view ----------
function perfInside(c) {
  const r = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="var(--warns)" stroke="var(--warn)"/>`;
  let s = '';
  ['FL','RL','FR','RR'].forEach((m, i) => { s += `<text class="t-s" x="${(pinMap['perf.' + m + '+'].x + pinMap['perf.' + m + 'b'].x) / 2}" y="${c.y + c.h - 24}" text-anchor="middle">${m} encoder</text>`; });
  // 8 pull-ups under the encoder outputs, 4 pull-downs beside the PWM pins, the divider under BATT
  for (const id of ['FLA','FLB','RLA','RLB','FRA','FRB','RRA','RRB']) s += r(pinMap['perf.' + id].x - 4, c.y + 24, 8, 16);
  for (const id of ['OUT25','OUT27','OUT23','OUT18']) s += r(c.x + 70, pinMap['perf.' + id].y - 3.5, 16, 7);
  s += r(pinMap['perf.BATT'].x - 4, c.y + 24, 8, 16) + r(pinMap['perf.BATT'].x + 8, c.y + 24, 8, 16);
  return s;
}

function bbInside(c) {
  const y = c.y, rail = c.y + c.h - 18, ink = 'stroke:var(--ink);stroke-width:1.4;fill:none';
  const res = (x, y0, lab) => `<rect x="${x - 5}" y="${y0}" width="10" height="24" rx="2" fill="var(--warns)" stroke="var(--warn)"/><text class="t-s" x="${x + 8}" y="${y0 + 16}" style="font-size:9.5px">${lab}</text>`;
  let s = `<line x1="${c.x + 10}" y1="${rail}" x2="${c.x + c.w - 52}" y2="${rail}" style="stroke:var(--k-v33);stroke-width:2"/><text class="t-s" x="${c.x + 14}" y="${rail + 11}" style="font-size:9.5px">− rail (GND)</text>`;
  s += `<path d="M580,${y} V${rail}" style="${ink}"/>`;
  for (const [i, o] of [[620,660],[700,740],[780,820],[860,900]]) {
    const m = (i + o) / 2;
    s += `<path d="M${i},${y} V${y + 18} H${o} V${y} M${m},${y + 18} V${y + 34} M${m},${y + 58} V${rail}" style="${ink}"/>` + res(m, y + 34, '10k');
  }
  s += `<path d="M940,${y} V${y + 50} M940,${y + 50} V${y + 66} M940,${y + 90} V${c.y + c.h} M940,${y + 50} H922 V${y + 58} M922,${y + 82} V${rail} M922,${y + 50} H906 V${y + 64} M906,${y + 70} V${rail}" style="${ink}"/>`;
  s += `<circle cx="940" cy="${y + 50}" r="3" fill="var(--ink)"/>` + res(940, y + 66, '100k').replace('x="948"', 'x="946"') + res(922, y + 58, '');
  s += `<path d="M899,${y + 64} H913 M899,${y + 70} H913" style="stroke:var(--ink);stroke-width:2"/>`;
  return s;
}

export function boxSVG(ver = 'final') {
  const WS = wiresFor(ver), used = new Set();
  for (const w of WS) { used.add(w[2]); used.add(w[3]); }
  let s = `<svg viewBox="-90 20 1340 930" role="img" aria-label="Top view inside the electronics box with every terminal and wire">`;
  s += `<text class="t-h" x="600" y="44" text-anchor="middle">FRONT</text><text class="t-h" x="600" y="944" text-anchor="middle">REAR · battery side</text>`;
  s += `<g class="c" data-c="box"><rect class="wall" x="${BOX.x}" y="${BOX.y}" width="${BOX.w}" height="${BOX.h}" rx="10"/></g>`;
  s += `<rect class="tray" x="70" y="80" width="1060" height="790" rx="4"/><text class="t-s" x="80" y="864">plywood tray, lifts out</text>`;
  // components
  for (const [id, c] of Object.entries(B)) {
    if (c.pt || !shown(c, ver)) continue;
    s += `<g class="c" data-c="${id}"><rect class="${c.cls} body" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="5"/>`;
    const big = c.h > 60;
    const cy = id === 'esp' ? c.y + 30 : id === 'perf' ? c.y + 48 : id === 'bb' ? c.y + 96 : id === 'rly' ? c.y + 58 : c.y + c.h / 2 + (big ? -6 : 5);
    const lx = id === 'bb' ? c.x + 150 : c.x + c.w / 2;
    s += `<text class="t-b halo" x="${lx}" y="${cy}" text-anchor="middle">${esc(c.l1)}${id === 'bb' ? ' · first build' : ''}</text>`;
    if (c.l2 && id !== 'bb') s += `<text class="t-s" x="${lx}" y="${cy + 18}" text-anchor="middle">${esc(c.l2)}</text>`;
    if (id === 'mdd1' || id === 'mdd2') s += `<rect class="term" x="${c.x + 6}" y="${c.y + c.h - 26}" width="${c.w - 70}" height="20" rx="3"/>`;
    if (id === 'esp') s += `<rect class="blk" x="${c.x + 70}" y="${c.y + 50}" width="${c.w - 140}" height="${c.h - 80}" rx="4"/><text class="t-s" x="${c.x + c.w / 2}" y="${c.y + 160}" text-anchor="middle">ESP32-WROOM-32</text><text class="t-s" x="${c.x + c.w / 2}" y="${c.y + c.h - 40}" text-anchor="middle">USB-C</text><text class="t-s" x="${c.x + c.w / 2}" y="${c.y + c.h - 26}" text-anchor="middle">toward the lid</text>`;
    if (id === 'perf') s += perfInside(c);
    if (id === 'bb') s += bbInside(c);
    if (id === 'rly') s += `</g><g class="c" data-c="diode"><path class="lead" d="M647.5,776 V796 M702.5,776 V796 M647.5,796 H664 M686,796 H702.5" style="stroke:var(--ink)"/><polygon points="686,789 686,803 668,796" fill="var(--ink)"/><line x1="666" y1="788" x2="666" y2="804" stroke="var(--ink)" stroke-width="2.5"/><rect x="640" y="780" width="70" height="30" fill="transparent"/>`;
    // pins
    for (const [pid, p] of Object.entries(pinMap)) {
      if (p.comp !== id) continue;
      const u = used.has(pid);
      s += `<rect class="pin${u ? ' used' : ''}" x="${p.x - 3.5}" y="${p.y - 3.5}" width="7" height="7" rx="1"/>`;
      if (id === 'swb' || id === 'motb' || id === 'gndb' || id === 'fuse2') continue;
      const o = 9; let tx = p.x, ty = p.y, an = 'middle';
      if (p.side === 't') ty = p.y + o + 9; if (p.side === 'b') ty = p.y - o;
      if (p.side === 'l') { tx = p.x + o; ty = p.y + 4; an = 'start'; }
      if (p.side === 'r') { tx = p.x - o; ty = p.y + 4; an = 'end'; }
      s += `<text x="${tx}" y="${ty}" text-anchor="${an}" style="font-size:${id === 'perf' && p.side !== 't' ? 9.5 : 11}px;${u ? 'font-weight:600' : 'fill:var(--mut)'}">${esc(p.lab)}</text>`;
    }
    s += `</g>`;
  }
  // wires
  for (const w of WS) {
    const [id, k, a, b, via, , , far] = w;
    const cs = [compOf(a), compOf(b), far].filter(Boolean);
    const th = /^P([3-9]|10)$/.test(id) || /^M\d$/.test(id);
    s += `<g class="w k-${k}${th ? ' thick' : ''}" data-w="${id}" data-cs="${cs.join(' ')}"><path class="hit" d="${route(a, b, via)}"/><path class="ln" d="${route(a, b, via)}"/></g>`;
  }
  // glands on top
  for (const [id, c] of Object.entries(B)) {
    if (!c.pt) continue;
    const [x, y] = c.pt, r = id === 'gBat' ? 12 : 10;
    s += `<g class="c" data-c="${id}"><circle class="gland body" cx="${x}" cy="${y}" r="${r}"/>`;
    if (c.side === 'w') s += `<text x="${x - 16}" y="${y - 6}" text-anchor="end">${esc(c.ext)}</text><text class="t-s" x="${x - 16}" y="${y + 10}" text-anchor="end">${c.l1} gland</text><path class="lead" d="M${x - 70},${y} H${x - 12}" stroke-dasharray="4 3"/>`;
    if (c.side === 'e') s += `<text x="${x + 16}" y="${y - 6}">${esc(c.ext)}</text><text class="t-s" x="${x + 16}" y="${y + 10}">${c.l1} gland</text><path class="lead" d="M${x + 12},${y} H${x + 70}" stroke-dasharray="4 3"/>`;
    if (c.side === 's') { const an = x > 600 ? 'end' : 'start', dx = x > 600 ? -18 : 18; s += `<text x="${x + dx}" y="${y + 26}" text-anchor="${an}">${esc(c.ext)}</text><text class="t-s" x="${x + dx}" y="${y + 40}" text-anchor="${an}">${c.l1} gland</text>`; }
    s += `</g>`;
  }
  return s + `</svg>`;
}

// ---------- rover view ----------
const tx = x => 260 + (x - BOX.x) * 300 / BOX.w, ty = y => 352 + (y - BOX.y) * 216 / BOX.h;
export function roverSVG(ver = 'final') {
  let s = `<svg viewBox="20 50 800 780" role="img" aria-label="Top view of the whole rover showing parts outside and inside the box and the cables between them">`;
  s += `<text class="t-h" x="410" y="70" text-anchor="middle">FRONT</text><text class="t-h" x="410" y="820" text-anchor="middle">REAR · battery slides in here</text>`;
  // wheels
  for (const [x, y] of [[100,144],[658,144],[100,600],[658,600]]) s += `<rect class="tire" x="${x}" y="${y}" width="62" height="156" rx="8"/>`;
  // frame
  s += `<rect class="deck" x="194" y="150" width="432" height="600"/>`;
  s += `<rect class="alu" x="170" y="150" width="24" height="600"/><rect class="alu" x="626" y="150" width="24" height="600"/>`;
  for (const y of [186,354,546,714]) s += `<rect class="alu" x="194" y="${y - 12}" width="432" height="24" opacity=".55"/>`;
  for (const y of [342,534]) s += `<rect x="170" y="${y}" width="24" height="24" fill="var(--dark)"/><rect x="626" y="${y}" width="24" height="24" fill="var(--dark)"/>`;
  // deck holes
  for (const [x, y] of [[255,264],[565,264],[255,636],[565,636]]) s += `<circle class="hole" cx="${x}" cy="${y}" r="9"/>`;
  // motors (under the rails)
  const mot = [['mFL',176,200,'FL'],['mFR',520,200,'FR'],['mRL',176,656,'RL'],['mRR',520,656,'RR']];
  for (const [id, x, y, l] of mot) { const ex = x < 400 ? x + 98 : x; const mx = x < 400 ? x : x + 26; s += `<g class="c" data-c="${id}"><rect class="hid body" x="${x}" y="${y}" width="124" height="44" rx="6" style="fill:var(--paper);fill-opacity:.6"/><rect x="${ex}" y="${y + 4}" width="26" height="36" rx="4" fill="var(--k-enc)" opacity=".35"/><text x="${ex + 13}" y="${y + 26}" text-anchor="middle" class="t-s" style="fill:var(--ink)">enc</text><text x="${mx + 49}" y="${y + 20}" text-anchor="middle" style="font-weight:600">${l} motor</text><text class="t-s" x="${mx + 49}" y="${y + 35}" text-anchor="middle">hangs under</text></g>`; }
  // box and its insides
  s += `<g class="c" data-c="box"><rect x="260" y="352" width="300" height="216" rx="5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/></g>`;
  for (const [id, c] of Object.entries(B)) {
    if (c.pt || !shown(c, ver)) continue;
    const x = tx(c.x), y = ty(c.y), w = c.w * 300 / BOX.w, h = c.h * 216 / BOX.h;
    const lab = {mdd1:'Driver 1', mdd2:'Driver 2', esp:'ESP32', buck12:'12V', buck5:'5V', perf:'perfboard', bb:'breadboard', rly:'relay'}[id] || '';
    s += `<g class="c" data-c="${id}"><rect class="${c.cls} body" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>${lab ? `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" style="font-size:${w < 40 ? 9 : 11}px">${lab}</text>` : ''}</g>`;
  }
  // outside parts
  s += `<g class="c" data-c="adapter"><rect x="376" y="712" width="68" height="96" rx="5" fill="var(--dark)" opacity=".55"/><rect class="wg body" x="370" y="640" width="80" height="80" rx="5"/><text x="410" y="676" text-anchor="middle" style="font-weight:600">DeWalt</text><text class="t-s" x="410" y="692" text-anchor="middle">adapter</text><text class="t-s" x="456" y="790">battery</text></g>`;
  s += `<g class="c" data-c="msw"><rect class="wg body" x="290" y="690" width="70" height="50" rx="5"/><text x="325" y="713" text-anchor="middle" style="font-weight:600">master</text><text class="t-s" x="325" y="728" text-anchor="middle">switch</text></g>`;
  // cables
  for (const r of R) {
    const [id, k, cs, pts] = r;
    s += `<g class="w k-${k} thick" data-r="${R.indexOf(r)}" data-w="${id}" data-cs="${cs.join(' ')}"><path class="hit" d="${rounded(pts)}"/><path class="ln" d="${rounded(pts)}"/></g>`;
  }
  s += `<g class="c" data-c="xt"><rect class="blk body" x="384" y="612" width="52" height="14" rx="3"/><text class="t-s" x="442" y="623">XT60</text></g>`;
  s += `<g class="c" data-c="fuse10"><rect class="wg body" x="316" y="599" width="36" height="14" rx="3"/><text class="t-s" x="334" y="626" text-anchor="middle">10 A fuse</text></g>`;
  s += `<g class="c" data-c="estop"><circle class="estop body" cx="470" cy="600" r="14"/><text x="490" y="628" style="font-weight:600">e-stop</text><text class="t-s" x="490" y="642">(cargo deck)</text></g>`;
  s += `<rect class="cargo" x="170" y="306" width="480" height="288" rx="2" pointer-events="none"/><text class="t-s" x="644" y="300" text-anchor="end">cargo deck above (dashed)</text>`;
  // glands
  for (const [id, c] of Object.entries(B)) if (c.pt) s += `<g class="c" data-c="${id}"><circle class="gland body" cx="${tx(c.pt[0])}" cy="${ty(c.pt[1])}" r="${id === 'gBat' ? 6.5 : 5.5}"/></g>`;
  // labels
  s += `<text class="t-s" x="410" y="342" text-anchor="middle">electronics box · 250 × 180 × 100 mm</text>`;
  s += `<text class="t-s" x="232" y="285" text-anchor="end">deck hole</text>`;
  return s + `</svg>`;
}

// ---------- side view ----------
export function sideSVG() {
  const X = mm => 100 + mm * 1.6, Z = h => 560 - h * 1.6;
  let s = `<svg viewBox="-40 -30 1060 640" role="img" aria-label="Side view from the left showing how the decks, box, tray and boards stack">`;
  s += `<text class="t-h" x="110" y="30">FRONT</text><text class="t-h" x="900" y="30" text-anchor="end">REAR</text>`;
  s += `<line class="gnd-line" x1="40" y1="${Z(0)}" x2="1000" y2="${Z(0)}"/>`;
  // posts, U bar, cargo deck
  for (const p of [160, 320]) s += `<rect class="alu" x="${X(p)}" y="${Z(250)}" width="${20 * 1.6}" height="${140 * 1.6}" opacity=".45"/>`;
  s += `<rect class="alu" x="${X(150)}" y="${Z(270)}" width="${210 * 1.6}" height="${20 * 1.6}"/>`;
  s += `<rect class="deck" x="${X(130)}" y="${Z(276)}" width="${240 * 1.6}" height="${6 * 1.6}"/><text class="t-s" x="${X(130)}" y="${Z(276) - 8}">cargo deck (D2), 140 mm posts</text>`;
  // e-stop
  s += `<g class="c" data-c="estop"><rect class="wg body" x="${X(320)}" y="${Z(330)}" width="${44 * 1.6}" height="${54 * 1.6}" rx="3"/><rect x="${X(332)}" y="${Z(342)}" width="${20 * 1.6}" height="${12 * 1.6}" fill="var(--dark)"/><ellipse class="estop" cx="${X(342)}" cy="${Z(344)}" rx="${24 * 1.6}" ry="${8 * 1.6}"/><text x="${X(370)}" y="${Z(338)}" style="font-weight:600">e-stop</text></g>`;
  // frame rail + D1
  s += `<rect class="alu" x="${X(0)}" y="${Z(110)}" width="${500 * 1.6}" height="${20 * 1.6}"/><text class="t-s" x="${X(250)}" y="${Z(90) + 16}" text-anchor="middle">2020 side rail · lower deck (D1) on the cross members</text>`;
  s += `<rect class="deck" x="${X(0)}" y="${Z(116)}" width="${500 * 1.6}" height="${6 * 1.6}"/>`;
    // wheels + motors
  for (const [id, a] of [['mFL', 60], ['mRL', 440]]) {
    s += `<g class="c" data-c="${id}"><circle class="tire" cx="${X(a)}" cy="${Z(65)}" r="${65 * 1.6}"/><circle class="hid body" cx="${X(a)}" cy="${Z(65)}" r="${18.5 * 1.6}" style="stroke:#fff"/><rect x="${X(a) - 26}" y="${Z(110) + 32}" width="52" height="16" fill="var(--dark)"/><text x="${X(a)}" y="${Z(65) + 4}" text-anchor="middle" style="fill:#fff;font-weight:600">${id.slice(1)}</text></g>`;
  }
  // box
  const bx = X(160), bw = 180 * 1.6, bt = Z(216), bb = Z(116);
  s += `<g class="c" data-c="box"><rect x="${bx}" y="${bt}" width="${bw}" height="${bb - bt}" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/></g>`;
  s += `<line x1="${bx - 4}" y1="${bt + 8}" x2="${bx + bw + 4}" y2="${bt + 8}" stroke="var(--ink)" stroke-width="1.4"/><text class="t-s" x="${bx + 8}" y="${bt - 6}">lid</text>`;
  // tray and standoffs
  s += `<rect class="tray" x="${bx + 8}" y="${Z(125)}" width="${bw - 16}" height="${6 * 1.6}"/>`;
  const stack = [['mdd1', 176, 238, 135, 158, 'brd', 'Driver 1'], ['mdd2', 244, 306, 135, 158, 'brd', 'Driver 2']];
  for (const [id, a, b, h0, h1, cls, lab] of stack) {
    for (const q of [a + 4, b - 4]) s += `<rect x="${X(q) - 3}" y="${Z(h0)}" width="6" height="${Z(125) - Z(h0)}" fill="var(--mut)"/>`;
    s += `<g class="c" data-c="${id}"><rect class="${cls} body" x="${X(a)}" y="${Z(h0)}" width="${(b - a) * 1.6}" height="${3}"/><rect class="term" x="${X(a) + 6}" y="${Z(h1)}" width="${(b - a) * 1.6 - 12}" height="${Z(h0) - Z(h1)}" rx="2" opacity=".85"/><text x="${X((a + b) / 2)}" y="${Z(h1) - 6}" text-anchor="middle" style="font-size:11px;font-weight:600">${lab}</text></g>`;
  }
  s += `<g class="c" data-c="esp"><rect class="hid body" x="${X(178)}" y="${Z(168)}" width="${74 * 1.6}" height="${Z(125) - Z(168)}" rx="2"/><text class="t-s" x="${X(215)}" y="${Z(168) - 6}" text-anchor="middle">ESP32 behind (right half)</text></g>`;
  s += `<g class="c" data-c="swb"><rect class="wg body" x="${X(312)}" y="${Z(140)}" width="${16 * 1.6}" height="${Z(125) - Z(140)}" rx="2"/></g><g class="c" data-c="rly"><rect class="blk body" x="${X(312)}" y="${Z(175)}" width="${18 * 1.6}" height="${Z(142) - Z(175)}" rx="2"/><text class="t-s" x="${X(321)}" y="${Z(175) - 5}" text-anchor="middle">relay, WAGOs</text></g>`;
  // glands and cables
  const gz = Z(146);
  for (const [id, a] of [['gFL', 41], ['gRL', 107]]) s += `<g class="c" data-c="${id}"><circle class="gland body" cx="${X(160 + a)}" cy="${gz}" r="9"/></g>`;
  s += `<g class="c" data-c="gBat"><rect class="gland body" x="${bx + bw}" y="${gz - 10}" width="14" height="20" rx="2"/></g>`;
  // FL cable: motor -> deck hole -> drip loop -> gland
  const cab = (id, cs, d) => `<g class="w k-cab thick" data-w="${id}" data-cs="${cs}"><path class="hit" d="${d}"/><path class="ln" d="${d}"/></g>`;
  s += cab('FL cable', 'mFL gFL', `M${X(60) + 20},${Z(65) - 24} C${X(80)},${Z(95)} ${X(95)},${Z(105)} ${X(95)},${Z(116)} L${X(95)},${Z(140)} C${X(95)},${Z(165)} ${X(150)},${Z(120)} ${X(185)},${Z(128)} C${X(195)},${Z(130)} ${X(199)},${Z(138)} ${X(201)},${gz}`);
  s += cab('RL cable', 'mRL gRL', `M${X(440) - 20},${Z(65) - 24} C${X(420)},${Z(95)} ${X(405)},${Z(105)} ${X(405)},${Z(116)} L${X(405)},${Z(140)} C${X(405)},${Z(170)} ${X(300)},${Z(124)} ${X(280)},${Z(128)} C${X(272)},${Z(130)} ${X(268)},${Z(138)} ${X(267)},${gz}`);
  s += `<g class="w k-ctl thick" data-w="C1" data-cs="estop gEs"><path class="hit" d="M${X(345)},${Z(276)} L${X(352)},${Z(276)} C${X(365)},${Z(240)} ${X(360)},${Z(126)} ${X(350)},${Z(126)} C${X(344)},${Z(126)} ${X(341)},${Z(140)} ${X(340)},${gz + 6}"/><path class="ln" d="M${X(352)},${Z(276)} C${X(365)},${Z(240)} ${X(360)},${Z(126)} ${X(350)},${Z(126)} C${X(344)},${Z(126)} ${X(341)},${Z(140)} ${X(340)},${gz + 6}"/></g>`;
  // adapter and master
  s += `<g class="c" data-c="adapter"><rect class="wg body" x="${X(375)}" y="${Z(176)}" width="${80 * 1.6}" height="${60 * 1.6}" rx="4"/><rect x="${X(440)}" y="${Z(190)}" width="${70 * 1.6}" height="${70 * 1.6}" rx="5" fill="var(--dark)" opacity=".5"/><text x="${X(415)}" y="${Z(150)}" text-anchor="middle" style="font-weight:600">adapter</text><text class="t-s" x="${X(475)}" y="${Z(195)}" text-anchor="middle">battery</text></g>`;
  s += `<g class="c" data-c="msw"><rect class="blk body" x="${X(392)}" y="${Z(146)}" width="${46 * 1.6}" height="${30 * 1.6}" rx="3"/><text class="t-s" x="${X(415)}" y="${Z(131) + 4}" text-anchor="middle">master</text></g>`;
  s += `<g class="w k-bat thick" data-w="P3" data-cs="msw gBat"><path class="hit" d="M${X(392)},${Z(136)} C${X(370)},${Z(136)} ${X(362)},${Z(122)} ${X(356)},${Z(124)} C${X(350)},${Z(126)} ${X(347)},${Z(140)} ${X(349)},${gz}"/><path class="ln" d="M${X(392)},${Z(136)} C${X(370)},${Z(136)} ${X(362)},${Z(122)} ${X(356)},${Z(124)} C${X(350)},${Z(126)} ${X(347)},${Z(140)} ${X(349)},${gz}"/></g>`;
  // dimensions
  const dim = (x, h0, h1, t, al = 'end') => `<path class="dim" d="M${x},${Z(h0)} V${Z(h1)} M${x - 5},${Z(h0)} H${x + 5} M${x - 5},${Z(h1)} H${x + 5}"/><text class="t-s" x="${al === 'end' ? x - 8 : x + 8}" y="${(Z(h0) + Z(h1)) / 2 + 4}" text-anchor="${al}">${t}</text>`;
  s += dim(bx - 44, 116, 216, 'box 100 mm').replace(/y="[\d.]+" text-anchor="end">box/, `y="${Z(200)}" text-anchor="end">box`);
  s += dim(bx - 10, 119, 146, 'glands 30 mm up');
  s += dim(X(4) - 10, 0, 130, 'wheel 130 mm');
  // callouts
  const call = (x1, y1, x2, y2, t, an = 'start') => `<path class="lead" d="M${x1},${y1} L${x2},${y2}"/><text x="${an === 'end' ? x2 - 4 : x2 + 4}" y="${y2 + 4}" text-anchor="${an}" style="font-size:11.5px">${t}</text>`;
  s += call(X(240), Z(128), X(175), Z(232), 'tray on the box floor, boards on 10 mm standoffs');
  s += call(X(165), Z(124), X(110), Z(170), 'drip loop', 'end');
  s += call(X(95), Z(118), X(85), Z(215), 'through the 16 mm (5/8") deck hole', 'end');
  s += `<text class="t-s" x="${X(250)}" y="${Z(0) + 24}" text-anchor="middle">Seen from the left side. Motors hang under the rails, behind the wheels.</text>`;
  return s + `</svg>`;
}


// ---------- board drawings (breadboard and perfboard tabs) ----------
// The hole-by-hole drawings take their wires from wiresFor(), so they show exactly the wires of “Inside the box”.
export function boardEnds(comp, ver) {
  const out = [];
  for (const w of wiresFor(ver)) for (const [p, o] of [[w[2], w[3]], [w[3], w[2]]]) if (compOf(p) === comp) out.push({pin: p.split('.')[1], p, o, w});
  return out;
}
// Short name of a wire's far end, for the tag on a board drawing.
export function shortEnd(o, w) {
  const comp = compOf(o), lab = (pinMap[o] && pinMap[o].lab) || '';
  if (comp === 'esp') return /^\d+$/.test(lab) ? 'GPIO' + lab : /^V[PN] /.test(lab) ? 'GPIO' + lab.slice(3) : 'ESP32 ' + lab;
  if (comp === 'mdd1' || comp === 'mdd2') return 'MDD10A #' + comp.slice(3) + ' ' + lab;
  if (comp === 'swb') return 'SW+ bus';
  if (comp[0] === 'g' && w[7]) return w[7].slice(1) + ' ' + w[5].split(' ').pop();
  return pinLabel(o);
}
// One wire leaving a board: a coloured lead from the hole along pts, ending in a tag. Clickable like the box-view wires.
export function boardLead(e, pts, tag = {}) {
  const [id, k] = e.w, lab = `${id} · ${shortEnd(e.o, e.w)}`;
  const d = 'M' + pts.map(q => q.join(',')).join(' L'), [x, y] = pts[pts.length - 1];
  const wd = lab.length * 6.6 + 14, an = tag.an || 'middle', rot = tag.rot ? ` transform="rotate(${tag.rot === 'down' ? 90 : -90} ${x} ${y})"` : '';
  const bx = an === 'middle' ? x - wd / 2 : an === 'end' ? x - wd : x;
  return `<g class="w k-${k}" data-w="${esc(id)}" data-cs="${compOf(e.w[2])} ${compOf(e.w[3])}${e.w[7] ? ' ' + e.w[7] : ''}"><path class="hit" d="${d}"/><path class="ln" d="${d}"/>` +
    `<circle class="bl-end" cx="${pts[0][0]}" cy="${pts[0][1]}" r="5"/>` +
    `<g${rot}><rect class="bl-tag" x="${bx}" y="${y - 10}" width="${wd}" height="20" rx="10"/><text class="bl-tagt" x="${bx + wd / 2}" y="${y + 4}" text-anchor="middle">${esc(lab)}</text></g></g>`;
}
// Side panel for a board tab when nothing is selected: every wire end on the board, with its hole.
export function boardListHTML(comp, ver, holeOf, title, intro, opt = {}) {
  const ends = opt.ends || boardEnds(comp, ver), fix = opt.fix || (h => h);
  const rows = ends.map(e => row(e.w[0], e.w[1], holeOf[e.pin] || e.pin, shortEnd(e.o, e.w), e.w[5], '', how2('Here', howEnd(e.p, e.w[7]), 'Other end', howEnd(e.o, e.w[7]))));
  const note = opt.note || `exactly the wires that touch the ${comp === 'bb' ? 'breadboard' : 'perfboard'} in “Inside the box”`;
  return fix(`<h3>${esc(title)}</h3><p>${esc(intro)}</p><p class="note">${ends.length} wire ends: ${esc(note)}. Tap a lead or a tag to light the whole wire.</p><table><tbody>${rows.join('')}</tbody></table>`);
}
// A board-tab tag layout for many leads leaving the top edge: rotated tags in staggered rows so neighbours never overlap.
export function stackTags(leads, y0, rowH = 150) {
  const last = [];
  return leads.sort((a, b) => a.x - b.x).map(l => {
    let r = 0;
    while (last[r] !== undefined && l.x - last[r] < 24) r++;
    last[r] = l.x;
    return {...l, y: y0 - r * rowH};
  });
}

// ---------- plain-language explanations: what each wire carries, why it's there, and what each board part does ----------
// Shared by the wiring layout panels (site and artifact) and the book pages.

// Voltage and current for each kind of wire: [voltage, what it means for the ESP32].
export const KIND_V = {
  bat: ['18–20.5 V, the full battery', 'It never reaches an ESP32 pin. It feeds the buses, the relay contact, the bucks and the top of the battery divider.'],
  mot: ['18–20.5 V, only while the relay is on', 'A few amps for the motors. It goes only to the motor drivers and the motors.'],
  gnd: ['0 V, the return path', 'Every current has to flow back to the battery. All the grounds meet at the GND bus, so every part agrees on what 0 V is.'],
  ctl: ['12 V, about 0.15 A', 'Only the e-stop loop and the relay coil. It never touches the ESP32.'],
  v5: ['5.1 V', 'It goes to the ESP32’s 5V power pin, not to a GPIO pin. A regulator on the ESP32 board turns it into 3.3 V.'],
  v33: ['3.3 V, made by the ESP32', 'Anything powered from the ESP32’s own 3.3 V can never send more than 3.3 V back to its pins.'],
  sig: ['0 to 3.3 V, a few milliamps', 'A signal, not power, and safe for ESP32 pins.'],
  enc: ['0 to 3.3 V pulses', 'Pulled up to 3.3 V, never 5 V, so they’re safe for the ESP32’s input pins.'],
  cab: ['Battery voltage on red and white, 3.3 V on the encoder wires', 'The motor’s own 6-wire cable, extended into the box.'],
};

const PWM = 'Speed signal (PWM). The ESP32 switches this pin between 0 and 3.3 V thousands of times a second. The more of the time it’s on, the faster the wheel turns. On the board, a 10 kΩ pull-down resistor holds the line at 0 V while the ESP32 starts up, so the wheels can’t twitch before the code runs.';
const DIR = 'Direction signal (DIR): 3.3 V makes the wheel turn one way, 0 V the other way. Only a signal, no power.';
const MOT = 'Motor power, from the driver to the motor. To reverse, the driver swaps which of the two wires is + and which is −.';
const ENC = 'Encoder pulses. As the motor turns, wires A and B switch between 0 and 3.3 V. Counting the pulses tells the ESP32 how far each wheel has turned. A and B are slightly out of step, which also tells it which way the wheel is turning.';

// Why each wire is there, by wire ID.
export const WHY = {
  P1: 'Carries all the rover’s power from the battery. The 10 A fuse is right at the start, so a short anywhere after it blows the fuse instead of melting a wire.',
  P2: 'Takes the fused battery + to the master switch, so one switch turns everything off.',
  P3: 'SW+ (switched battery plus): battery + after the master switch. It enters the box and goes to the SW+ bus, where every part that needs battery voltage gets its feed.',
  P4: 'The battery’s − side, the return path for every current in the rover. That’s why it’s as thick as the + wire.',
  P5: 'Brings battery voltage to the relay’s switch contact (pin 30). The relay decides whether it goes on to the motors.',
  P6: 'MOT+: it comes out of the relay (pin 87) only while the relay is on. Press the e-stop and this wire goes dead, along with everything after it.',
  P7: 'Motor power into driver #1. The driver chops it up to set each wheel’s speed. Thick wire, because the motors draw several amps.',
  P8: 'Motor power into driver #2, the same as P7.',
  P9: 'Driver #1’s return path to the battery. The MDD10A has no protection if + and − are swapped: it would be destroyed, so check twice.',
  P10: 'Driver #2’s return path, the same as P9.',
  P11: 'Feeds the two bucks, the small boards that turn battery voltage into 12 V and 5 V. The 2 A fuse protects these thinner wires.',
  P12: 'The two bucks’ return path to the battery.',
  P13: 'BATTERY_SENSE',
  C1: 'Takes 12 V up to the e-stop. The button is normally closed: while it’s up, the 12 V passes through it.',
  C2: 'Brings the 12 V back from the e-stop to the relay coil (pin 86). Press the e-stop and this wire loses its 12 V. The coil lets go, the relay opens and the motors stop.',
  C3: 'Closes the coil loop, back to the 12 V buck’s −. Current only flows around a complete loop.',
  C4: 'The diode across the relay coil. When the coil turns off, it makes a short voltage spike, and the diode soaks it up so it can’t damage the buck or the e-stop contact.',
  L1: 'Powers the ESP32 through its 5V pin. That pin is a power input with a 3.3 V regulator behind it. It’s not a GPIO pin, so 5 V is right here.',
  L2: 'The ESP32’s power return.',
  L3: 'Shares the ESP32’s ground with the drivers. A signal is a voltage measured from ground, so the ESP32 and the drivers have to agree on where 0 V is. Without this wire, the PWM and DIR signals would mean nothing.',
  L4: 'Takes the ESP32’s own 3.3 V to the board, to power the encoders and their pull-ups. Because the power comes from the ESP32 itself, the encoder signals can never be higher than its pins can take.',
  L5: 'Ground for the board: the pull-down resistors, the battery divider and the encoders all need it.',
  S1: PWM, S3: PWM, S5: PWM, S7: PWM,
  S2: DIR, S4: DIR, S6: DIR, S8: DIR,
  M1: MOT, M2: MOT, M3: MOT, M4: MOT,
  'E-pwr': 'Powers each encoder’s little sensor: 3.3 V on the blue wire, GND on the black one.',
  E1: ENC, E2: ENC, E3: ENC, E4: ENC,
};

// The battery divider, drawn small: SW+ through 100k to the middle point (to GPIO32), then 15k to GND.
export function dividerSVG(rTop = '100 kΩ', rBot = '15 kΩ') {
  const res = (y, t) => `<rect x="52" y="${y}" width="16" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="76" y="${y + 26}" font-size="12" fill="currentColor">${t}</text>`;
  return `<svg viewBox="0 0 300 250" role="img" aria-label="Battery divider: 100 kilohm and 15 kilohm in series, the middle point goes to GPIO32" style="max-width:300px;width:100%;height:auto;display:block;margin:6px 0">
  <g font-family="inherit" fill="currentColor">
    <text x="8" y="16" font-size="12" font-weight="600">SW+ bus: 18–20.5 V</text>
    <path d="M60 22 V44 M60 88 V124 M60 168 V196" stroke="currentColor" stroke-width="1.6" fill="none"/>
    ${res(44, rTop)}${res(124, rBot)}
    <circle cx="60" cy="106" r="4"/>
    <path d="M60 106 H210" stroke="#0b8a94" stroke-width="2.4"/>
    <text x="214" y="102" font-size="12" font-weight="600" fill="#0b8a94">GPIO32</text>
    <text x="214" y="117" font-size="11">2.0–2.7 V</text>
    <path d="M150 106 V128 M138 128 H162 M138 136 H162 M150 136 V196" stroke="#c8742c" stroke-width="1.8" fill="none"/>
    <text x="166" y="136" font-size="11">0.1 µF</text>
    <path d="M40 196 H170" stroke="currentColor" stroke-width="2"/>
    <text x="60" y="214" font-size="12" text-anchor="middle" font-weight="600">GND</text>
    <text x="150" y="240" font-size="11" text-anchor="middle">20.5 V × 15 ÷ (100 + 15) = 2.7 V</text>
  </g></svg>`;
}

// The full explanation of P13, the wire people worry about.
export function batterySenseHTML(rTop = '100 kΩ', rBot = '15 kΩ') {
  return `<p><b>Does the full battery go into the ESP32?</b> No. The first half of P13, from the SW+ bus to the board, does carry the full 18–20.5 V. But it only goes into the top of a ${rTop} resistor. A ${rBot} resistor goes from there to GND.</p>` +
    `<p>The two resistors share the voltage in proportion to their size, so the point between them sits at 15 ÷ (100 + 15) = <b>0.13 of the battery voltage</b>. A full 20.5 V battery gives 2.7 V there, 18 V gives 2.3 V, and 15 V, where the firmware disarms, gives 2.0 V. Only that middle point goes on to GPIO32, well below the ESP32’s 3.3 V limit. The current is tiny: 20 V ÷ 115 kΩ is about 0.2 mA.</p>` +
    dividerSVG(rTop, rBot) +
    `<p>The 0.1 µF capacitor smooths out the motors’ electrical noise, so the reading doesn’t jump around. GPIO32 is used because it’s on the ESP32’s first analog reader (ADC1), which keeps working while Wi-Fi is on.</p>` +
    `<p><b>Safety check:</b> fit both resistors before you connect the GPIO32 wire. Then measure from the divider’s middle point to GND with the multimeter: you should see about 2.5 V. If you see the full battery voltage, the ${rBot} resistor is missing or in the wrong row. Don’t connect GPIO32 until that’s fixed.</p>`;
}

export function whyHTML(id) {
  const t = WHY[id];
  if (!t) return '';
  return `<div class="why">${t === 'BATTERY_SENSE' ? batterySenseHTML() : `<p><b>Why it’s there:</b> ${esc(t)}</p>`}</div>`;
}
export function voltHTML(kinds) {
  return [...new Set(kinds)].filter(k => KIND_V[k]).map(k => `<p class="volt"><i class="k-${k}"></i><b>${esc(KIND_V[k][0])}.</b> ${esc(KIND_V[k][1])}</p>`).join('');
}

// Voltages at each part, shown in its panel.
export const CV = {
  adapter: 'Gives 18–20.5 V. It’s a 20 V MAX pack: 20 V when full, about 18 V in use.',
  xt: 'Carries all the current at battery voltage.',
  fuse10: 'Carries all the current, and blows above 10 A.',
  msw: 'Battery voltage in and out, with all the current.',
  estop: 'Only the 12 V coil loop, about 0.15 A. It never switches the motor current itself: the relay does that.',
  mFL: 'Motor: battery voltage from the driver, a few amps. Encoder: 3.3 V from the board.',
  swb: '18–20.5 V. Feeds the relay, the bucks and the battery divider.',
  motb: '18–20.5 V, only while the relay is on. Feeds both drivers.',
  gndb: '0 V. Every return wire ends here.',
  rly: 'Coil: 12 V, about 0.15 A. Contacts: battery voltage, rated for up to 40 A.',
  diode: 'Does nothing while the coil is on. When the coil turns off, it absorbs the spike, which can briefly be over 100 V.',
  fuse2: 'Battery voltage, and blows above 2 A.',
  buck12: 'In: 18–20.5 V. Out: 12.0 V for the coil loop.',
  buck5: 'In: 18–20.5 V. Out: 5.1 V for the ESP32’s 5V pin.',
  mdd1: 'Power side: battery voltage in from MOT+, out to the motors. Signal side: PWM and DIR at 3.3 V from the ESP32, sharing its ground (L3).',
  esp: 'Powered with 5.1 V on its 5V pin. Every GPIO pin takes 3.3 V at most. That’s why the battery reaches GPIO32 only through the divider, and why the encoders run on 3.3 V, not 5 V.',
  bb: 'Small signals and 3.3 V only, except one row: the SW+ wire (P13) at battery voltage, which only touches the 100 kΩ resistor.',
  perf: 'Small signals and 3.3 V only, except one hole: the SW+ wire (P13) at battery voltage, which only touches the 100 kΩ resistor.',
};
['mRL', 'mFR', 'mRR'].forEach(k => { CV[k] = CV.mFL; });
CV.mdd2 = CV.mdd1;

// What each part on a board does, and why. board: 'breadboard' | 'perfboard'.
export function boardPartsHTML(board, enc) {
  const bb = board === 'breadboard';
  const n = bb ? {pd: 'R1–R4', pu: 'R7–R14', top: 'R5', bot: 'R6'} : {pd: 'R9–R12', pu: 'R1–R8', top: 'R13', bot: 'R14'};
  const item = (t, d) => `<li><b>${t}</b> ${d}</li>`;
  let h = `<h4>What each part on the ${bb ? 'breadboard' : 'perfboard'} does</h4><ul class="parts-why">`;
  h += item(`PWM pull-downs, ${n.pd} (10 kΩ):`, 'one on each speed wire, from the wire to GND. While the ESP32 starts up, its pins float and can pick up noise, which a driver could read as “go”. The resistor gently holds each line at 0 V, so the wheels stay still until the code takes over. When the ESP32 drives the pin, it easily overpowers the resistor.');
  if (enc) h += item(`Encoder pull-ups, ${n.pu} (10 kΩ):`, 'one on each encoder A and B wire, from the wire to 3.3 V. The encoder’s sensor can only pull its wire down to 0 V. The resistor pulls it back up to 3.3 V in between, which makes clean pulses. The ESP32’s input pins 34, 35, 36 and 39 have no built-in pull-ups, so these are needed. They go to 3.3 V, not 5 V, to keep the signals safe for the ESP32.');
  h += item(`Battery divider, ${n.top} (100 kΩ) and ${n.bot} (15 kΩ):`, 'turns the battery’s voltage (15–20.5 V) into 2.0–2.7 V, which GPIO32 can safely measure. The full battery voltage only reaches the top of the 100 kΩ resistor, never the ESP32. Tap wire P13 for the full explanation.');
  h += item('Capacitor C (0.1 µF):', 'across the 15 kΩ, from the divider’s middle point to GND. It smooths the motors’ electrical noise so the battery reading stays steady.');
  h += item('GND rail:', `the ESP32’s ground (L5), shared by every pull-down, the divider and${enc ? ' the encoders' : ' later the encoders'}.`);
  if (enc) h += item('3V3 rail:', 'the ESP32’s 3.3 V (L4), shared by the encoder pull-ups and the encoders’ power.');
  if (enc && bb) h += item('Jumper J1:', 'joins the top blue rail to the bottom one, so both halves of the breadboard share one ground.');
  return h + '</ul>';
}

// ---------- circuits: the wires grouped by what they do, in the order the current flows ----------
// w = wire IDs (only those present in the chosen version light up), c = extra parts to light, only = one version.
export const CIRCUITS = [
  {id: 'power', t: 'Battery to the SW+ bus', w: ['P1','P2','P3','P4'], c: ['adapter','xt','fuse10','msw','gBat','swb','gndb'],
    what: 'Battery power comes into the rover. Everything else starts from here.',
    steps: [
      ['P1', 'Battery + leaves the DeWalt adapter, through the XT60 plug, into the 10 A fuse.'],
      ['P2', 'From the fuse to the master switch.'],
      ['P3', 'From the switch, through the PG9 gland into the box, to the SW+ bus (a 5-way WAGO). “SW+” means “battery plus, after the switch”.'],
      ['P4', 'Battery − goes from the adapter, through the same XT60 and gland, straight to the GND bus. Every ground on the rover ends up here.'],
    ],
    why: 'The fuse protects the wires if something shorts. The master switch turns the whole rover off. The XT60 lets you unplug the battery side.',
    check: 'Switch on: multimeter between SW+ and GND reads the battery voltage (18–20 V). Switch off: 0 V.'},
  {id: 'motor', t: 'Motor power through the relay', w: ['P5','P6','P7','P8','P9','P10'], c: ['swb','rly','motb','gndb','mdd1','mdd2'],
    what: 'The heavy current for the four motors. It goes through the relay, so the e-stop can cut it.',
    steps: [
      ['P5', 'SW+ bus to relay pin 30.'],
      ['P6', 'Relay pin 87 to the MOT+ bus. 30 and 87 are joined only while the relay coil is powered (see the e-stop circuit).'],
      ['P7', 'MOT+ to driver #1 VB+.'], ['P8', 'MOT+ to driver #2 VB+.'],
      ['P9', 'GND bus to driver #1 VB−.'], ['P10', 'GND bus to driver #2 VB−.'],
    ],
    why: 'Thick 14 AWG wire, because the motors can draw several amps each. The drivers have no reverse-polarity protection: VB+ and VB− swapped will destroy them.',
    check: 'E-stop up, switch on: MOT+ to GND reads battery voltage. Press the e-stop: you hear the relay click and MOT+ drops to 0 V.'},
  {id: 'estop', t: 'E-stop loop (relay coil)', w: ['P11','C1','C2','C3'], c: ['fuse2','buck12','gEs','estop','rly','diode'],
    what: 'A small 12 V loop that holds the relay on. Break the loop anywhere and the motors lose power.',
    steps: [
      ['P11', 'SW+ through the 2 A fuse to the 12 V buck, which turns 18–20 V into 12 V.'],
      ['C1', '12 V buck OUT+ out of the box (PG7 gland) up to the e-stop’s normally-closed contact.'],
      ['C2', 'Back from the other side of the contact, down into the box, to relay coil pin 86.'],
      ['C3', 'Relay coil pin 85 back to the 12 V buck OUT−. The loop is closed: the coil is powered and the relay joins 30 to 87.'],
      ['C4', 'The 1N4007 diode across 86 and 85 (stripe to 86) soaks up the voltage spike when the coil switches off.'],
    ],
    why: 'This works without the ESP32: even if the code crashes, slapping the e-stop opens the loop, the coil loses power and the relay drops MOT+. The ESP32 keeps running, so you can still see what happened.',
    check: 'Buck output 12.0 V before connecting. Press the e-stop: relay clicks off. Twist to release: clicks on.'},
  {id: 'logic', t: 'Logic power and grounds', w: ['P11','P12','L1','L2','L3','L4','L5'], c: ['fuse2','buck5','esp','gndb','mdd1','mdd2','bb','perf'],
    what: 'Low-voltage power for the ESP32, and the ground wires that let every board agree on what “0 V” is.',
    steps: [
      ['P11', 'SW+ through the 2 A fuse to the 5 V buck (the same fuse feeds the 12 V buck).'],
      ['P12', 'GND bus to both bucks’ IN−.'],
      ['L1', '5 V buck OUT+ (set to 5.1 V first!) to the ESP32 5V pin. The ESP32 makes its own 3.3 V from it.'],
      ['L2', '5 V buck OUT− to ESP32 GND.'],
      ['L3', 'ESP32 GND to the GND pin on each driver’s signal header.'],
      ['L5', 'ESP32 GND to the GND rail of the breadboard (first build) or perfboard (final).'],
      ['L4', 'Final build only: ESP32 3V3 to the perfboard 3V3 rail, which powers the encoders and the pull-ups.'],
    ],
    why: 'A signal is a voltage measured from ground. Without the shared ground (L3, L5) a driver can’t tell if PWM is high or low, and the motors twitch or don’t move.',
    check: 'ESP32 5V pin to GND: 5.0–5.1 V. ESP32 GND to each driver GND pin and to the GND bus: beep.'},
  {id: 'signals', t: 'Driver signals: speed and direction', w: ['S1','S2','S3','S4','S5','S6','S7','S8'], c: ['esp','mdd1','mdd2','bb','perf'],
    what: 'How the ESP32 tells each motor how fast and which way. 2 wires per motor, 8 in all.',
    steps: [
      ['S1', 'GPIO25 → FL speed (driver #1 PWM1). It passes through the breadboard or perfboard, where a 10 kΩ resistor pulls it to GND.'],
      ['S2', 'GPIO26 → FL direction (#1 DIR1), straight to the driver.'],
      ['S3', 'GPIO27 → RL speed (#1 PWM2), through the board with its pull-down.'],
      ['S4', 'GPIO14 → RL direction (#1 DIR2).'],
      ['S5', 'GPIO23 → FR speed (#2 PWM1), through the board.'],
      ['S6', 'GPIO5 → FR direction (#2 DIR1).'],
      ['S7', 'GPIO18 → RR speed (#2 PWM2), through the board.'],
      ['S8', 'GPIO19 → RR direction (#2 DIR2).'],
    ],
    why: 'PWM switches on and off thousands of times a second: the longer it is on, the faster the motor. DIR is just high (one way) or low (the other). While the ESP32 boots its pins float; the 10 kΩ pull-downs hold PWM low so the wheels don’t jump.',
    check: 'Switch on with the wheels off the ground: no wheel moves until the app drives it.'},
  {id: 'motors', t: 'Motors', w: ['M1','M2','M3','M4','FL cable','RL cable','FR cable','RR cable'], c: ['mFL','mRL','mFR','mRR','gFL','gRL','gFR','gRR','mdd1','mdd2'],
    what: 'Each driver channel powers one motor with two wires.',
    steps: [
      ['M1', 'FL motor red/white → driver #1 M1A/M1B.'],
      ['M2', 'RL motor → driver #1 M2A/M2B.'],
      ['M3', 'FR motor → driver #2 M1A/M1B.'],
      ['M4', 'RR motor → driver #2 M2A/M2B.'],
    ],
    why: 'The driver reverses the voltage on A and B to change direction. If a wheel spins the wrong way, swap its two wires at the driver (or flip the setting in the firmware).',
    check: 'Stage 5 bench test: each driver’s test buttons spin the right wheel.'},
  {id: 'battery', t: 'Battery voltage sense', w: ['P13'], c: ['swb','bb','perf','esp'],
    what: 'Lets the ESP32 read how full the battery is.',
    steps: [
      ['P13', 'SW+ bus to a 100 kΩ resistor on the breadboard/perfboard. Its other leg is the “node”, joined to GND through 15 kΩ and a 0.1 µF capacitor. A wire from the node goes to GPIO32.'],
    ],
    why: 'The ESP32 pins can only take up to 3.3 V. The two resistors share the battery voltage: the node gets 15 / (100 + 15) ≈ 0.13 of it, about 2.5 V at 19.5 V. The firmware multiplies back.',
    check: 'Node (GPIO32) to GND reads about battery voltage × 0.13.'},
  {id: 'enc', t: 'Encoders', only: 'final', w: ['E-pwr','E1','E2','E3','E4','L4'], c: ['mFL','mRL','mFR','mRR','perf','esp'],
    what: 'Final build only. A Hall sensor on the back of each motor sends pulses as it turns, so the ESP32 can measure real wheel speed.',
    steps: [
      ['E-pwr', 'Each encoder’s blue (VCC) and black (GND) wires screw into the perfboard terminals, fed from the 3V3 and GND rails. 3.3 V, not 5 V, so the pulses are safe for the ESP32.'],
      ['E1', 'FL yellow (A) and green (B) → perfboard terminals, 10 kΩ pull-ups to 3V3, then wires to GPIO34 and 35.'],
      ['E2', 'RL A/B → GPIO36 (VP) and 39 (VN).'],
      ['E3', 'FR A/B → GPIO16 and 17.'],
      ['E4', 'RR A/B → GPIO4 and 13.'],
      ['L4', 'ESP32 3V3 to the perfboard 3V3 rail.'],
    ],
    why: 'A and B pulse slightly out of step, so the order tells the direction. The sensor outputs can only pull low, so the pull-ups make the high level. In the first build these 4 wires per motor are taped back, unused.',
    check: 'Turn a wheel by hand with the firmware running: its count changes in the serial monitor.'},
];

export function circuitWires(k, ver) {
  const ids = new Set(wiresFor(ver).map(w => w[0]).concat(R.map(r => r[0])));
  return k.w.filter(id => ids.has(id));
}

// ---------- selection and the info panel (shared by the site and the artifact) ----------
export const HINTS = {
  rover: 'Front at the top. Grey is the frame, tan the lower deck, dashed blue the motors hanging underneath. Open “Inside the box” to see every terminal.',
  box: 'Front at the top, the way you see it with the lid off. Wire colours show what each wire carries, not the insulation colour. Use 2× or 3× to read the pin labels.',
  first: 'First build: no encoder wires and no perfboard. A breadboard holds the PWM pull-downs and the battery divider. The firmware drives without encoders as it ships; add them before stage 9.',
  side: 'How the layers stack: wheel, rail, lower deck, box, tray, standoffs, boards, then the cargo deck above. Cables dip below each gland before going in.',
};

export function highlight(svg, sel) {
  if (!svg) return;
  svg.classList.toggle('sel', !!sel);
  const comps = new Set();
  if (sel && sel.t === 'c') comps.add(sel.id);
  const k = sel && sel.t === 'k' && CIRCUITS.find(x => x.id === sel.id);
  if (k) k.c.forEach(c => comps.add(c));
  svg.querySelectorAll('.w').forEach(g => {
    const cs = g.dataset.cs.split(' ');
    const on = !!sel && (k ? k.w.includes(g.dataset.w) : sel.t === 'c' ? cs.includes(sel.id) : g.dataset.w === sel.id);
    g.classList.toggle('on', on);
    if (on) cs.forEach(c => comps.add(c));
  });
  svg.querySelectorAll('.c').forEach(g => g.classList.toggle('on', comps.has(g.dataset.c)));
}

// How each wire end is connected, from the kind of part it lands on.
const cap = t => t ? t[0].toUpperCase() + t.slice(1) : '–';
export function howEnd(p, far) {
  const comp = compOf(p), pin = p.split('.')[1];
  if (comp === 'swb' || comp === 'motb' || comp === 'gndb') return 'WAGO lever: strip 11 mm, push in, close the lever';
  if (comp === 'mdd1' || comp === 'mdd2') return /^(VB|M)/.test(pin) ? 'screw terminal, with a crimped ferrule' : 'female jumper (Dupont) on the header pin';
  if (comp === 'esp') return 'breakout screw terminal (ferrule on stranded wire)';
  if (comp === 'buck12' || comp === 'buck5') return 'soldered to the pad (or its screw terminal, if it has one)';
  if (comp === 'rly') return pin === '30' || pin === '87' ? 'the relay socket’s own lead, straight in' : 'solder splice to the socket lead, heat-shrink';
  if (comp === 'fuse2') return pin === 'in' ? 'soldered to the fuse-holder lead, heat-shrink' : 'both buck wires soldered onto the fuse-holder lead, heat-shrink';
  if (comp === 'perf') return /^(FL|RL|FR|RR)[+\-ab]$/.test(pin) ? 'perfboard screw terminal' : 'soldered to the perfboard';
  if (comp === 'bb') return 'pushed into the breadboard (solid wire or jumper pin)';
  if (comp[0] === 'g') {
    if (far && far[0] === 'm') return 'motor wire, extended by soldering outside the box (heat-shrink), through the gland';
    if (far === 'msw') return 'ring or spade terminal on the master switch, through the gland';
    if (far === 'adapter') return 'XT60 at the adapter, through the gland';
    if (far === 'estop') return 'screw terminal on the e-stop contact (ferrule), through the gland';
  }
  return '';
}
const row = (id, k, here, there, wire, note, how) =>
  `<tr class="k-${k}"><td><i></i>${esc(id)}</td><td>${here ? esc(here) + ' → ' : ''}${esc(there)}<div class="note">${esc(wire)}${note ? ' · ' + esc(note) : ''}</div>${how ? `<div class="how">${how}</div>` : ''}</td></tr>`;
const how2 = (l1, t1, l2, t2) => `<b>${l1}:</b> ${esc(cap(t1))}. <b>${l2}:</b> ${esc(cap(t2))}.`;

export function panelHTML(sel, ver, guide) {
  if (!sel) return `<h3>Tap a part or a wire</h3><p class="empty">New to this? Start with <button class="linkish" data-k="power">circuit 1: battery to SW+</button> and follow the circuits one by one.</p><p class="empty">Its details show here: where it sits, what it does, and every wire that touches it, with the wire IDs from the wiring table and how each end is connected (WAGO lever, screw terminal, solder, XT60, jumper…).</p><p class="empty">Or pick a part from the list below the drawing.</p>`;
  const WS = wiresFor(ver);
  let h = '';
  if (sel.t === 'k') {
    const i = CIRCUITS.findIndex(x => x.id === sel.id), k = CIRCUITS[i];
    if (!k) return '';
    h += `<span class="where">Circuit ${i + 1} of ${CIRCUITS.length}</span><h3>${esc(k.t)}</h3><p>${esc(k.what)}</p>`;
    if (k.only && k.only !== ver) h += `<p class="note">Not in this version: switch to “${esc(VERSIONS[k.only])}” to see it.</p>`;
    const have = new Set(circuitWires(k, ver).concat(k.c.includes('diode') ? ['C4'] : []));
    h += `<ol class="steps">${k.steps.map(([id, t]) => `<li class="${have.has(id) ? '' : 'off'}"><b>${esc(id)}</b> ${esc(t)}</li>`).join('')}</ol>`;
    h += `<p><b>Why:</b> ${esc(k.why)}</p><p><b>Check:</b> ${esc(k.check)}</p>`;
    h += `<div class="tour-nav">${i > 0 ? `<button data-k="${CIRCUITS[i - 1].id}">← ${esc(CIRCUITS[i - 1].t)}</button>` : '<span></span>'}${i < CIRCUITS.length - 1 ? `<button data-k="${CIRCUITS[i + 1].id}">${esc(CIRCUITS[i + 1].t)} →</button>` : ''}</div>`;
    return h + `<button class="clear" data-clear="1">Clear selection</button>`;
  }
  if (sel.t === 'c') {
    const c = C[sel.id];
    if (!c) return '';
    h += `<h3>${esc(c.n)}</h3><span class="where">${esc(c.at)}</span><p>${esc(c.d)}</p>`;
    if (CV[sel.id]) h += `<p class="volt"><b>Voltages:</b> ${esc(CV[sel.id])}</p>`;
    if (sel.id === 'bb' || sel.id === 'perf') h += `<div class="why">${boardPartsHTML(sel.id === 'bb' ? 'breadboard' : 'perfboard', ver === 'final')}</div>`;
    if (c.only && c.only !== ver) h += `<p class="note">Not used in this version: switch to “${esc(VERSIONS[c.only])}”.</p>`;
    if (c.part) h += `<p><a href="${guide}${c.part}">What is it? (parts guide)</a></p>`;
    const rows = [];
    for (const r of R.filter(r => r[2].includes(sel.id))) rows.push(row(r[0], r[1], '', r[2].filter(x => x !== sel.id).map(x => C[x].n).join(', '), r[4], r[5], '<b>How:</b> ' + esc(r[6])));
    for (const w of WS.filter(w => [compOf(w[2]), compOf(w[3]), w[7]].includes(sel.id))) {
      const [id, k, a, b, , wire, note, far] = w;
      let here = '', there, hw;
      if (sel.id === far) { const g = compOf(a)[0] === 'g' ? a : b, o = g === a ? b : a; there = pinLabel(o); hw = how2('This end', howEnd(g, far), 'Box end', howEnd(o)); }
      else if (compOf(a) === sel.id) { here = pinMap[a].lab; there = pinLabel(b) + (far && compOf(b).startsWith('g') ? ' → ' + C[far].n : ''); hw = how2('Here', howEnd(a, far), 'Other end', howEnd(b, far)); }
      else { here = pinMap[b].lab; there = pinLabel(a) + (far ? ' (from ' + C[far].n + ')' : ''); hw = how2('Here', howEnd(b, far), 'Other end', howEnd(a, far)); }
      rows.push(row(id, k, here, there, wire, note, hw));
    }
    if (sel.id === 'diode') rows.push(row('C4', 'ctl', '', 'Across relay pins 86 (stripe) and 85', '–', 'Fit it at the relay socket.', '<b>How:</b> soldered across the 86 and 85 socket leads, with heat-shrink over it.'));
    if (ver === 'first' && (MOTORS[sel.id] || Object.values(MOTORS).includes(sel.id))) rows.push(row('E', 'enc', '', 'Encoder wires (blue, black, yellow, green): not used in the first build', 'Fold them back and tape the ends', 'They connect to the perfboard in the final build.', '<b>How:</b> taped back, not connected.'));
    if (rows.length) h += `<table><tbody>${rows.join('')}</tbody></table>`;
  } else {
    const segs = WS.filter(w => w[0] === sel.id), rs = R.filter(r => r[0] === sel.id);
    const first = segs[0] || rs[0];
    if (!first) return '';
    h += `<h3>Wire ${esc(sel.id)}</h3><span class="where">${esc(K[first[1]])}</span>`;
    h += whyHTML(sel.id) + voltHTML(segs.map(w => w[1]).concat(rs.map(r => r[1])));
    const rows = rs.map(r => row(r[0], r[1], '', r[2].map(x => C[x].n).join(' → '), r[4], r[5], '<b>How:</b> ' + esc(r[6])))
      .concat(segs.map(w => row(w[0], w[1], pinLabel(w[2]), pinLabel(w[3]), w[5], w[6], how2('From', howEnd(w[2], w[7]), 'To', howEnd(w[3], w[7])))));
    h += `<table><tbody>${rows.join('')}</tbody></table>`;
  }
  return h + `<button class="clear" data-clear="1">Clear selection</button>`;
}
