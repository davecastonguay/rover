---
title: Troubleshooting
description: Symptoms, likely causes and fixes for JellyRover V1.
---
import RefNav from '@site/src/components/RefNav';

# Troubleshooting

<RefNav />

| Symptom | Likely cause and fix |
|---|---|
| Nothing moves, LED blinking slowly | Not armed. Tap ARM. Or the e-stop is pressed (twist to release), or the relay isn't clicking on (check C1–C3 and the 12 V buck). |
| Upload fails with "Connecting…" | Hold the ESP32's BOOT button while the upload starts. Use a USB cable that carries data (many charging cables don't). On a Mac you may need the CP210x or CH340 USB driver. |
| ESP32 reboots when the motors start | The 5 V supply is dipping. Check the 5 V buck reads 5.1 V under load, check its input fuse and wires, and make sure all grounds go to the one GND bus. |
| One wheel turns backward | Flip `invertMotor` for that wheel, or swap its two motor wires at the driver. |
| A wheel's count goes the wrong way | Flip `invertEncoder` for that wheel. |
| A wheel's count stays at 0 | The encoder isn't powered (blue to 3V3, black to GND), a pull-up is missing, or the yellow/green wire is on the wrong GPIO. |
| Rover drifts to one side | Normal before stage 9. Turn on `USE_PID`. Also check the wheels are square (stage 6). |
| Page won't load on the phone | Make sure the phone is on JellyRover Wi-Fi and not mobile data. Type `http://192.168.4.1` in full. iOS may switch back to home Wi-Fi when it sees no internet, so tell it to stay connected. |
| Stutters and stops at a distance | The Wi-Fi link is dropping, so the 300 ms safety stop triggers. Stay within about 30 m, keep the box lid plastic (not metal), and keep the ESP32's antenna end away from the motor wires. |
| Can't turn in place on grass | Unlikely with the 107 RPM motors. Check the battery is charged and the speed slider is up. Remove cargo and try again. If it's still weak, the 67 RPM version of the same motor has even more torque. |
| A wheel wobbles when it turns | The coupler's grub screws are loose, or the shaft is taking too much load. Re-tighten with thread-locker, keep cargo under 3 kg, and plan the V1.5 bearing upgrade. |
| Battery reading is off | Set `BATT_CAL` = multimeter reading ÷ the reading from `b`. |
| Rover is too slow | Expected: about 1.8 km/h is the trade-off for torque. 150 mm wheels add about 15% speed. Or swap to the 200 RPM version of the motor, which is faster but weaker. |
| Fuse blows | A wheel was jammed or there's a short. Find it before you replace the fuse. Never fit a bigger fuse. |

Found a new problem and its fix? Write it in the [journal](/journal) first, then add a row here for the next version.
