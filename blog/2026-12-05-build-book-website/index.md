---
title: The build book becomes a website
authors: [dave]
tags: [v1, milestone]
---

The JellyRover V1 build book moved from a single page to this website. Everything in it is still here: the shopping list, the cut list, the wiring and the 11 build stages. It also has a few things the single page couldn't do:

- **Progress** across stages, parts and wires, saved per rover version.
- **This journal**, for what actually happens: measurements, problems, fixes and photos.
- **Versions.** When V1 is done, its book gets frozen, and V1.5 starts as a copy we can change.

{/* truncate */}

## How we'll use the journal

After each build session, write a short entry:

- **What we did:** which stage, and how long it took.
- **Numbers we measured:** counts per wheel turn, motor current, battery voltage, RPM, PID values.
- **What went wrong** and how we fixed it.
- **Photos:** drop them in this entry's folder and add them with `![caption](./photo.jpg)`.

When an entry teaches us something the book should say, we update the book for the next version and tag the entry `lessons`.
