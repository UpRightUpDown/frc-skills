---
name: plates
description: The shape of any flat plate, gusset or bracket in Onshape, in a block and in detailed CAD. Use whenever a plate is drawn, reshaped, given holes or pocketed.
---

# Plates

Read the [rules](../frc-cad/SKILL.md) first. A plate holds things in place. What it holds is the design, and the outline is the material round it.

## The shape

These hold for a block and for a finished plate.

1. **Place what it holds first**: every spacer, bearing, bolt and tube end, on the layout's own centers. What bolts to the plate lies inside the outline with the full wall round it. A circle stands for a real part: a corner that holds nothing is a point of the outline, not a circle.
2. **Go straight from one to the next.** Each edge is one line tangent to two neighbors, also where the plate holds nothing in between.
3. **Curve or notch inward only where something passes**: a game piece, a belt, a bumper, a moving part. Name it in your message.
4. **No big rectangle.** Between bearings and the bolts at its base, a plate comes out as a triangle or an A. Where the points lie far apart in every direction, use tubes with small plates at the joints. An elevator carriage may be square.
5. **On a tube, the plate's edge lies on the tube's edge.** Where a tube ends at a plate, cut the tube to the plate's edge.
6. **A tab for one thing further out** gets a slanted side back to the plate, and the plate keeps its shape everywhere else.
7. **The same plate on both sides** of a mechanism wherever that is possible, and one shape for both plates of a gearbox.
8. **An outer plate keeps the full convex outline,** also when little is behind part of it. Only an inner plate is cut down to what it holds.
9. **A plate with a big opening is a frame:** the same width of material all the way round.

A bracket or a plate that has to stand off a tube gets 3/8 in nut strip under it, and its edge follows the strip.

**Pass:** no typed size in the sketch describes the outline itself. Move one part in the layout, and the outline moves with it.

## Draw it

`node .agents/skills/plates/scripts/plate.mjs [--detail] [--path] '<circles>'` prints the steps of one sketch, fully defined, as JSON: circles, lines, arcs, dimensions and constraints, in the order to draw them. The top of the script says what each step holds. Draw them in one Onshape sketch, and extrude the area between the outline and the holes once.

The list of circles is the same for a block and for the finished plate, so the finished plate lands inside its block:

| Circle | For |
| --- | --- |
| `{ "at": [x, y], "hole": 0.196, "wall": 0.25, "on": "Layout.pivot" }` | a bolt, a standoff or a bearing: its hole, and the wall round it |
| `{ "at": [x, y], "r": 0.25, "on": "Layout.corner" }` | a place where the plate has no hole: a corner, or a part it only has to cover |

- Without `--detail` you get a block plate: no holes and sharp corners. A corner under 75 degrees becomes an arc, which is our own limit. `"round": true` on a circle keeps its arc in any case: use it where the plate ends round a pivot or an end roller. With `--detail` it draws every hole in the same sketch, and an arc at every corner.
- **A block plate drawn with `r` where a bolt goes** needs its hole before you detail it. Give that circle `"hole": 0.196` and `"wall"`: its `r` less 0.098. The outline stays where it was.
- `on` is your name for the layout circle on the same center. Give it wherever there is one, so that the plate follows the layout: the script then prints a `use` step for that circle, in place of two dimensions from the origin.
- Without `--path` the outline takes the shortest way round, which suits a gearbox plate.
- With `--path` it goes round the circles in your order, counterclockwise. Use it for a tab, an L or a notch: `"inside": true` curves the edge inward round a circle that must stay clear, and `"edge": false` marks a hole well inside the plate. It refuses an order that crosses itself, and an outline that cuts into a circle or leaves one out.

Place each spacer by its gap to its neighbors, from rim to rim: 1/16 to 1/4 in from a gear, 1/2 in where there is room.

## Sizes

Hole sizes, materials and fasteners are in [our standards](../frc-cad/standards.md). Thickness and wall hold for a block too.

- **Thickness:** 1/4 in with a bearing or a gearbox on it, or on a pivot. 3/16 in for other structure, 1/8 in for light brackets.
- **Wall** round a hole or slot: the plate's thickness, and never under 0.15 in. It is what Fabworks asks for between two cuts.
- **Corners without a hole:** 0.25 in radius. Go smaller only where that does not fit, and never under 0.125 in on an inside corner.
- **Motor on the far side of the plate:** make the hole big enough for the largest gear or pulley on the motor's shaft, with its flanges, so that the motor comes out alone. Where a bolt or bearing is in the way, clear only the shaft and tell the user.
- **Tapped holes** are a Hole feature after the extrude, never a circle in the sketch.
- **At least one bolt.** Rivets alone let a plate shift.
- **Gussets are bought.** Draw one only where no bought gusset fits: every hole on a tube's hole pattern, and the outline flush with the tubes.

## Pockets

Leave a plate solid until the user asks to save weight. Then cut pockets last, all the way through, in aluminum only:

| | Size |
| --- | --- |
| Ribs, the edge, and the ring round each hole | the plate's thickness, at least 3/16 in |
| Inside corners | 0.125 in radius |
| Ribs apart | about 1.5 in on a 3 x 3 plate, 2.5 in on 10 x 10, 4 in on a bellypan |
| Smallest pocket | 0.25 in² on a 3 x 3 plate, 0.75 in² on 10 x 10, 1.5 in² on a bellypan |

## Check

| Read | Pass |
| --- | --- |
| The sketch | fully defined |
| The new part's box | the planned box within 0.01 in, and the thickness on the right side of the plane |
| Finished plate: its holes, read from the solid | every hole you listed, at its size, through |
