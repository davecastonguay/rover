---
title: What's new in V1
sidebar_label: What's new
description: The design decisions for this rover version, and what changed from the previous one.
---

# What's new in V1

V1 is the first JellyRover. Each later version of this book starts with this page, listing what changed from the version before it and why.

## Final design decisions

- **Motors:** JGB37-3530, 24 V, 107 RPM, with encoder. That's about 3 times the torque of the JGB37-520, so the rover is slower (about 1.8 km/h) but strong enough to turn on grass with cargo.
- **Wheels:** 130 mm wheels with brass hex couplers for the 6 mm shaft, from one AliExpress listing.
- **Parts:** AliExpress first, with direct product links. Parts needed before AliExpress can deliver come from Amazon.ca or local stores.
- **Build order:** the frame and power system come first, and the motors and wheels go on when AliExpress delivers (about 9–19 Dec).
- **Main fuse:** 10 A, sized for these motors.
- **Shaft load:** V1 mounts each wheel straight on its motor shaft, with the coupler tight to the bracket. The bearing upgrade, which takes the weight off the shafts, is planned as V1.5 with its parts listed.

## History of this edition

| Date | Change |
|---|---|
| 25 Nov 2026 | Final V1 edition: JGB37-3530 107 RPM motors, AliExpress-first parts, stages ordered around delivery dates, 10 A main fuse. Reviewed end to end for consistent numbers, stage references and wiring. |
| 5 Dec 2026 | Moved from the single-page artifact to this website. |
| 25 Dec 2026 | Added the optional [full frame](./frame.mdx#full-frame) upgrade page. The V1 base frame doesn't change. |
| 26 Dec 2026 | Full frame: build the base now, then choose option A (posts set in) or B (real corners, tap and bolt) later. Optional 4 corner holes in stage 2. Stage 6 explains how each motor attaches, with drawings. |
| 27 Dec 2026 | Easier to find the reference pages: a new [All drawings](./drawings.mdx) page with every view in tabs (frame from above and from the side, full frame options, motor mount, bar cuts, wiring), a **Drawings** link and a **Reference** menu at the top, and a reference bar at the top of each reference page. Measurements are in mm and inches throughout. |
| 28 Dec 2026 | The [cut list](./frame.mdx#full-version) has a full version list: the base frame plus the full frame, option A or B, with every bar drawn to scale. |
| 28 Dec 2026 | New [box options](./wiring.mdx#box-options) page: the standard box, or a compact 200 × 150 × 100 mm box with the two motor drivers stacked. Both are drawn to scale. |
| 29 Dec 2026 | Simpler navigation: one menu, the same on every page and on phones. Fewer, longer pages: the new [Frame](./frame.mdx) page has every frame version (V1 base, full frame A and B) from the top, the side and the front, plus the cut list, the motor mount and the full frame upgrade. [Wiring and the box](./wiring.mdx) has the interactive layout, the wiring table and the box options. Troubleshooting is on the [firmware](./firmware.mdx#troubleshooting) page and the timeline on [How to follow](./how-to.md#timeline). Old links still work. |
| 30 Dec 2026 | Battery divider: no 15 kΩ needed. A 10 kΩ and a 5.1 kΩ in series (15.1 kΩ) work the same; the [breadboard](./breadboard.mdx) and [perfboard](./perfboard.mdx) pages say where they go, and the firmware now expects 15.1 kΩ (`DIV_BOTTOM_K`). |
| 30 Dec 2026 | New [waterproofing](./wiring.mdx#waterproofing) section: seal loose wires with adhesive heat-shrink where they pass through the glands, and coat and cap the motor encoders. Pointers in stages 3, 4, 6 and 10, and a waterproofing kit in the shopping list. |
