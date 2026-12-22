# JellyRover V1 simulator (Wokwi)

> **Following the build book?** Each electronics stage on the website has a
> simulator lesson (stages 0, 4, 5, 7) where you wire the parts yourself, and
> stages 8–9 use the full circuit described here. The lesson files are in
> `sim/lessons/stageN/`: a small sketch, the starting `diagram.json`, and
> `solution.json`. The circuits are made from `diagram.json` by
> `python3 sim/lessons/make-lessons.py` (CI fails if they're out of date).

Run the **real rover firmware** on a virtual ESP32 in your web browser, with the
V1 electronics around it, before the hardware is built. You can drive it with
the keyboard, watch the motors and encoders respond, press the e-stop, drain the
"battery" and check every safety rule.

The simulator uses the same file as the rover, `firmware/v1/JellyRover/JellyRover.ino`.
The few lines that are only for the simulator sit inside `#ifdef WOKWI_SIM`
blocks, and the real rover build leaves them out.

## What's in the circuit

| On screen | Stands in for | What it does |
|---|---|---|
| ESP32 DevKitC | The ESP32 | Runs the firmware |
| 4 **Encoder Motor** chips (FL, RL, FR, RR) | MDD10A channel + JGB37-3530 motor + encoder | Reads PWM and DIR, spins up like a motor, sends encoder pulses back. The little screen shows the wheel and its RPM: **green bar = pushing the rover forward**, orange = backward, **OFF** = no motor power. Each has a **Load** slider (click the chip) to fake grass or a hill. |
| Green **PWM** and blue **DIR** LEDs | The driver signal wires | PWM brightness = speed, DIR on = the motor's "positive" direction. Right-side DIR LEDs are off when going forward, because those motors face the other way. |
| Slide switch + relay module | The mushroom e-stop + 40 A relay | Switch to the **left = released** (relay on, motors powered). **Right = e-stop pressed**: the relay drops and the motors lose power, without the ESP32 knowing, just like the real wiring. |
| Red **MOT+** LED | Motor power after the relay | On = motors have power |
| Potentiometer | The battery and its 100k/15k divider | Turn it to change the "battery" voltage. It starts at about 20 V. Full turn = about 25 V. |
| Arrow, A and Q buttons | Your phone (simulator only) | The keyboard remote, see below |
| Logic analyzer | A logic analyzer | Records the FL and FR PWM, DIR, A and B signals |

What it **can't** simulate: real power (battery sag, current, fuses, the relay
coil voltage), real motor torque, weight and grass. Test those on the bench.

## The keyboard remote

Click once on the circuit (the white area) so it has the keyboard, then:

| Key | Does |
|---|---|
| **A** | Arm. Press again to stop and disarm (like the phone's ARM and STOP) |
| **Arrow keys** | Drive: up forward, down back, left/right spin. Up + right curves. |
| **Q** (hold) | Fake a lost phone signal. The rover must stop within 0.3 s. |

The keyboard remote drives at 50 % speed, like the phone's slider at 50 %.

---

## Option 1: wokwi.com in the browser (free, about 10 minutes)

You need: a computer with Chrome, Edge or Firefox. A free Wokwi account lets you
save the project; without one you can still run it.

1. Download these 5 files from this repo (on GitHub open each file and click
   the **Download raw file** button, top right of the file). Use the branch
   `develop` once this is merged.
   - `sim/web/sketch.ino`
   - `sim/diagram.json`
   - `sim/libraries.txt`
   - `sim/chips/encoder-motor.chip.c`
   - `sim/chips/encoder-motor.chip.json`
2. Go to **https://wokwi.com/projects/new/esp32**. You get an empty ESP32 project
   with a `sketch.ino` and a `diagram.json` tab.
3. Click the small **▾ arrow** to the right of the file tabs, choose
   **Upload file(s)...** and pick these 3 files: `libraries.txt`,
   `encoder-motor.chip.c` and `encoder-motor.chip.json`. They appear as new tabs.
4. The upload doesn't replace the two files that are already there, so paste them:
   open your downloaded `sketch.ino` in a text editor, copy everything, click in
   the **sketch.ino** tab, press **Ctrl+A** (Mac: **Cmd+A**) and paste.
   Do the same for **diagram.json**. The circuit now shows the ESP32 with the four
   motor chips, the LEDs, the relay and the buttons (scroll or zoom out to see it all).
5. Press the green **▶ Start the simulation** button. The first build takes
   a minute or two (free accounts wait in a queue).
6. The **Serial Monitor** opens at the bottom. Wait for
   `Simulator: keyboard remote ready`.
7. Click the circuit, press **A**, then hold the **up arrow**. All four wheel
   screens should show green bars and about +42 RPM.
8. Click **Save** (top left) if you're signed in, so next time you only press ▶.

After you change the firmware, paste the new `sim/web/sketch.ino` again
(step 4, only that file).

### Optional: the real phone page in your browser

The free plan can't reach a web server inside the simulator. With a paid
Wokwi plan that includes the **Private IoT Gateway** (Hobby or higher):

1. Download the gateway from https://github.com/wokwi/wokwigw/releases/latest and
   start it from a terminal with the WebSocket port forwarded:
   `wokwigw --forward 9081:10.13.37.2:81`
2. In the Wokwi editor press **F1** and pick **Enable Private Wokwi IoT Gateway**.
3. Start the simulation, then open **http://localhost:9080** in a new tab
   (Chrome, Edge or Firefox; not Safari). That's the real joystick page: drag
   the knob, ARM, STOP, battery and wheel RPM, exactly as on the iPhone.

---

## Option 2: VS Code (for programming the rover from your computer)

This runs the simulator right next to your code, and the phone page works
without extra steps. Wokwi for VS Code needs a Wokwi licence; check
https://wokwi.com/pricing (at the time of writing, VS Code was in the
"Hobby+" plan).

One-time setup:

1. Install **VS Code** (https://code.visualstudio.com).
2. In VS Code open **Extensions** (the four squares on the left) and install
   **PlatformIO IDE** and **Wokwi Simulator**.
3. Press **F1**, type **Wokwi: Request a new License**, and follow the browser steps.
4. Clone this repo (or download it as a ZIP) and open the **`sim` folder**
   itself in VS Code: **File > Open Folder... > rover/sim**.

Every time:

5. Click the **✓ (PlatformIO: Build)** button in the blue bar at the bottom.
   The first build downloads the ESP32 tools and takes a few minutes. It builds
   `firmware/v1/JellyRover` with `-DWOKWI_SIM`.
6. Press **F1 > Wokwi: Start Simulator**. The circuit opens in a VS Code tab.
7. Keyboard remote: click the circuit, then A, arrows and Q as above.
8. Phone page: open **http://localhost:8180** in your browser. Drag the knob,
   press ARM, and watch the wheel screens in VS Code.
9. When you stop the simulation, the logic analyzer recording is saved as
   `sim/jellyrover.vcd`. Open it with the **Surfer** VS Code extension or PulseView.

Changed the firmware? Build again (step 5) and restart the simulator.

---

## Test checklist (try these with your son)

1. **Disarmed at start**: after boot, the arrows do nothing and all screens show 0.
2. **Arm and drive**: A, then up. All four bars go green. Release: they stop.
3. **Spin**: A, then right arrow. Left wheels green, right wheels orange.
4. **Smooth start**: the RPM climbs over about half a second instead of jumping.
5. **Lost signal**: drive, then hold Q. Within 0.3 s the Serial Monitor says
   `Disarmed: no command for 300 ms` and the wheels stop.
6. **E-stop**: drive, then flip the slide switch to the right. MOT+ goes out,
   the screens show **OFF**, and the ESP32 still thinks it's armed (same as the real
   wiring). Flip it back and the wheels spin again.
7. **Low battery**: turn the pot down until the Serial Monitor `b` command shows
   under 15 V. After 2 s: `Disarmed: battery low`, the LED blinks fast, and A
   refuses to arm.
8. **Bench commands**: type `m 0 0.3` in the Serial Monitor: only FL spins for
   3 s. Then `c` prints the encoder counts.
9. **Encoder counts**: wheel at full speed for one turn gives about 2464 counts,
   like the real motor (`cpr` in `diagram.json`). Set
   `COUNTS_PER_WHEEL_REV = 2464` in the firmware and the RPM readings appear.
10. **Speed control (stage 9)**: with `COUNTS_PER_WHEEL_REV = 2464` and
    `USE_PID = true`, drag a wheel's **Load** slider up while driving. Without PID
    that wheel slows down; with PID it holds its speed better.

## If something looks wrong

- **Lines like `E (231) gpio: gpio_pullup_en ... input-only pad has no internal PU`
  at boot** are harmless: the encoder library asks for pull-ups on pins 34 to 39,
  which don't have any. The real rover has the 10 kΩ pull-ups on the perfboard.
- **The simulation speed (top right) is far below 100 %.** Close other tabs and
  keep the Wokwi tab in front; the browser slows down hidden tabs. Everything
  still works, only slower.
- **Keys do nothing.** Click an empty spot of the circuit first, so it has the keyboard.

## Files

| File | What it is |
|---|---|
| `diagram.json` | The circuit |
| `chips/encoder-motor.chip.c`, `.chip.json` | The fake motor + encoder (Wokwi custom chip) |
| `chips/encoder-motor.chip.wasm` | The same chip, prebuilt for VS Code. Rebuild with `chips/build.sh` |
| `web/sketch.ino` | The firmware with `#define WOKWI_SIM` on top, for wokwi.com. Made by `python3 sim/make-web-sketch.py`; CI fails if it's out of date |
| `libraries.txt` | Libraries for wokwi.com |
| `lessons/` | The build-book lessons: one folder per stage, plus `make-lessons.py` |
| `platformio.ini`, `wokwi.toml` | VS Code build and simulator settings |

## Simulator-only changes in the firmware

Everything inside `#ifdef WOKWI_SIM`:

- Joins Wokwi's virtual Wi-Fi (`Wokwi-GUEST`) instead of making the
  `JellyRover` network, because the simulator can't host its own network.
- Serves the same phone page, but points its WebSocket at the forwarded port
  (8181 or 9081 instead of 81).
- Adds the keyboard remote on spare pins 21, 22, 15, 33, 12 and 0.
