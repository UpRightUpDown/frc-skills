---
name: block-cad
description: Build an FRC mechanism or whole robot as high-fidelity block CAD in Onshape, from library parts, the team's features and simple extrusions. Use when the user asks for a block CAD, a blocked-out mechanism, or a change to one.
---

# Block CAD

A block CAD plans the packaging of a robot before anyone details it. It shows other people what goes where: the shape of the plates, where the gears sit, and the ratios.

Read the [rules](../frc-cad/SKILL.md) first. [onshape.md](onshape.md) has the Onshape steps and the checks for each part of the work.

## What belongs in it

Draw a part when something could hit it, or when it makes the packaging tight. Draw it at its true outside size and in its true place, as the simplest solid that has both. Leave out everything else, also when a detailed reference shows it. The detail is the same in every mechanism.

[parts.md](parts.md) says how each kind of part is made, and [plates](../plates/SKILL.md) how a plate gets its outline.

## Build it

Finish one mechanism before you start another. For a whole robot, read [robot.md](robot.md).

1. **Reference.** Take the one the user gave, or the closest by [mechanism](../frc-cad/references/README.md). Find out what holds what, how it is driven, which layer each part is in, and what touches what at the ends of its travel. Then read its section in [mechanisms.md](mechanisms.md).
2. **Layout.** Settle joints, travel, widths and drives in sketches, by [master-sketch](../master-sketch/SKILL.md) and [team-features](../team-features/SKILL.md). No solid is drawn before the layout passes its checks.
3. **Parts list.** For each part, write the body it moves with, how it is made, its layer, and what holds it. Every joint and roller has its motor and the drive between them. Nothing floats.
4. **Rough version.** Tubes, plain plates, motors and swerve modules in their places, and the joints that move. The user looks at it and agrees before you go on.
5. **Solids.** Start with the body that does not move: drives and motors, then tubes, then the plates that wrap them. Parts take their size and place from the layout, so that a change there moves them. Build one side and mirror it: the plates of both sides are the same part wherever that is possible.
6. **Composites.** One closed composite for each body that moves on its own, with its plates, motors, gears and shafts in it. A two-stage elevator is three: "Elevator Base Stage", "Elevator Stage 1", "Elevator Stage 2". A gearbox or a drive belongs to the body that carries it.
7. **Motion.** Put the composites in an assembly, mate the joints with their limits, so that the user can turn and slide them by hand, and move each one through its whole travel. Then run each move of the game, such as stowed to pickup. Fix a clash in the layout.

## Layers

Decide these with the parts list, from the middle of the robot outward:

- Belts, chains and gears run on the inner side of the plates, where the robot's own structure protects them. All belts of one mechanism are on the same side.
- A gearbox sits between the plates that are already there, so that it adds no width to the robot.
- A shaft is as long as the distance between the two plates that hold it. Add an inner plate, and the shaft no longer crosses the whole mechanism.
- Bodies that move past each other have layers of their own, with the gap below between them.

## Gaps to plan for

| Between | Gap |
| --- | --- |
| Neighbors on one body | 1/8 in |
| Elevator stages, each side | 1/4 in |
| Elevator crossbar and the carriage's rollers | 1/4 in |
| Elevator cable chain and the rollers | 1/8 in |
| Other bodies that move past each other | 1/2 in |
| Anything that moves, and the floor or bumper | 1/2 in |

The 1/2 in gaps are our own choice, because a mechanism bends and a block has no bolts. The others come from robots we measured and from our own elevator.

## It is done when

- Nothing clashes anywhere in the travel, and the gaps above are kept.
- At each end of the travel, two flat faces meet square, and nothing else touches before them.
- Every plate wraps what it holds, and every part is held by something.
- A change of one main size in the layout moves everything that depends on it.
- There is one composite for each moving body and one for the fixed one, in the subsystem's color, and no solid outside them.
- Every sketch, feature and part has the name of the real thing.
