---
name: master-sketch
description: Lay out an FRC mechanism or robot in Onshape sketches, with every pose worked out in numbers. Use before any block CAD, when a joint, reach or travel changes, or to check whether a mechanism can reach.
---

# Master sketch and poses

Read the [rules](../frc-cad/SKILL.md) first. The layout decides where every joint is and how far it moves. No solid is drawn until the poses pass.

## Setup

- A Part Studio named "Layout" holds only sketches, plus solids that stand for limits and game pieces. For a single mechanism they can go in a first folder "Layout" in its block Part Studio.
- The first feature is the team's [Origin cube](../team-features/SKILL.md#the-origin-cube), because the drive sketches use its functions.
- The origin is on the floor at the center of the frame. Z is up, +X is the front of the robot, +Y its left. When the document already has a layout, keep its axes and say which way is front.
- Side sketches go on the Front plane, where u is X and v is Z. Its normal is -Y. Views from the front go on the Right plane (u is Y, v is Z), views from above on Top (u is X, v is Y).

## 1. Write the limits

List with a number and a source: frame size, starting height, height in play, reach past the frame, bumper zone, game piece size and squeeze, and every place on the field the mechanism must reach, with its height, distance and angle. Take them from the user or the rules. For a mechanism without a game, ask the user for the game piece and the places in one question.

**Pass:** no row lacks a number or a source.

## 2. Work out the poses

Before drawing, fill this table with calculation. Use a script, and keep the numbers.

| Pose | Game piece center (x, z) and angle | End effector | Joint values | Highest and farthest point |
| --- | --- | --- | --- | --- |

- Work backward: game piece where the field holds it, then the end effector around it, then the joints that put it there.
- Rows are stowed, pickup, every place it scores, and both ends of travel of every joint.
- Pick the joint position that serves all rows. Try the lowest and the highest place first, because they set it.

**Pass:** each joint value lies inside its travel with room to spare, and every farthest point is inside the limits. When a row fails, move the joint or change a length, and work out all rows again.

## 3. Follow the game piece

Give the piece a center at every point where it touches something new, from the floor to where it leaves. For each opening, write the clear distance and the piece's size less the squeeze.

- Floor to the underside of the first roller equals the piece's height less the squeeze.
- Roller to roller, and roller to plate, the same.
- The piece touches a driven roller at every point of the path. The distance between neighboring rollers is less than the piece's length along the path.
- It clears the bumper, the frame and every shaft.

**Pass:** each opening is the piece less the chosen squeeze within 1/16 in, and no stretch of the path is without a driven roller.

## 4. Draw it

**A side view and a top view, both at the same low detail.** They say where things go: joints, wheels, rollers, tube lines and the game piece. Leave out the size of plates, the gears and the width of a gearbox. Those are settled in the block.

**Construction lines join the closest next major points**: the origin to the wheel, the wheel to the pivot, the pivot to the first roller, roller to roller. Dimension each of them, by its two lengths or its length and angle. Then every number describes one step of the robot, and moving one point carries along what hangs on it.

One sketch for each subject, in this order.

1. `Limits`: frame, bumper, height and reach, seen from the side.
2. `Field <place>`: each field element where it stands when the robot is at it.
3. `Drivebase top`: frame outline, wheel centers, battery, electronics.
4. `<Mechanism> side`: joints as points, rollers as circles at true size, tubes as lines or outlines, the game piece at each stop. Every pose from step 2 is in it: the pose to be modeled as solid lines, the others as construction.
5. `<Mechanism> top`: the same mechanism from above or from the front, at the same detail: the width between its plates, the wheels along each roller, and what passes beside it.
6. `<Mechanism> drive <joint or roller>`: pitch circles, by [team-features](../team-features/SKILL.md).

How to dimension:

- **Type each size once.** In the other poses tie the copy to the first with an equal constraint, and in other sketches bring the line in with Use. A number typed twice will be changed once.
- **Dimension a clearance as itself**: 1/2 in between roller and bumper, not the roller's height that happens to leave it.
- Tie each sketch to the origin or to lines brought in with Use, and dimension until nothing is free.
- Model the pose in which the parts lie square to the axes. Sizes are then easy to read.
- List the points that parts will need in your message: the sketch, the point, and what it is for.

## 5. Check it

| Check | Pass |
| --- | --- |
| Every sketch | fully defined, without an error |
| Joint and roller positions, read from the solved sketch | equal to the pose table within 0.01 in |
| Every dimension that holds an expression | an [Origin Cube function](../team-features/SKILL.md#the-origin-cube) on every pulley, sprocket and belt or chain distance, and nothing else |
| Every motor | has a drive sketch with the ratio that [its job asks for](../team-features/ratio.md), and room for its body |
| Two mechanisms, each pose | never in the same space, or you wrote which moves first |
| Change one main size by 1 in, read the poses back, then undo | everything that should follow moved, and every sketch still solves |

Put solids for limits, field elements and game pieces in closed composites, in magenta.

Then tell the user the pose table, the sizes you chose yourself, and what you are least sure of.
