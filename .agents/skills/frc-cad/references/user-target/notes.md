# What the user wants from a block CAD

Their colors and their own words. How far each part is drawn is in [parts.md](../../../block-cad/parts.md).

## Source

A picture and a writeup, sent by the user on 2026-12-25. Their own words are in quotes.

## Colors

![The color list](pictures/color-list.png)

"Follow this for coloring, all the stuff in the block cad & master sketch part studios should be closed composite parts."

They are the second row of Onshape's default color grid. The values were read from the pixels of the picture.

| Subsystem | Color | Value |
| --- | --- | --- |
| Drivebase | Red | `#EE8D75` |
| Structure, arm | Orange | `#F3B773` |
| Shooter | Yellow | `#FBD467` |
| Indexer | Green | `#9BD48C` |
| Turret | Light blue | `#6CDDD4` |
| Intake | Dark blue | `#80AFDA` |
| Elevator | Violet | `#AB94D7` |
| Zoning | Magenta | `#CD88D1` |

The list has no color for a climber, an end effector, bumpers or electronics.

## The writeup

> so usually high fidelity block cad is in another part studio in the same doc as the master sketch part studio. I like keeping my master sketch part studio with my drivetrain and stuff but if you're doing block cad probably do separate document for drivetrain stuff. You derive the master sketches into the block cad part studio and then basically make simple extrusions to build out the entire robot. Motors and rollers are cylinders, you do plate layout sketches and plates (without fillets or pocketing), simple cylinders for gears and stuff, you can make belts, etc. Then you make each degree of freedom or subsystem a closed composite part so you can still use the full faces of everything later but in the assembly it's treated as one part.
>
> The point of it is basically to spend most of your time thinking about where things are going and what the structure is going to be like and figuring out packaging and collision inside of the block cad. It's to allow for fast iteration; vs. the standard workflow of having an idea, spending a while doing the full detail cad for it, then getting review and being told most of it needs redone, so you redo most of it, and then have to keep going back and redoing stuff. The block cad allows you to do all of that early in the process so iteration gets super fast. So by the time you're done with iterating on the block cad you can just hand it off to different people and they'll detail it out. It's a super effective communication tool for a design team.
>
> When the block cad is done you want to pull the relevant block cad composite part and relevant master sketches and layout sketches from the block cad part studio into each subsystem part studio. Then you can do proper practices and only make one of each unique part, extrude plate faces from the block cad and fillet them, extrude tube faces from the block cad, add belts and stuff, then take it into the assembly and add gears and bolts and whatever.

## What the user said about the other sources

| Source | Their words |
| --- | --- |
| The ten Onshape models | "none of these are perfect CAD models, except for maybe the Jupiter one. That one's very good." |
| 3005's block CAD | "It's pretty good, but we want to deviate from it a bit, where we want to generally detail all of our things to the same level of fidelity." And later: "remember [our] workflow is a bit different (we wont be cadding wires for now + different level of fidelity)" |
| frcdesign.org | "Follow best practices, etc., for design from here and the examples listed in here. theres also good guidelines for mastersketching." |
| Variables | "We're banning you from variables, by the way. Nothing should be using variables." And later: "I banned you from making your own variables for things like clearance and random shit that doesn't need to be variables. Use the onShape variables in origin cube functions. Those are very important." |
