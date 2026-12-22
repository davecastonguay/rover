---
title: How to follow this book
sidebar_label: How to follow
description: How the build stages work, how the simulator and the workshop fit together, and what order to do things in.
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

If a part hasn't arrived, the stage says what you can do without it. The [timeline](./timeline.md) has a week-by-week plan.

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
