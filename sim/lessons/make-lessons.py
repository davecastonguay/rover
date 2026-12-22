#!/usr/bin/env python3
"""Makes the simulator lesson circuits from the full circuit, sim/diagram.json.

For each lesson stage it writes two files in sim/lessons/stageN/:
  diagram.json   the starting circuit: the parts for this stage, with the
                 wiring from earlier lessons already done
  solution.json  the same circuit with this stage's wires added

Run it after changing sim/diagram.json:

    python3 sim/lessons/make-lessons.py

CI fails if the files are out of date (--check).
"""
import copy
import json
import pathlib
import sys

here = pathlib.Path(__file__).resolve().parent
full = json.loads((here.parent / "diagram.json").read_text())
parts = {p["id"]: p for p in full["parts"]}

# The board's own blue LED on GPIO2. Wokwi's DevKitC has none, so the
# lessons add a real LED in its place.
LED2 = {"type": "wokwi-led", "id": "led2", "top": 20, "left": 160,
        "attrs": {"color": "blue", "label": "Board LED (GPIO2)"}}

SERIAL = [["esp:TX", "$serialMonitor:RX", "", []], ["esp:RX", "$serialMonitor:TX", "", []]]


def wires_of(*ids, earlier=()):
    """The full circuit's wires from the given parts to the ESP32, to each
    other, or to parts placed in an earlier lesson."""
    keep = set(ids) | set(earlier) | {"esp"}
    out = []
    for c in full["connections"]:
        ends = [c[0].split(":")[0], c[1].split(":")[0]]
        if all(e in keep for e in ends) and any(e in ids for e in ends):
            out.append(c)
    return out


# What each lesson adds: (parts, wires). Parts come from the full circuit
# unless given as a dict.
STAGE0 = ([LED2], [["led2:A", "esp:2", "blue", []], ["led2:C", "esp:GND.1", "black", []]])
STAGE4 = (["estop", "relay", "ledmot"], wires_of("estop", "relay", "ledmot"))
STAGE5 = (["mfl"], wires_of("mfl", earlier=["relay"]))
# RL's encoder is wired "backwards" inside (reverse = 1), like a real motor
# whose colours don't match the listing. The lesson finds it with the t test.
rl = copy.deepcopy(parts["mrl"])
rl["attrs"]["reverse"] = "1"
STAGE7 = ([rl, "mfr", "mrr", "batt"], wires_of("mrl", "mfr", "mrr", "batt", earlier=["relay"]))

LESSONS = [("stage0", [STAGE0]), ("stage4", [STAGE0, STAGE4]),
           ("stage5", [STAGE0, STAGE4, STAGE5]), ("stage7", [STAGE0, STAGE4, STAGE5, STAGE7])]


def diagram(part_list, wires):
    d = {k: v for k, v in full.items() if k not in ("parts", "connections")}
    d["parts"] = [copy.deepcopy(parts["esp"])] + [
        copy.deepcopy(p if isinstance(p, dict) else parts[p]) for p in part_list]
    d["connections"] = SERIAL + wires
    return json.dumps(d, indent=2) + "\n"


stale = []
for name, steps in LESSONS:
    *earlier, this = steps
    part_list = [p for s in steps for p in s[0]]
    done = [w for s in earlier for w in s[1]]
    files = {"diagram.json": diagram(part_list, done),
             "solution.json": diagram(part_list, done + this[1])}
    for fname, text in files.items():
        path = here / name / fname
        if "--check" in sys.argv:
            if not path.exists() or path.read_text() != text:
                stale.append(str(path.relative_to(here.parent.parent)))
        else:
            path.write_text(text)
            print(f"Wrote {path.relative_to(here.parent.parent)}")

if stale:
    sys.exit("Out of date: " + ", ".join(stale) + ". Run: python3 sim/lessons/make-lessons.py")
if "--check" in sys.argv:
    print("Lesson circuits are up to date")
