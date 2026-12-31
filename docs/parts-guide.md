---
title: What's this part?
sidebar_label: What's this part?
description: A plain-language guide to every JellyRover V1 part, what it does on the rover, where it's used, and what to watch out for.
---

# What's this part?

A quick reference to every part on the [shopping list](./shopping.mdx): what it is, what it does on JellyRover, and which stage uses it. The words in **bold** that come up again and again (coil, PWM, pull-up…) are explained at the end, in [Words you'll meet](#words-youll-meet).

## The brains

### ESP32 board {/* #esp */}

**What it is:** a small computer on a board, about the size of a stick of gum, with Wi-Fi built in. You program it from the Arduino IDE over USB.

**On JellyRover:** it runs the firmware. It makes the JellyRover Wi-Fi network, serves the joystick page to the phone, tells the motor drivers what to do, counts the encoder pulses and watches the battery.

**Used in:** stages 0, 5, 7 onward. **Watch out:** buy WROOM, not WROVER, because the firmware uses pins that the WROVER keeps for its extra memory. You buy two, so one is a spare.

### Screw-terminal breakout board {/* #brko */}

**What it is:** a carrier board the ESP32 plugs into, with a screw terminal for every pin and mounting holes.

**On JellyRover:** wires screw on firmly instead of being pushed onto pins, and it bolts to the tray. Vibration can't shake a wire loose.

**Used in:** stage 7. **Watch out:** its pin spacing must match your ESP32 (narrow 25.4 mm or wide).

### Perfboard {/* #perf */}

**What it is:** a board full of holes with copper pads, for soldering your own small circuit.

**On JellyRover:** it holds the 8 encoder **pull-ups**, the 4 PWM **pull-downs**, the battery **voltage divider**, and the screw terminals for the encoder wires. See the [perfboard page](./perfboard.mdx).

**Used in:** the final build (stage 7, or before stage 9 if you start with the first build).

### Breadboard and jumper wires {/* #bb */}

**What it is:** a plastic board with spring clips inside, so you can push wires and parts in without soldering. Jumpers are short wires with pins on the ends.

**On JellyRover:** the stage 5 bench test, and in the first build it replaces the perfboard: it holds the 4 PWM pull-downs and the battery divider. See the [breadboard page](./breadboard.mdx).

**Used in:** stage 5, and stage 7 in the first build.

### Solid-core hookup wire {/* #solid */}

**What it is:** wire with one stiff copper core instead of many fine strands.

**On JellyRover:** first build only. A solid end pushes cleanly into a breadboard hole; stranded wire frays and doesn't hold. Use it from the ESP32 breakout's screw terminals to the breadboard.

**Used in:** stage 7, first build.

### Resistor kit, screw terminals and capacitors {/* #res */}

**What it is:** a **resistor** limits how much current flows. Its value is in ohms (Ω): 10k = 10 000 Ω. A **capacitor** stores a tiny charge and smooths out fast wiggles. Screw terminals let you clamp a wire onto a board.

**On JellyRover:** 10k resistors are the pull-ups and pull-downs. 100k and 15k make the battery divider. A 0.1 µF capacitor steadies the battery reading.

**Used in:** stage 7.

## Motors and wheels

### Gear motor with encoder (JGB37-3530) {/* #mot */}

**What it is:** a small DC motor with a gearbox on the front, which trades speed for strength, and an **encoder** on the back that counts how far the shaft has turned.

**On JellyRover:** one per wheel. 24 V and 107 RPM, so on the 20 V battery it turns about 85 RPM with plenty of push for grass and cargo. The encoder gives about 2464 counts per wheel turn, which is how the firmware knows each wheel's speed.

**Used in:** stages 5, 6, 7. **Watch out:** pick 24 V, 107 RPM and "with encoder" on the listing. The encoder runs on 3.3 V, not 5 V.

### Motor bracket {/* #brk */}

**What it is:** an L-shaped metal bracket that holds a 37 mm motor.

**On JellyRover:** bolts each motor under a side rail.

**Used in:** stage 6.

### Wheel with hex coupler {/* #whl */}

**What it is:** a 130 mm wheel, plus a brass coupler that clamps onto the motor's 6 mm D-shaped shaft with grub screws.

**On JellyRover:** the wheel sits right on the motor shaft. The coupler goes tight against the bracket to keep the load on the shaft small.

**Used in:** stage 6. **Watch out:** choose the 6 mm bore, and check whether the price is per wheel or per pair.

### Motor driver (Cytron MDD10A) {/* #drv */}

**What it is:** the ESP32's pins can only give a tiny current at 3.3 V, far too weak to run a motor. A motor driver is the muscle: it takes a small signal from the ESP32 and switches the big battery current to the motor.

**On JellyRover:** two drivers, two motors each. For each motor the ESP32 sends a **PWM** signal (how fast) and a **DIR** signal (which way).

**Used in:** stages 4, 5, 7. **Watch out:** it has **no reverse-polarity protection**. Swapping + and − on its power terminals destroys it, which is why stage 4 says to check twice.

## Power and safety

### DeWalt 20V battery adapter {/* #dwa */}

**What it is:** a plastic dock that a DeWalt 20V MAX tool battery clicks into, with two wires coming out.

**On JellyRover:** it turns your tool battery into the rover's power supply, about 18–20 V.

**Used in:** stages 3, 4.

### Fuses and fuse holders {/* #fuse */}

**What it is:** a fuse is a thin strip of metal that melts and breaks the circuit if too much current flows. It's a deliberate weak point that fails before your wires catch fire.

**On JellyRover:** a **10 A** fuse right at the battery protects everything. A **2 A** fuse protects the two buck converters.

**Used in:** stage 4. **Watch out:** the 10 A holder goes within 10 cm of the adapter. A short anywhere after it then blows the fuse instead of melting a wire.

### Master switch {/* #msw */}

**What it is:** a big on/off switch rated for high current.

**On JellyRover:** it switches the whole rover on and off. Everything after it is the **SW+** ("switched plus") side.

**Used in:** stages 3, 4.

### Relay (40 A, 12 V coil) {/* #rly */}

**What it is:** a switch worked by electricity instead of a finger. Inside, a small **coil** becomes a magnet when current flows through it, and pulls a heavy contact closed. A small current (the coil) controls a big current (the contacts).

**On JellyRover:** the motor power goes through the relay contacts (pin 30 in, pin 87 out to the **MOT+** bus). The coil (pins 85 and 86) is fed through the e-stop. Press the e-stop and the coil loses power, the contacts spring open, and the motors lose power, whatever the ESP32 is doing.

**Used in:** stage 4.

### Diode (1N4007) {/* #diode */}

**What it is:** a one-way valve for current. The stripe marks the end current flows out of.

**On JellyRover:** it sits across the relay coil. When the coil switches off, it kicks back a voltage spike, and the diode soaks it up so nothing else gets damaged. This is called a **flyback diode**.

**Used in:** stage 4. **Watch out:** the stripe goes to pin 86, the + side. Backwards, it shorts the 12 V buck.

### Emergency stop button (NC) {/* #es */}

**What it is:** a big red mushroom button. You slap it to stop, and twist it to release. **NC** means normally closed: the contact is closed (current flows) until you press it.

**On JellyRover:** it's in the relay coil's wire, so pressing it cuts the motors instantly. It's NC on purpose: if its wire ever breaks, the motors stop too.

**Used in:** stages 3, 4, 10.

### Buck converters (LM2596) {/* #bk */}

**What it is:** a small board that turns a higher voltage into a lower one efficiently. A brass screw on it sets the output.

**On JellyRover:** one makes **12 V** for the relay coil, one makes **5.1 V** for the ESP32, and the third is a spare.

**Used in:** stages 4, 7. **Watch out:** set the voltage with a multimeter *before* connecting anything to its output.

### WAGO lever connectors {/* #wago */}

**What it is:** a little block with levers: lift a lever, push a wire in, close it. Every wire in the same block is connected.

**On JellyRover:** three of them are the **buses**, the shared connection points: SW+, MOT+ and GND.

**Used in:** stage 4.

### XT60 connectors {/* #xt */}

**What it is:** a yellow plug and socket made for high current. It only fits one way round.

**On JellyRover:** between the battery adapter and the rover, so you can unplug the whole power system in one move.

**Used in:** stage 4.

### M3 nylon standoffs {/* #stand */}

**What it is:** small plastic posts with threads, used to hold a circuit board up off a surface.

**On JellyRover:** they lift the drivers, bucks and breakout off the tray. Nylon doesn't conduct, so no board can short against a screw.

**Used in:** stages 4, 7.

## Wires and connections

### 14 AWG silicone wire {/* #w14 */}

**What it is:** thick, flexible wire. **AWG** is the wire size: the *smaller* the number, the *thicker* the wire.

**On JellyRover:** everything that carries motor current: battery, fuse, switch, relay, buses, drivers.

**Used in:** stage 4.

### 18 and 22 AWG silicone wire {/* #w18 */}

**What it is:** thinner wire for small currents.

**On JellyRover:** 18 AWG for the bucks and motor extensions, 22 AWG for signals (PWM, DIR, encoders, e-stop).

**Used in:** stages 4, 7.

### Ferrules and crimper {/* #fer */}

**What it is:** a ferrule is a small metal tube you crimp (squeeze) onto the end of a stranded wire.

**On JellyRover:** every wire end that goes into a screw terminal gets one, so no loose strands can poke out and touch the next terminal.

**Used in:** stages 4, 7.

### Heat-shrink, zip ties, Velcro {/* #hs */}

**What it is:** heat-shrink is a plastic sleeve that shrinks tight around a joint when heated. Zip ties and Velcro hold cables in place.

**On JellyRover:** insulates solder joints and keeps cables tidy and away from wheels.

### Blue thread-locker {/* #tl */}

**What it is:** a liquid glue for screw threads. Blue (medium) holds against vibration but can still be undone with a normal tool.

**On JellyRover:** a drop on each coupler grub screw, so the wheels don't work loose.

**Used in:** stage 6.

## Frame

### 2020 aluminum extrusion {/* #ext */}

**What it is:** aluminum bar, 20 × 20 mm, with a T-shaped slot on each side. You can bolt things anywhere along a slot.

**On JellyRover:** the frame: 2 side rails, 4 cross members, 4 posts and 2 upper bars, cut from 4 long bars.

**Used in:** stages 1, 2.

### Drop-in T-nuts (M5) {/* #tn */}

**What it is:** a nut shaped to sit inside the extrusion's slot, so a screw from outside can clamp onto it.

**On JellyRover:** about 76 of them hold every bracket, the motors and the decks.

**Used in:** stages 2, 3, 6.

### Corner brackets {/* #lb */}

**What it is:** small cast L-brackets that join two pieces of extrusion at 90°.

**On JellyRover:** 28 of them make the frame joints.

**Used in:** stage 2.

### M5 button-head screws and washers {/* #m5 */}

**What it is:** screws with a low, rounded head, M5 = 5 mm thread.

**On JellyRover:** they go into the T-nuts: 8 mm long for brackets, 10 mm for motor brackets, 16 mm for the decks.

**Used in:** stages 2, 3, 6.

### Plywood panel {/* #deck */}

**What it is:** 6 mm plywood sheet.

**On JellyRover:** the lower deck **D1** (everything is screwed to it), the cargo deck **D2** on top, and the tray inside the box.

**Used in:** stages 1, 3, 4.

### Wood screws {/* #wood */}

**What it is:** small #6 × ½" pan-head screws.

**On JellyRover:** fix the box, adapter, master switch and e-stop box to the plywood.

**Used in:** stage 3.

## The electronics box

### IP65 junction box {/* #enc */}

**What it is:** a sealed plastic box. **IP65** means dust can't get in and splashing water can't either.

**On JellyRover:** all the electronics live inside, on the tray. Plastic, not metal, so the Wi-Fi signal gets out.

**Used in:** stages 3, 4, 7.

### Cable glands {/* #gl */}

**What it is:** a plastic fitting with a rubber seal that grips a cable where it goes through a wall of the box.

**On JellyRover:** every cable enters the box through one: the main power through the PG9, and the e-stop and motor cables through the PG7s. They keep the box sealed.

**Watch out:** a gland seals around one round cable, not a bundle of loose wires. Wrap the motor wires and the battery wires in adhesive heat-shrink where they pass through: see [waterproofing](./wiring.mdx#waterproofing).

**Used in:** stages 3, 4.

### Waterproofing supplies {/* #wp */}

**What it is:** glue-lined (dual-wall) heat-shrink, whose glue melts and seals as it shrinks; conformal coating, a clear spray that protects a circuit board from moisture; clear silicone; and dielectric grease, which keeps water out of plugs.

**On JellyRover:** the heat-shrink turns each bundle of loose wires into one round cable the gland can seal. The coating, a large heat-shrink cap and silicone protect the motor encoders. See [waterproofing](./wiring.mdx#waterproofing).

**Used in:** stages 3, 4, 6.

## Optional: V1.5 bearing upgrade

### KFL08 flange bearing {/* #o1 */}

**What it is:** a ball bearing in a two-bolt metal housing, for an 8 mm shaft.

**In V1.5:** it carries the weight of the rover, so the motor shaft only has to turn the wheel.

### 8 mm steel shaft {/* #o2 */}


**In V1.5:** cut in half, it gives each wheel its own short axle running through the bearing.

### Flexible coupling 6 × 8 mm {/* #o3 */}

**What it is:** a short sleeve that joins two shafts and bends a little, so they don't have to line up perfectly.

**In V1.5:** joins the motor's 6 mm shaft to the 8 mm axle.

### 8 mm hex coupler {/* #o4 */}


**In V1.5:** the same kind of coupler as now, with an 8 mm bore, so the wheels fit the new axles.

### Aluminum flat bar {/* #o5 */}


**In V1.5:** cut and drilled into the four plates that hold the bearings.

## Words you'll meet

| Word | What it means |
|---|---|
| **Voltage (V)** | How hard electricity pushes. The battery is about 20 V, the ESP32 runs on 3.3 V. |
| **Current (A)** | How much electricity flows. A motor takes about 0.1 A running free, over 1 A when it's straining. |
| **GND (ground)** | The 0 V return path every circuit shares. All the grounds on JellyRover meet at the GND bus. |
| **SW+ / MOT+** | SW+ is battery + after the master switch. MOT+ is battery + after the relay, which only the motors use. |
| **Bus** | One shared connection point that many wires join, here a WAGO block. |
| **Coil** | Wire wound around a core. With current flowing, it becomes a magnet: that's what pulls a relay closed. |
| **NO / NC** | Normally open / normally closed: what a switch contact does when nobody presses it. The e-stop is NC. |
| **Short circuit** | + touching − with nothing in between. Huge current flows, and a fuse is there to blow. |
| **PWM** | Switching a pin on and off very fast (20 000 times a second here). The longer it's on in each cycle, the faster the motor turns. |
| **Duty** | The share of time PWM is on: 50 % duty is about half speed. |
| **Encoder** | A sensor that pulses as a shaft turns. Two signals (A and B) one step apart tell the direction too: that's called **quadrature**. |
| **Pull-up / pull-down** | A resistor that holds a pin HIGH (pull-up) or LOW (pull-down) when nothing else is driving it, so it never floats. |
| **Voltage divider** | Two resistors that scale a voltage down. 100k and 15k turn the 20 V battery into about 2.5 V, safe for the ESP32 to read. |
| **Flyback** | The voltage spike a coil gives when it's switched off. A flyback diode absorbs it. |
| **Buck converter** | A circuit that lowers a voltage efficiently. |
| **AWG** | Wire size. Smaller number = thicker wire. |
| **IP65** | A sealing rating: dust-tight, and safe from splashes. |
| **3V3 / 5V** | The two low voltages on the ESP32 board: 3.3 V for its pins and sensors, 5 V coming in from the buck. |
