# frcdesign.org, learning course, handbook and examples

## Source

- https://www.frcdesign.org/. Pages below are paths on the site.
- Read on 2026-12-25. The user asked to follow its best practices and its advice on master sketches.
- The site is written for people working in Onshape by hand.

## Layout sketches

From `learning-course/stage2`, one page called "layout-sketch" for each project.

- The order is the origin cube, the field elements, the side of the drivebase with bumpers, the box of frame and height limit, then the mechanism.
- A squeezed wheel gets two circles: its size, and its size less the squeeze. The path of the game piece is tangent to the second.
- An elevator starts from its extended side view, because the reach sets it. The front view follows and holds the widths and gaps.
- An intake's stowed place is drawn as its rollers turned about the pivot.
- Every line is fixed by a dimension or constraint before a part is made from it.

## Numbers

| Item | Value | Page |
| --- | --- | --- |
| Structural plate | 1/4 in aluminum, or 1/4 in polycarbonate where it may flex | design-handbook/structure/materials |
| Gusset, bellypan | 1/16 to 1/8 in aluminum | the same |
| Drivebase frame tube | 1/8 in wall | the same |
| Backing for a ball, floor | 1/32 to 1/8 in polycarbonate | the same |
| Belt in FRC | 5 mm pitch, 9 or 15 mm wide | learning-course/stage1/1b/belts |
| Belt distance for easy fitting | 0.02 in less | learning-course/stage2/2c/layout-sketch |
| Chain pitch | #25 is 0.25 in, #35 is 0.375 in. Use an even number of links | learning-course/stage1/1b/chain |
| Sprocket with its chain on | pitch diameter + one pitch across | the same |
| CIM class motor | 2.5 in circle, or 60 mm for the slimmer ones | learning-course/stage1/1b/motors |
| Arm | 30:1 to 200:1 | learning-course/stage1/1b/torque-speed |
| Fastest step up for a wheel | 1 motor turn to 2 | the same |
| Intake pivot | 30:1 to 42:1 | learning-course/stage2/2c/pivot |
| Intake rollers | 1.6:1 from one Kraken | learning-course/stage2/2c/rollers |
| Dead axle of an arm | 7/8 in tube | learning-course/stage2/2b/strength |
| Squeeze on a 7 in foam ball | 0.5 in | learning-course/stage2/2a/layout-sketch |
| Flywheel | 4 in | learning-course/stage2/2a/compression-wrap |

The pivot page calls its own drive 42:1. The steps it lists, 4:1 twice and 12 to 48 teeth, make 64:1.

## Reasons worth keeping

- Rollers should move at twice the robot's top speed or more. A squishy game piece wants a hard roller, and a hard one a soft roller (stage2/2c/intake-golden-rules).
- An arm turns on a dead axle, because the axle then only holds, and the sprocket bolts to the arm (stage2/2b/power-transmission).
- The largest sprocket that fits takes the most slack out of a joint (the same).
- The pivot's shaft can carry the drive for the rollers, which keeps their motor off the arm (stage2/2c/zombie-axles).
- An intake is driven on both sides from one shaft, so that it does not twist (stage2/2c/pivot).
- Shooter sides are tied together by standoffs and to the frame by braces, because wobble costs accuracy (stage2/2a/structure-rigidity).
- Rigging decides where an elevator's motors and cross tube go, so plan it first (stage2/2d/rigging).

## Assemblies

A rigid sub-assembly for each moving body, each fastened to the origin through its origin cube, joined at the top by revolute and slider mates with limits. A cascade elevator gets a linear relation of 1 between its sliders (stage2/2d/assembly).
