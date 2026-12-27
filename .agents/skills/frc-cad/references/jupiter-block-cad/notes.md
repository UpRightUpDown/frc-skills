# Jupiter, master sketch and block in one Part Studio

## Source

- Model: https://cad.onshape.com/documents/a02f23b34edb71193e52ca21, tab "Mastersketch + Block". It is for a made-up game.
- Read on 2026-12-25 with measurements. Its code cannot be read, so how its sketches are tied together is not known.
- The user calls it the one very good model of the set.

## How it is built

- 262 features in this order: origin cube, sketches of the field and limits, a sketch for each mechanism, mate connectors, then the solids and composites.
- Every solid is named for the real part, such as "Pivot Gusset" or "Elevator Tubes". It is the only model of the set that does this throughout.
- One composite for each moving body, `REF-001` to `REF-007`, and one color for each subsystem.
- An Assembly in the same document moves the composites.

## Measured

| Item | Size |
| --- | --- |
| Frame | 25 x 28 in, 2 x 1 in rails, bottom 7/8 in off the floor |
| Bellypan | 3/32 in, under the rails |
| Bumpers | 30 x 33 in outside, from 1/4 to 6 in high |
| A-frame | 1 in wide tubes, with 1/4 in gussets lying flat on them |
| Pivot | 2.5 in outside, 1/16 in wall dead axle, in 2.504 in holes |
| Gap between elevator stages | 1/4 in on each side |
| Elevator stages | each starts 1.25 in past the one before |
| Gear, 62 teeth, 20 DP | cylinder of 3.2 in, the outside diameter, 1/2 in wide |
| Motor | cylinder, 60 mm across and 75 mm long |
| Plates of the hand | 1/4 in |

## Its elevator

Read on 2026-12-26. A folder for each subsystem holds its blocks.

- A bearing block is six plain solids: body, two bearings, two rollers, pin. It is derived from a block version, and so is each motor.
- Gears are cylinders at the outside of their teeth.
- Gearbox plates, spacers of 3/8 to 1/2 in, idlers and crossbars are drawn.

## Detail

Corners of plates are round, with 1/4 in outside radius and 13/16 or 15/16 in around shafts. Gussets, nut strips, idlers and tie rods are drawn. Bolts and pockets are not.

## Still to read

This is the model to copy the most from, and the part that matters most is missing. Read these in the model:

- The dimensions and constraints of each sketch, and which sketches use another sketch's lines.
- Which solids take their size from a sketch, and which from a typed number.
- The mates of the Assembly with their limits, and the gaps between moving bodies.
