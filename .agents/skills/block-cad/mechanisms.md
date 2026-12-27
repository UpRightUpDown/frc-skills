# What decides each mechanism

Read only the section you need. Numbers come from [numbers.md](../frc-cad/references/numbers.md) and the notes named here.

## Intake

- **Order:** game piece path, rollers, then plates round the rollers, then the pivot, then the drives.
- **Bodies:** "Intake Static", fixed to the frame, "Intake", and "Intake Front Roller" when the front roller floats.
- **Pivot place:** as low as the packaging lets it, 10 in above the floor on ours. The arm reaches over the bumper when down and lies inside the frame when up. Draw both, with the bumper. The path of the first roller between them clears the bumper by 1/2 in.
- **Static plates:** they stand on 3/8 in nut strip on the frame rail, and reach on to the mounting holes of the swerve module beside it. That holds them at two places without a tube of their own.
- **Drive of the pivot:** both sides from one shaft across the robot, so that a wide arm does not twist. The last gear or sprocket is on the arm.
- **Drive of the rollers:** motor by the pivot, then belts along one side, on the inner side of the main plate. The band must pass the plates and the other rollers.
- **Structure:** two 1/4 in plates and dead axles between them. Where the front roller floats, a second roller stays fixed at the ends of the main plates.
- **Floating front roller,** after [4414's 2025 intake](../frc-cad/references/4414-2025-intake/notes.md): the front roller gives way when a piece is thick, and stays driven.
  - The front roller sits in plates of its own, wide triangles outside the main plates, 1/16 in from them.
  - They turn on the shaft of the star wheels behind the front roller, so the belt between the two keeps its length.
  - A bolt in a curved slot round that shaft limits the turn, to 25 degrees on ours. The slot is one of the few holes a block shows.

## Arm, shoulder, wrist

- **Order:** the scoring poses, then joint height and arm length together, then the end effector's box, then the drive.
- **Joint height:** solve it for the lowest and the highest place at once. Draw the circle of the farthest corner, game piece included, and keep everything out of it.
- **Bodies:** tower or A-frame with the dead axle, and the arm.
- **Structure:** plates on both sides of the arm hold the axle. The arm needs no plate across its bottom.
- **Drive with a fixed gear,** the most compact one we have, for an arm on an elevator: the large gear bolts to the carriage's plate and does not turn. The motor and the gearbox ride inside the arm, and their pinion climbs round the fixed gear.
  - Drive both sides from one shaft: ours has a fixed 48t 10 DP gear and a 12t pinion on each side.
  - The gearbox lies between the arm's own plates, 7.5 in apart on ours, so that the elevator can be narrow.
  - Inner plates hold the short shafts. Only the shaft that drives both sides crosses the arm.
- **Drive with a chain:** the large sprocket bolts to the arm. Leave a straight run of 3 in that reaches no sprocket at either end of the turn, for a tensioner. The length is our choice.
- **Straight down:** check the arm at every height of the carriage, not only at the bottom. It can meet a crossbar on the way.

## Elevator

- **Order:** highest and lowest carriage, number of stages, overlap, then the width of what the carriage carries, then widths from the inside out, then the rigging, the motors, and the crossbars and their plates last.
- **Bodies:** the fixed frame with its motors and gears, and each stage. The carriage is the last stage.
- **Widths:** a 1 in thick upright and a 1/4 in gap take 1.25 in from each side for each stage.
- **Travel:** the stages' travel adds up to the carriage's travel. At full height the rollers of two neighboring stages stay 6 in apart. That number is ours.
- **Every stage has** two uprights, a bottom cross tube between them, a crossbar behind their tops, and bearing blocks at its corners.
- **Open top:** nothing crosses between the uprights at the top, so that what the carriage carries rises through every stage.
- **Crossbars:** 1x1 tube, 1/4 in behind the carriage's rollers. Go to 2x1 only where the packaging needs it. When closed, the bars stack: each stage's bar and its plate rest straight above the one before.
- **Two plates at each end of a crossbar,** 1/4 in thick, on the frame and on every moving stage:
  - The side plate lies on the upright's outer face, reaches back over the end of the bar, and has bolts at two heights on the upright. It carries the load. On the fixed frame it takes the tie rod too.
  - The flat plate lies on top of the bar. It is a U, open at the front, with its arms over the ends of the uprights and a 45 degree corner at each arm. It keeps the corner square.
- **Heights at the top:** the frame's rollers run on the stage's outer face, so the stage's side plate has to stand above the frame's top, by 1/8 in. The frame's top therefore ends lower than the stage's by the side plate's height and that gap. Every inch comes off the stage's travel, or goes on the closed height.
- **Rigging:** work out the belt's path in the layout, because it sets slots and plates. The belt and its idlers hit nothing and are not drawn. Our elevator is continuous: one belt pulls all stages out.
- **Belt in the tubes:** the most compact rigging we have, from [5907](../frc-cad/references/5907-belty-boy/notes.md). The belt goes up inside each upright and comes down in the 1/4 in gap to the next stage. Leave the drive's idler and the belt a slot through the moving stage's bottom tube.
- **Hard stops:** name the two faces that meet at both ends of each stage's travel. Both are [hard stop plates](parts.md#hard-stops) on the uprights, one on each body, whose ears overlap in the 1/4 in gap. The carriage has them too.
- **Cable chain:** at one side, in front of the uprights, where no crossbar passes. The frame's side plate gets a tab forward past the rollers, and the chain's fixed end bolts to the tab's inner face. The chain runs down in front of the upright, turns inward, and ends on a plate on the inner face of the carriage's side tube. Its two straight runs together are at least the distance from the fixed end to the moving end at full height.
- **Gussets at the bottom:** the side rollers of the next stage run along the tube's face, so a gusset there ends 1/16 in short of them.
- **Tie rods:** one on each side, from a bracket on the frame rail to the side plate of the fixed frame's top crossbar. The higher and the farther out they reach, the stiffer the elevator. The side plate wraps the end of the rod, and the bracket is a 1/4 in plate on 3/8 in nut strip.

## End effector

- **Order:** the piece at every scoring place, what holds it from more than two sides, then wheels, plates and the drive.
- Put the motor back toward the joint, as far as a belt allows.
- The piece must be able to leave, and the robot to back away. Draw that pose too.
- Test the path with the piece 10 degrees off straight. The angle is our choice.

## Shooter, feeder, hopper

- **Order:** the whole path of the ball, then width in balls, drum, guide, hood at both ends, feeder, and the hopper from what is left.
- [4414's 2026 block](../frc-cad/references/4414-2026-block-cad/notes.md) shows how to draw a curved hood, a turret ring and a floor that spins the pieces.
- The guide's radius is the drum's radius plus the ball less the squeeze, from the same center.
- Feeder rollers stand closer together than one ball, so that a ball always touches one.
- A flywheel on a faster shaft sits outside a side plate and needs its own room (254-2026, 2910-2026).
- A turret needs the circle it sweeps kept clear: 15 in for a single stream of 6 in balls (2056-2026).

## Climber

- **Order:** the hanging pose first, with the center of gravity under the hook, then the hook's way out, then the winch.
- Draw the rope or strap in both poses as a thin bar. It must cross no other mechanism.
- Block it with the rest, at the same detail.

## Drivebase

- **Order:** frame size, modules, bumpers, battery, electronics, then what stands on it.
- The module is WCP's X2c, left and right at opposite corners, [derived](parts.md#library-block-models) into the drivebase composite. Its sizes are in [our standards](../frc-cad/standards.md#drivebase). A frame drawn for another module does not fit it: other teams' MK4i and MK5n have the wheel center 2.625 in inside the tubes' outer faces (2056).
- Rails end where the modules begin. Take the cut from the library module's box.
- Draw the battery with its way out.
