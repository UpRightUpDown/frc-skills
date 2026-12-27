---
name: detail-cad
description: Turn a finished block CAD into a detailed subsystem in Onshape, with real plates, tubes, holes, bearings and bolts, ready to order. Use when the user asks for detailed or final CAD, or for parts to cut or print.
---

# Detailed CAD

The block already decided where everything goes. Detailing makes each block a part that can be bought, cut or printed, and changes no joint, center distance or travel. When a real part does not fit, change the layout first, then its block.

Read the [rules](../frc-cad/SKILL.md) and [our standards](../frc-cad/standards.md) first. Start when the user has agreed to the block, with one subsystem at a time.

## 1. Bring the block in

Make a Part Studio "<Subsystem>" and an assembly "<Subsystem> Assembly". Derive the subsystem's block composites and its layout sketches, in one Derived feature, as the first feature. The derived block stays as a guide: nothing is joined to it or cut from it.

**Pass:** the derived bodies have the same boxes as in the block.

## 2. List the parts

One row for each different part, before you draw any:

| Part | How many | Bought, cut, bent or printed | Material and thickness | Bolts to | Held in place by |
| --- | --- | --- | --- | --- | --- |

- Draw each different part once. A mirrored plate that is the same when turned over is one part, used twice.
- Every bought part has its library name. Every shaft has something that stops it at both ends.
- Give the user the list with what is not in the standards, and go on.

**Pass:** every solid of the block is in a row, and every row holds and is held.

## 3. Make the parts

In this order, so that each one finds the holes it needs:

1. **Tubes:** extrude the face of the block's tube over its length, with the true wall. Put 0.196 holes on the 0.5 in pattern where something bolts on.
2. **Plates:** by [plates](../plates/SKILL.md), with `--detail`, on the circles of the layout that the block's plate was drawn from. For a plate that joins tubes and has no hole at its corners, extrude the block plate's face, round its corners by 0.25 in, and add the holes.
3. **Drives:** the team's Pulley, Sprocket and Hex shaft features on the layout's pitch circles, by [parameters.md](../team-features/parameters.md). Gears are bought.
4. **Printed parts:** what is left. Split one that is larger than the printer.

Give every part its name, its true material, and a color. The user has set no colors for detailed CAD, so choose plain ones once and tell them.

**Pass:** each part lies inside its block within the block's clearance, every sketch is fully defined, and no part keeps a name like "Part 12".

## 4. Assemble

A layer at a time:

1. Insert the parts from the Part Studio. Never insert the derived block.
2. Group each body that moves on its own, and mate the joints as the block's assembly does.
3. Bearings, then shafts, then what rides on them, then motors.
4. Gussets, bolts, rivets and nuts last. A bolt is a button head with a thin nylock nut, at the length that fits what it joins.

## It is done when

| Check | Pass |
| --- | --- |
| Every feature, sketch and mate, in the Part Studio and in the assembly | no error or warning that you cannot give a reason for |
| Holes that line up with no hole in another part | only holes you can name a reason for, such as a tube's spare holes |
| Interference, at both ends of each joint and between | only a bolt in its nut (about 0.015 in) and pressed parts |
| Parts that no bolt goes into | no plate and no gusset |
| Every shaft | cannot slide out either way |
| Every motor | comes out without taking the gearbox apart, or you told the user |
| Bodies against the block | same joints, travel and boxes |
| Motors on the whole robot | 18 or fewer |

Then tell the user what to order from WCP, cut at Fabworks and print, the weight and the parts list with the parts that have no weight in Onshape, and every choice that is not in the standards.
