---
title: V2 plan · Sees obstacles
sidebar_label: V2 plan
description: The decisions already made for JellyRover V2, before its build book is written. Obstacle sensors, bumpers, headlights, and behaviour code you write yourselves.
---

# V2 plan · Sees obstacles

This is a plan, not a build book. It records what was decided on 13 Dec 2026, so that the V2 build book (with its shopping links, stages and drawings) can be written in spring 2027 without starting from scratch. Anything still open is listed at the end.

## Goal

The rover sees what's in front of it and **slows and stops on its own**, while you're still driving it from the phone.

**V2 is done when:**

- Driven at full speed straight at a wall, it slows down and stops 25–35 cm away without touching it.
- With an obstacle close on one side, it refuses to turn into that side.
- A bumper hit stops forward motion, and reversing away still works.
- The phone shows three live distance bars, the bumpers, an **Assist** switch and a **Headlights** button.
- The obstacle logic in `behaviour.ino` was written by the two of you, not copied from the book.

**Stretch goal:** an autonomous **Wander** mode that roams and steers around obstacles by itself. It uses the same sensors and the same `behaviour.ino`.

## When and what first

| Step | What | Why first |
|---|---|---|
| V1 | Rehearse each stage in the simulator, then build, drive and tune. Each stage's "Read the code" part explains the firmware. | You learn the code you'll be adding to. |
| V1.1 | Firmware only: split into tabs, write `behaviour.ino` for the first time (drive 1 m, turn 90°, log telemetry). | Wheel speed and distance are measurable, which V2's slow-down needs. And V1.1 is a small, safe first program. |
| V2 | Spring 2027. Order from AliExpress first, with enough lead time that no Amazon fallback is needed. | |

V1.5 (the bearing upgrade) is a separate mechanical track. Do it whenever suits you, before or after V2.

## Hardware

| Part | Qty | Approx. CAD | Notes |
|---|--:|--:|---|
| VL53L1X distance sensor breakout (3.3 V, onboard regulator) | 4 | 24 | 3 + 1 spare. Range up to ~4 m indoors, less in bright sun. |
| TCA9548A I²C multiplexer breakout | 1 | 3 | One channel per sensor, because all VL53L1X start at the same address (0x29) |
| Lever microswitch, NC contact | 2 | 3 | Left and right behind the bumper bar |
| 12 V LED pod lights | 2 | 15 | Powered from the existing 12 V buck |
| Logic-level N-MOSFET (IRLZ44N or similar), 100 Ω and 10 kΩ resistors | 1 | 3 | Switches the headlights |
| 4-core shielded cable, 2 m | 1 | 8 | I²C from the box to the front sensors |
| Aluminum angle and plywood offcuts | – | 10 | Sensor brackets, bumper bar, small rain hood |
| **Total** | | **≈ 66** | Within the $60–80 budget |

No 3D printer is assumed. The brackets are plywood and aluminum angle, cut and drilled by hand, like V1.

### Sensor layout

Three sensors on the **front** 2020 cross member, about 12 cm off the ground, mounted **level**, facing 0° (center) and ±45° (left and right). A small plywood hood over them keeps the rain off, since they sit outside the IP65 box.

The rear has no sensors, so **reverse speed is capped at 30%**. A rear sensor can come in V2.5 if reversing turns out to be a problem.

### Bumper

A plywood bar across the front, on two lever microswitches. The switches are wired **normally closed** to GND, so a broken wire reads as a hit (fail-safe), and each gets a 10 kΩ pull-up and 0.1 µF to GND on the perfboard, because the cable is long.

The bumpers are **sensors, not an emergency stop**. A hit blocks forward motion in software, and you can still reverse away. The mushroom e-stop stays the independent hard stop and is not changed.

## ESP32 pins

V1 uses 18 GPIOs on the ESP32-WROOM-32. V2 uses the last free ones:

| GPIO | V2 use | Notes |
|---|---|---|
| 21 / 22 | I²C SDA / SCL → TCA9548A | Kept free in V1 for this. 100 kHz with 4.7 kΩ pull-ups to 3V3. |
| 33 | Left bumper | |
| 15 | Right bumper | A boot-strap pin, but harmless: if it reads low at power-on, the ESP32 only hides its boot messages. |
| 12 | Headlight MOSFET gate (through 100 Ω) | Boot-strap pin that **must be low at power-on**. The 10 kΩ gate pull-down to GND holds it low. Don't leave it out. |

After V2 the ESP32 has **no free general-purpose pins** left. GPIO0 is the boot button, and 1/3 are the USB serial port. Everything added later goes on the I²C bus, which can hold many devices. See the [roadmap](./roadmap.md).

| I²C address | Device | When |
|---|---|---|
| 0x70 | TCA9548A mux | V2 |
| 0x29 (behind mux channels 0–2) | VL53L1X left, center, right | V2 |
| 0x4A | BNO085 compass and gyro | V3 |
| 0x42 | u-blox GPS, I²C mode | V3 |

## Firmware

Starts from the V1.1 firmware, which is already split into tabs:

| Tab | Who edits it | What's in it |
|---|---|---|
| `JellyRover.ino` | the book | Settings, pins, `setup()`, `loop()` |
| `motors`, `web`, `safety` tabs | the book | The V1 core: drivers, encoders, PID, Wi-Fi, phone page, every safety rule |
| `sensors.ino` | the book | Reads the 3 sensors through the mux, without blocking the loop, plus the bumpers |
| `behaviour.ino` | **you** | The obstacle logic |

The core gives `behaviour.ino` the three distances, the bumpers, and the joystick, and takes back an adjusted joystick. Something like:

```cpp
// behaviour.ino: your file. The core calls this 50 times a second
// when Assist is ON, between reading the joystick and mixing the wheels.
// dist[0..2] = left, center, right in mm (-1 = nothing seen).
// bumpL, bumpR = true while that bumper is pressed.
void applyAssist(float &x, float &y, const int dist[3], bool bumpL, bool bumpR) {
  // Your code: slow y down near obstacles, stop it at 30 cm,
  // block x toward a close side, stop forward motion on a bumper hit.
}
```

**Starting values, to tune as an exercise:**

| Setting | Start at |
|---|---|
| Forward speed limit begins to drop | 1.2 m (center sensor) |
| Forward speed limit reaches zero | 30 cm |
| Side sensor blocks turning toward it | under 30 cm |
| Reverse speed cap | 30% |

At about 0.5 m/s top speed, the rover takes about 10 cm to stop, so 30 cm leaves room.

**Phone page additions:** three distance bars (green, amber, red), a bumper-hit indicator, an **Assist ON/OFF** switch and a **Headlights** button. Assist turns back **ON every time you ARM**, and the page shows a warning while it's off. You'll need it off on tall grass, where the sensors can see the ground as an obstacle.

## Still open

These are decided when the V2 build book is written:

- **Wander mode:** how it chooses a direction, and how you start and stop it from the phone.
- **Outdoor range:** VL53L1X range drops in bright sunlight. Test one sensor outdoors during V1.1 to see whether 1.2 m still works.
- **Sensor library:** Pololu VL53L1X (simple) is the first choice. Check that it works with Arduino-ESP32 3.x.
- **Simulator:** the V1 simulator's keyboard remote ([stage 8](./stages/08-first-drive.mdx)) uses GPIO21, 22, 15, 33, 12 and 0, which are exactly the pins V2 needs. That's fine on the real rover (simulator-only code), but a V2 simulator needs those keys moved, for example to the I²C bus, or driven from the serial port.
- **Exact parts and links:** chosen in spring 2027 from what AliExpress has then.
