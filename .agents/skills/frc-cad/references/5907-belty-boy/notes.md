# Team 5907, "belty boy", belt in tube elevator

## Source

- Model: https://cad.onshape.com/documents/25b774070d90262047d38585, tabs "P-0300" and "A-0300" (detailed), "Master Sketches and Block CAD" and "Block CAD Assembly".
- Read on 2026-12-26. The user gave it as the elevator to copy.

## How it works

- Two stages, continuous. A belt and a motor on each side, mirrored.
- Path of a belt: motor pulley, idler in the bottom tube, up inside the fixed upright, over its top idler, down the gap to stage 1, under the stage's bottom idler, up inside the stage's upright, over its top idler, down the gap to the carriage. Back from the carriage, past an idler, to the motor pulley.
- Both ends are clamped on the carriage, so the belt is no closed loop.
- The two 36 tooth gears stand 1.8 in apart, which is their pitch diameter. They mesh, so both sides move together.

## Sizes

Origin at the middle of the bottom tube, x across, y to the back, z up. Inches.

| Item | Size |
| --- | --- |
| Travel | stage 1: 33. Carriage: 26.25 more |
| Gap between stages | 1/4 each side, and the belt runs in it |
| Bottom tube | 2 x 2, 30 long, open in the middle 7 for the gearbox |
| Fixed uprights | 1 x 2, x 7.5 to 8.5, z 1 to 40 |
| Stage 1 | uprights x 6.25 to 7.25, z 2 to 41. Cross tubes 1 x 2 at z 1 to 2 and 40 to 41 |
| Carriage | 12 wide, z 2 to 14, 1 x 2 tubes |
| Drive | Kraken X44, 12T pinion size, 36T gear: 3:1. 24T, 5 mm pulley, 15 mm belt |
| Gearbox plates | 10 x 2 x 1/4, on both faces of the bottom tube |
| Gearbox spacers | 3/8 across, 1/16 from the outside of the gears |
| Idlers | 3/4 across, 1 wide |
| Gussets | 1/4 on the frame and stage 1, 1/8 on the carriage |
| Top of the frame | a U-shaped plate and a back plate 4 behind the uprights, so the stages pass in front |
| Back plate | a strip z 39.25 to 41, with a tab down to 38 only for the cable chain, 1.8 wide at its end |
| Hard stop of stage 1 | ears on the idler plates: stage 1's to x 7.47, top at z 4.55. The frame's from x 7.28, bottom at z 37.45. They meet after 32.9 |

## What the block showed

- At 26.25 of travel the carriage's top tube runs 1/4 into stage 1's top tube.
- The idler next to the motor pulley, and the belt, need a slot through stage 1's bottom tube.

## Our open top version

The same elevator with crossbars behind the uprights. It passed every check.

| Part | Size, closed |
| --- | --- |
| Frame's uprights | 1 x 2, x 7.5 to 8.5, z 1 to 37.625, on a 2 x 2 bottom tube |
| Stage 1's uprights | 1 x 2, x 6.25 to 7.25, z 2 to 41 |
| Carriage | 12 wide, z 2 to 14, 1 x 2 tubes |
| Crossbars | y 1.875 to 2.875. Frame's z 37.625 to 38.625, stage 1's z 40 to 41 |
| Flat plates | z 38.625 to 38.875, and 41 to 41.25 |
| Side plates | frame's x 8.5 to 8.75, 4 tall. Stage 1's x 7.25 to 7.5, 2.25 tall |
| Cable chain | links 1.55 x 0.77, 1.75 radius outside the bend, 1/8 in front of the rollers, 3.3 in front of the origin at most, down to z 7 |
| Travel | stage 1 30.625, carriage 26.75 more |
