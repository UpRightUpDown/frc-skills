---
name: team-features
description: Use the team's own Onshape features for gears, belts, chains, pulleys, sprockets and shafts, with drive layout and center distances. Use whenever a drive is laid out or built.
---

# The team's features

Read the [rules](../frc-cad/SKILL.md) first. Every drive starts as pitch circles in a sketch, and a feature turns them into parts.

## Which one

| Need | Feature | In block CAD |
| --- | --- | --- |
| A whole drive: gears, pulleys with belt, sprockets with chain, shafts | **Power Transmission** | Always, unless a row below says otherwise |
| Belt or chain round three or more toothed wheels, or with several idlers | **Belt**, **Chain** | The band only. Its wheels are Power Transmission stages of one circle each |
| One sketch whose regions touch and must stay separate parts | **Multi-extrude** | Drivebase and elevator tubes, and nothing that a plain extrude can do |
| One pulley or sprocket with real teeth and bore | **Pulley**, **Sprocket** | Detailed CAD only |
| A hex shaft with tapped, grooved or captive ends | **Hex shaft** | Detailed CAD only |

The team's Gear, Large OD shaft, Nutstrip and Pocketing are empty so far. Power Transmission covers gears, and with a custom diameter it covers large round shafts. Leave the other two out of a block, and say so.

[parameters.md](parameters.md) lists what each feature takes. Read its section before you place one.

## Get the features

They come from the Onshape toolbar of the person you work for, and everyone adds them to their own. See which are there, on the tab you build in.

In Onshape's dialog they are called Origin cube, Power Transmission, Belt, Chain, Multi-extrude, Pulley, Sprocket and Hex shaft. Their feature types are `originCube`, `powerTransmission`, `htdBelt`, `rollerChain`, `multiExtrude`, `htdPulley`, `sprocket` and `hexShaft`. All are in the team's document [Featurescripts](https://cad.onshape.com/documents/2829be8deba56a305d22bfbd/w/3c634473aa9a013e17a45358), from its version V3 on.

When one that the job needs is missing, ask the person to add it, before you draw the drive. Ask once for all of them, with your harness's question tool, and give them these steps with the names filled in:

> 1. Open any Part Studio of yours and click the **Add custom features** button (a plus sign) on the feature toolbar.
> 2. Paste this link in the search box, and click the document that comes up: https://cad.onshape.com/documents/2829be8deba56a305d22bfbd/w/3c634473aa9a013e17a45358
> 3. Click each of these, and its icon appears in your toolbar: <names>
> 4. Close the dialog, and tell me when it is done.

Then load the tab again and look once more. **Pass:** every feature the job needs is there.

- If they cannot open the document, its owner must share it with them, with "View, copy & export" or more.
- The features stay in the team's documents: a copy in the person's document would miss every later fix. A drive waits for its feature, and other work goes on.

## The Origin Cube

The team's **Origin cube** (`originCube`) gives a Part Studio the functions below. Use one for every pitch circle and center distance of a belt or chain, so that a teammate who changes a tooth count changes one number in the dimension.

| Function | Gives |
| --- | --- |
| `#PulleyPD_5mm(teeth)` | pitch diameter of a 5 mm HTD pulley |
| `#BeltCTC_5mm(belt teeth, pulley A, pulley B)` | center distance for that belt |
| `#SprocketPD_25(teeth)`, `#SprocketPD_35(teeth)` | pitch diameter of a sprocket |
| `#ChainCTC_25(links, sprocket A, sprocket B)`, `#ChainCTC_35(...)` | center distance for that chain |
| `#BeltOD_5mm_Offset` | from a pulley's pitch circle out to the back of the belt, as a radius |
| `#SprocketOD_25_Offset`, `#SprocketOD_35_Offset` | from a sprocket's pitch circle to its outside, as a radius |
| `#Gear_PD_Offset(dp)` | from a gear's pitch circle to its outside, as a radius |

- **Place it first** in every Part Studio that gets a drive sketch: the first feature, named "Origin Cube". Where solids are there already, set `locationOverride` to true, and place it before the drive sketch.
- It also draws a 1/4 in cube with a mate connector at the origin. It sets its own material and color. Leave it out of the composites.
- **In a dimension** type the function as the expression, such as `#PulleyPD_5mm(18)` for a diameter of 1.12787 in. A later change goes in the expression too.
- Read the true size from the solved sketch.
- A gear's pitch diameter is teeth / DP, a plain number.

**Pass:** the diameter of each circle in the solved sketch is the pitch diameter the script printed, within 0.0001 in, and no sketch says "Some dimension expressions could not be evaluated".

## Lay out a drive

1. **Ratio.** Work it out from the job with the script, by [ratio.md](ratio.md). Another team's ratio fits their load and motor, so use [numbers.md](../frc-cad/references/numbers.md) only to see whether yours is plausible.
2. **Kind.** Gears next to the motor, 20 DP. Belt for rollers and flywheels. Chain for the last stage of a joint, #25 for a light one and #35 for a heavy one, with the largest sprocket that fits.
3. **Numbers.** Run the script for every stage:

   `node .agents/skills/team-features/scripts/drive.mjs belt 18 36 5.2`

   Kinds are `gear`, `belt`, `chain25` and `chain35`. It prints pitch diameters, outside sizes, and the center distances that fit a whole belt or an even chain, each with its Origin Cube function. For a gear type every decimal: the feature reads the tooth count back from the circle.
4. **Sketch** the pitch circles on the plane the drive lies in, all stages in one sketch. Centers sit on the joints and shafts of the layout, by Use and a concentric constraint. Give the center distance as a dimension, for a belt or chain with its function.
5. **Layers.** Write a table of what sits where along the shaft: plate, gap, stage, gap, stage, plate. Leave 1/8 in between neighbors.

**Pass:** every wheel's outside, and every band, clears each shaft it does not ride on, in the sketch and in the layer table. This clash does not show in a side view, so check it by number.

## Place it

Settle the layer table first. When a later change makes new parts, put them in the composites.

One Power Transmission feature for each **moving body** that carries shafts. A wheel that turns about its own shaft fills the same space at every angle, so a sprocket bolted to an arm can stay with the body that holds its motor.

The feature builds even when the layout is wrong and says so in a warning. A feature with a warning stays in the part studio. Read the text, fix the sketch, and let the same feature rebuild: a second one beside it would double the drive. Undo takes it out. Set `disableValidation` only on a stage you can defend to the user.

**Pass:** read the list of parts after it. The parts are named by tooth count, such as "36t Pulley" and "80t x 9mm Belt". Each count is the one you laid out, a belt or chain count has no `~` in front, and each part's box lies in its layer.
