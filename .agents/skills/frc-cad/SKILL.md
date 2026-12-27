---
name: frc-cad
description: The rules and references for FRC robot CAD in Onshape. Read first for any FRC CAD work, or to look up how strong teams built a mechanism.
---

# FRC CAD

Which skill does the work:

| Job | Skill |
| --- | --- |
| Lay out a mechanism or robot: limits, poses, joints | [master-sketch](../master-sketch/SKILL.md) |
| Build a mechanism or robot as blocks | [block-cad](../block-cad/SKILL.md) |
| Turn a finished block into real parts | [detail-cad](../detail-cad/SKILL.md) |
| Any plate, gusset or bracket, in a block or in detail | [plates](../plates/SKILL.md) |
| Gears, belts, chains, pulleys, sprockets, shafts | [team-features](../team-features/SKILL.md) |

[standards.md](standards.md) has what we build with: vendors, bolts, tubes, shafts, drives, motors, the swerve module.

## Rules

The user set these. They hold in every document.

1. **You work without seeing the model.** Know it from sketches, relations and numbers. The user looks, in their own browser. The reference pictures are yours to read.
2. **Take bought parts from FRC Design Lib**: motors, swerve modules, gearboxes, bearing blocks, battery, electronics. Search it before you draw one. A block derives them from the library's [block models](../block-cad/parts.md#library-block-models), and never draws them.
3. **Take gears, belts, chains, pulleys, sprockets and shafts from the team's features.** Only when neither can give the part do you extrude it, and then you tell the user. In detailed CAD the gears and metal pulleys are bought, by [our standards](standards.md#drives).
4. **Make no variables of your own.** No variable features and no Variable Studios: a clearance or a thickness is a plain number, and a part follows the layout by using its sketch geometry. **Use the functions of the Origin Cube** for every pulley, sprocket, belt and chain, such as `#PulleyPD_5mm(18)`: [how](../team-features/SKILL.md#the-origin-cube).
5. **One level of detail in a block**, by [what belongs in it](../block-cad/SKILL.md#what-belongs-in-it). Real walls, holes, bearings and bolts come only in the Part Studios and assemblies of [detailed CAD](../detail-cad/SKILL.md). No wires in either.
6. **Every solid in a layout or block Part Studio ends in a closed composite part, in the color of its subsystem.** The Origin Cube stays out of them. One composite for each degree of freedom, with everything that moves with it.
7. **A teammate edits it by hand next.** Name every sketch, feature and part for the real thing, and keep a folder for each subsystem.

## Colors

| Subsystem | Color | Value |
| --- | --- | --- |
| Drivebase, with bumpers, battery and electronics | Red | `#EE8D75` |
| Structure, arm | Orange | `#F3B773` |
| Shooter | Yellow | `#FBD467` |
| Indexer, feeder, hopper | Green | `#9BD48C` |
| Turret | Light blue | `#6CDDD4` |
| Intake | Dark blue | `#80AFDA` |
| Elevator | Violet | `#AB94D7` |
| Zoning: limits, field, game pieces, reserved space | Magenta | `#CD88D1` |

An end effector takes the color of the arm or elevator that carries it. A climber has no color on the user's list: use orange, and tell the user. When two bodies of one subsystem slide or turn past each other, keep the listed color for the fixed one and darken each further body by 15%, so that the user can tell them apart. Make bumpers 40% opaque.

## References

[references/README.md](references/README.md) lists the sources by mechanism, and [numbers.md](references/numbers.md) puts their sizes, ratios and gaps side by side. Take a size from [our standards](standards.md) first, then from there with its source. Where no source gives one, choose it, and tell the user that it is your choice.

## Working with the user

The user leads: they name the mechanism, give the reference and choose the concept.

- Read the reference they name before you draw, down to what holds what and which layer each part is in.
- Show a rough version of each mechanism first: the layout, the tubes, plain plates and the motors in their places. Go on to the gearboxes and final outlines when the user agrees with it. Most of the work on our first robot was changing finished parts after a look at them.
- In each round do the one thing they name, and suggest no other mechanism or concept.
- Ask one question at a time, and only when you cannot go on without the answer.
- Check again whatever a change could reach. Then say what changed, what it cost in travel, height or width, and which check you could not run.
- Name each size you chose yourself, and each part that is not from the library or a team feature.
- Delete a tab only when the user asks for it.

## When the user corrects the CAD

Fix the model, check it, and leave the skills alone. While a mechanism is still changing, a page written after each round fills up with ideas that are dropped a round later.

When the user says that the mechanism is done, or asks for the skills, update the pages once:

- Write from the finished model and from what the user said that still holds. Read the sizes from the model.
- Leave out what was tried and taken out again, also as a warning or an option.
- Change the page that would have led straight to the end result, with the reason and the number, in words that hold for the next robot.
