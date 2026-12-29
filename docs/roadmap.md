---
title: Roadmap
description: Every planned JellyRover version after V1, with its features, new hardware, what you'll learn, cost and the ESP32 pins it uses.
---

# Roadmap

Where JellyRover goes after V1. Each version gets its own build book when you start it, with a "What's new" page explaining the changes. The [evolution page](/evolution) shows the versions that are finished.

<div className="jr-legend">
<span className="jr-status building">building</span> now ·
<span className="jr-status next">next</span> planned in detail ·
<span className="jr-status planned">planned</span> ·
<span className="jr-status idea">idea</span> rough plan, will change
</div>

<div className="jr-cards">

<div className="jr-card">
<div className="head"><span className="jr-status building">building</span><span className="when">Nov 2026 – Jan 2027</span></div>

### V1 · The first rover

Drives from the phone, built for torque.

- **Features:** phone joystick over Wi-Fi, 4-wheel skid steer, encoders with speed control, battery monitor, five ways to stop
- **Hardware:** 2020 frame, 4 × JGB37-3530 motors, 2 × MDD10A, ESP32, DeWalt 20 V, e-stop
- **You'll learn:** wiring power safely, measuring with a multimeter, tuning speed control, rehearsing every electronics stage in the simulator, reading the code at each stage
- **Cost:** ~$600
- **Pins:** 18 GPIO used. Free: 21/22 (kept for I²C), 33, 15, 12

</div>

<div className="jr-card">
<div className="head"><span className="jr-status next">next</span><span className="when">Winter 2027 · firmware only</span></div>

### V1.1 · Precise moves, first code

**The first version where you write code.**

- **Features:** drive an exact distance, turn an exact angle, log telemetry to the phone
- **Hardware:** none
- **You'll learn:** your first program in your own `behaviour.ino` tab: functions, variables, turning encoder counts into centimetres and degrees
- **Cost:** $0
- **Pins:** unchanged. The firmware is split into tabs so the core and safety code stay apart from your code.

</div>

<div className="jr-card">
<div className="head"><span className="jr-status planned">planned</span><span className="when">Any time · mechanical track</span></div>

### V1.5 · Carries more cargo

The bearings carry the weight, and the motors only turn the wheels.

- **Features:** heavier cargo without wearing out the motor shafts
- **Hardware:** each wheel on its own 8 mm axle in a KFL08 flange bearing on an aluminum plate, linked to its motor by a flexible coupling
- **You'll learn:** where the loads go in a machine, measuring and drilling aluminum accurately
- **Cost:** $45–60 (already in the shopping list as optional)
- **Pins:** unchanged

</div>

<div className="jr-card">
<div className="head"><span className="jr-status planned">planned</span><span className="when">Optional · after stage 10 · mechanical track</span></div>

### Full frame · roll cage and big deck

Build the base frame now, then choose later between two full frames that bolt on top: option A (posts set in) or option B (real corners, like the concept picture). [Read about the full frame →](./frame.mdx#full-frame)

- **Features:** protects the electronics in a bump or a roll, a 500 × 400 mm top deck for the camera and arm later, optional carry handles
- **Hardware:** 4 corner posts, 2 top rails and a new top deck (plus 2 top bars for option B), cut from 2 or 3 of the spare extrusion bars
- **You'll learn:** squaring a 3D frame, tapping threads (option B), and why weight matters for a skid-steer robot
- **Cost:** $40–60 (A) or $60–80 (B)
- **Pins:** unchanged

</div>

<div className="jr-card">
<div className="head"><span className="jr-status next">next</span><span className="when">Spring 2027</span></div>

### V2 · Sees obstacles

Slows and stops on its own while you drive. [Read the V2 plan →](./v2-plan.md)

- **Features:** driver assist (slows from 1.2 m, stops at 30 cm, won't turn into a close side), bumpers, headlights, distance bars and Assist switch on the phone. Stretch goal: autonomous wander.
- **Hardware:** 3 × VL53L1X distance sensors through a TCA9548A mux, 2 bumper microswitches, 12 V LED headlights on a MOSFET
- **You'll learn:** I²C, how distance sensors work, writing the obstacle logic yourselves and tuning it
- **Cost:** $60–80
- **Pins:** I²C on 21/22, bumpers on 33/15, headlights on 12. **The ESP32 is now full:** everything after this goes on I²C.

</div>

<div className="jr-card">
<div className="head"><span className="jr-status planned">planned</span><span className="when">After V2</span></div>

### V2.5 · Better on terrain

More clearance over grass and gravel.

- **Features:** more ground clearance, a little more speed, stiffer motor mounts
- **Hardware:** 150 mm wheels, machined motor plates. Maybe a rear distance sensor if reversing blind is a problem.
- **You'll learn:** how wheel size changes speed and the distance per encoder count, and re-tuning the code for it
- **Cost:** $80–150
- **Pins:** unchanged (a rear sensor would use a spare mux channel)

</div>

<div className="jr-card">
<div className="head"><span className="jr-status idea">idea</span><span className="when">After V2.5</span></div>

### V3 · Knows its heading

Turns precisely and finds its way outdoors.

- **Features:** exact turns from a compass, drive to GPS waypoints in the yard or park
- **Hardware:** BNO085 compass and gyro, u-blox M8/M10 GPS **used over I²C** (it has no free UART pins left)
- **You'll learn:** headings and angles, steering toward a target, GPS coordinates and the distance between two points
- **Cost:** $50–70
- **Pins:** none. Both go on the I²C bus (0x4A and 0x42).

</div>

<div className="jr-card">
<div className="head"><span className="jr-status idea">idea</span><span className="when">Later</span></div>

### V4 · Camera and vision

A second, bigger computer that can see.

- **Features:** live camera on the phone, recognizing objects
- **Hardware:** Raspberry Pi 5 and camera, with its own 5 V 5 A buck. The Pi talks to the ESP32 through the ESP32's USB cable, and the ESP32 keeps motor control and every safety rule.
- **You'll learn:** Linux, Python, the basics of computer vision, two computers sharing one robot
- **Cost:** $150–200
- **Pins:** none. It uses the USB serial port.

</div>

<div className="jr-card">
<div className="head"><span className="jr-status idea">idea</span><span className="when">Later</span></div>

### V5 · Follows its owner

- **Features:** follows a person using the camera first. iPhone UWB with a Nearby Interaction accessory later.
- **You'll learn:** tracking something that moves, control loops on what the camera sees
- **Cost:** $0–80
- **Pins:** none (Pi side)

</div>

<div className="jr-card">
<div className="head"><span className="jr-status idea">idea</span><span className="when">Later</span></div>

### V6–V7 · Voice, arm, modules

- **Features:** talk to it, a servo arm on the cargo deck, a trailer on a rear tow point
- **Hardware:** mic and speaker on the Pi, servos through a PCA9685 servo board on I²C
- **You'll learn:** speech, servo arms and angles, designing modules that attach to the rover
- **Cost:** varies
- **Pins:** none (I²C and Pi side)

</div>

</div>

## The ESP32 over time

The ESP32-WROOM-32 has a fixed number of usable pins, and V2 uses the last of them. That's why everything after V2 is chosen to work over I²C, or goes on the Raspberry Pi.

| | V1 | V1.1 | V2 | V3 and later |
|---|---|---|---|---|
| Motors and encoders (16 pins) | ✓ | ✓ | ✓ | ✓ |
| Battery, LED (2 pins) | ✓ | ✓ | ✓ | ✓ |
| I²C bus (21/22) | free | free | sensors | + compass, GPS, servos |
| GPIO33, 15 | free | free | bumpers | bumpers |
| GPIO12 | free | free | headlights | headlights |
| USB serial | bench commands | bench commands | bench commands | + Raspberry Pi link |

## The learning path

| Version | What you learn to do yourselves |
|---|---|
| V1 | Wire it in the simulator, read the code and change settings ([stage 0](./stages/00-get-ready.mdx) onward) |
| V1.1 | Write your first functions: exact moves from encoder counts |
| V2 | Read sensors and write the rover's first decisions |
| V3 | Steer toward a heading and a GPS point |
| V4–V5 | Program a second computer in Python and use a camera |
