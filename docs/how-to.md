---
title: How to follow this book, and timeline
sidebar_label: How to follow
description: How the build stages work, how the simulator and the workshop fit together, what order to do things in, and the week-by-week timeline.
---

# How to follow this book

The build is **11 stages**, from 0 to 10. Do them in order. Every stage page is a recipe with the same parts:

| Part | What it is |
|---|---|
| **You need** | Time, parts and tools for this stage |
| **💻 Try it in the simulator** | Wire it and run the code in your web browser first, where a mistake can't burn anything. Only on stages with electronics. |
| **🔧 Build it** | The real thing, step by step |
| **📖 Read the code** | The part of the firmware this stage uses, with a small change to try |
| **✅ Check** | The test the stage must pass. Tick it, and it counts on the [progress](./progress.mdx) page. |

## Two tracks: simulator and workshop

| Stage | 💻 Simulator | 🔧 Workshop |
|---|---|---|
| [0 · Get ready](./stages/00-get-ready.mdx) | Set up, first sketch | Set up the computer |
| [1 · Cut](./stages/01-cut.mdx), [2 · Frame](./stages/02-frame.mdx), [3 · Decks](./stages/03-decks.mdx) | | ✓ |
| [4 · Power and safety](./stages/04-power-safety.mdx) | E-stop and relay | ✓ |
| [5 · Motor check](./stages/05-motor-check.mdx) | One motor, wiring check | ✓ |
| [6 · Motors and wheels](./stages/06-motors-wheels.mdx) | | ✓ |
| [7 · Electronics](./stages/07-electronics.mdx) | All four wheels, battery | ✓ |
| [8 · First drive](./stages/08-first-drive.mdx) | The real firmware, keyboard driving | ✓ |
| [9 · Speed control](./stages/09-speed-control.mdx) | Tuning with the Load slider | ✓ |
| [10 · Outdoor](./stages/10-outdoor.mdx) | | ✓ |

**The one rule:** do a stage's simulator part before its workshop part. The simulator can run ahead as far as you like. A good rhythm is the simulator on weeknight evenings and the workshop on weekends. By the time you wire something for real, you've already wired and tested it once.

If a part hasn't arrived, the stage says what you can do without it. The [timeline](#timeline) below has a week-by-week plan.

## The code

You don't write the firmware. It arrives finished and tested.

- **Simulator lessons** give you a small ready-made sketch for that stage. You read it, run it, and change the lines marked `TRY IT`. Each one does a bit more than the last.
- **From stage 8**, the simulator runs the real rover firmware.
- **📖 Read the code** shows you the part of the real firmware each stage uses, so by stage 9 you've read all of it.
- In **V1.1** you write your own first program. See the [roadmap](./roadmap.md).

## Before you start

1. Read [What's new in V1](./changes.md) for the final design decisions.
2. Order everything on the [shopping list](./shopping.mdx), ticking items as you go.
3. Work through the [stages](./stages/00-get-ready.mdx) in order. Each one ends with a **Check**: tick it when it passes.
4. Watch your [progress](./progress.mdx), and write what actually happened in the [journal](/journal).

## Timeline {/* #timeline */}

The plan from 21 Dec 2026: nothing built yet, and every part is here except the junction box and the cable glands. Simulator parts go on evenings, workshop stages on days off. The [two tracks](#two-tracks-simulator-and-workshop) above explain why it's split this way.

| When | 💻 Simulator | 🔧 Workshop | Notes |
|---|---|---|---|
| **21–25 Dec** | [Stage 0](./stages/00-get-ready.mdx): set up, first sketch. Lessons [4](./stages/04-power-safety.mdx) and [5](./stages/05-motor-check.mdx). | | Set up the computer too (stage 0). |
| **26–31 Dec** | Lesson [7](./stages/07-electronics.mdx) | [Stage 1](./stages/01-cut.mdx) cut · [2](./stages/02-frame.mdx) frame · [3](./stages/03-decks.mdx) decks | Stage 3 leaves the box's spot free until it arrives. |
| **1–4 Jan** | Lesson [8](./stages/08-first-drive.mdx): drive the full circuit, test every stop | [Stage 4](./stages/04-power-safety.mdx) power on the tray · [5](./stages/05-motor-check.mdx) motor check · [6](./stages/06-motors-wheels.mdx) motors and wheels | Stage 4 is built on the tray, outside the box. It's a rolling chassis after stage 6. |
| **5–9 Jan** (evenings) | Lesson [9](./stages/09-speed-control.mdx): speed control | [Stage 7](./stages/07-electronics.mdx) electronics | The tray can stay on the bench until the box is here. |
| **10–11 Jan** | | [Stage 8](./stages/08-first-drive.mdx) first drive · [9](./stages/09-speed-control.mdx) speed control | |
| **First dry day** | | [Stage 10](./stages/10-outdoor.mdx) outdoor shakedown | |

**When the box and glands arrive:** screw the box down and drill its gland holes (stage 3, steps 4–5), fit the glands, lower the tray in, run the power cables and the e-stop cable through the glands, and redo the no-short check (stage 4, step 4) before the battery goes back in.

<details>
<summary>The original plan (November 2026)</summary>

This was the plan when the parts were ordered, in November 2026. If you'd rather it drive on Christmas morning, do stages 8 and 9 in the 21–23 Dec slot instead of wrapping early.

| When | What | Notes |
|---|---|---|
| **By 26 Nov** | Order everything · Stage 0 | AliExpress first, since it's the slowest. Then Amazon.ca, RobotShop and VEVOR. Install the Arduino IDE and verify the sketch. |
| 25–30 Nov | Stage 1 · Stage 2 | The extrusion and frame hardware arrive: cut everything and build the frame. Buy the plywood, box and fasteners locally. |
| 1–7 Dec | Stage 3 · Stage 4 | Decks and parts layout, then power and safety with full voltage checks. If the AliExpress motors still show "not shipped" on 1 Dec, order them from Abra. |
| **9–16 Dec** | AliExpress arrives · Stage 5 · Stage 6 | Check each motor on the bench, then fit the motors and wheels. It's a rolling chassis. |
| 16–20 Dec | Stage 7 · buffer | Electronics, direction and encoder tests. Catch up on anything that arrived late. |
| **21–24 Dec** | Wrap it | Charged batteries, the cargo deck and e-stop, and a printout of stages 8–10. |
| 26 Dec – 4 Jan | Build together · Stages 8–10 | First drive one evening, speed control over one or two more, outdoors on the first dry day. |

</details>
