---
title: Roadmap
description: The planned JellyRover versions after V1.
---

# Roadmap

What comes after V1 drives. Each version gets its own build book when you start it, with a "What's new" page explaining the changes.

| Version | Goal | What to add | Approx. CAD |
|---|---|---|--:|
| V1.1 | Precise movement | Drive set distances and angles from encoder counts. Log telemetry to the phone. | $0 |
| V1.5 | Carries more cargo | Bearing upgrade: each wheel moves onto its own 8 mm axle held by a KFL08 flange bearing on an aluminum plate, and a flexible coupling links it to the motor. The bearings carry the weight, and the motors only turn the wheels. Parts are listed in the shopping list as optional. | $45–60 |
| V2 | Sees obstacles | 3 × VL53L1X distance sensors on I²C (GPIO21/22 are kept free for them), front bumper switches, headlights. The rover slows and stops on its own. | $60–80 |
| V2.5 | Better on terrain | 150 mm wheels for more clearance and a little more speed, machined motor plates | $80–150 |
| V3 | Knows its heading | A BNO085 compass and gyro for accurate turns. GPS for outdoor waypoints. | $50–70 |
| V4 | Camera and vision | Raspberry Pi 5 and camera talking to the ESP32 over serial. The ESP32 keeps motor control. | $150–200 |
| V5 | Follows its owner | Person following on the Pi first. iPhone UWB with a Nearby Interaction accessory later. | $0–80 |
| V6–V7 | Voice, arm, modules | Mic and speaker on the Pi, a servo arm on the cargo deck, and a trailer on a rear tow point | varies |
