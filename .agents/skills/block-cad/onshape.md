# The Onshape steps for a block

Waiting for Onshape took more than half of the time of our first robot. It works out the tab again after each change, and takes longer the more features the tab has. So make many features in one change where your tool can, and keep each Part Studio small.

## Tabs and folders

- One Part Studio "Block <Mechanism>" for each mechanism, and one assembly for the robot. The same step took three times as long at 210 features as at 71, so give the next body its own Part Studio beyond about 80.
- The layout of a single mechanism goes in a first folder "Layout" in that Part Studio. Several mechanisms share a Part Studio "Layout", and each block derives the sketches it needs from it, once, as the first feature.
- Folders by kind, in the order they are built: "Layout", "Drive and Belts", "Tubes", "Plates", "Bearing Blocks", "Crossbars", "Bodies". Put each new feature in its folder.

## Make the parts

1. Give each part a sketch and an extrude. Name the sketch "<Part> Outline" and the extrude for the part. Standoffs of one size share a sketch, and so do tubes that start on the same plane.
2. **Tie each part to the layout**, so that it moves when the layout does: bring the layout's points and circles in with Use, or put coincident and concentric constraints on them. A corner can be tied in one direction only, with a horizontal or vertical constraint to a layout point. Type only a thickness or a gap.
   - What a script picks by name in a layout sketch loses that name when the sketch is derived into another tab. Pick it there by its place.
3. Build one side, and mirror the parts.
4. For a change of size, edit the layout. For another shape, edit the part's own sketch.

- **Depth:** from the layers of the parts list, with a start offset where the part does not begin on the sketch plane. Where a depth must follow the layout, start the extrude from a layout entity, and end it "Up to vertex" on a layout point.
- **New parts:** extrude them as "New", or the part melts into the one it touches.
- **Cuts:** extrude as "Remove", with the body to cut as the merge scope, and check which way it goes.
- **Multi-extrude** is only for one sketch whose regions touch and must stay separate parts, such as drivebase or elevator tubes.
- **Drives:** Power Transmission on the layout's pitch circles, by [team-features](../team-features/SKILL.md).
- **Copying a plate from a reference:** read its outline from its edges. Its box hides tabs, ears and steps.
- **Material and color:** the true material and the subsystem's color, for all parts.

Read the result after every change, and fix a wrong one before the next:

| Read | Pass |
| --- | --- |
| The state of each new feature | no error, and no warning or note you do not agree with |
| The number of parts | grew by exactly the parts you meant to add. For a cut or a join: did not grow |
| The new part's box | your planned box within 0.01 in, on all six numbers |

## Library parts

1. **Derive each kind of part once,** before the parts you draw, with the source and settings in [Block Models](parts.md#library-block-models). Name the feature for the part, such as "Library Motor", because Onshape adds a number to its own name.
2. **Place the copies with mate connectors.** Put one connector on the origin, where the derived part's own origin is, and one at each place. Then use a Transform by mate connectors for each copy. The last one moves the derived part itself, without a copy, so that none stays behind at the origin.
   - A motor sits on a circle of the layout: its connector is on the circle's center, moved along the axis to the motor's layer and turned about it.
   - A swerve module sits on a point at the frame's corner, with the connector's z axis up.
3. **Read the box of each copy.** For one that points the wrong way, flip the connector's z axis. For one that is turned wrong, change the angle.

## Close the bodies

1. Open the composite that Power Transmission made, with a `deleteBodies` feature: `compositePartOption: "DISSOLVE"`, and that composite in `entities`.
2. Name the parts and give them material and color. In a closed composite they refuse all three.
3. Add one closed composite part for each body, with all its parts. Name and color the composite itself, because the part does not take the feature's name.

To change a part later, change it in front of the composites. When parts come or go, set each composite's list of parts again. Edit a composite, never delete and remake it: then the assembly keeps its instances and mates.

## Assemble the bodies

1. Insert each composite from its Part Studio at the assembly's origin.
2. Fasten the bodies that do not move to the assembly's origin, by their own origins.
3. One mate for each joint, with its limits, so that the user can move it by hand:
   - A stage or anything else that slides: a slider between the two bodies' own origins, with limits along z.
   - A pivot: a revolute mate with its limits in degrees. A composite may offer no axis to pick, so give each body a mate connector at the same point on the axis, with z along the axis.

A slider can turn the moving body. Turn the mate by 90 degrees, one way or the other, to put it back. One of the two leaves it back to front, and a symmetric body then has the same box, so also check something that is on one side only.

When a composite is removed or replaced in the Part Studio, its old instance stays in the assembly. Delete it there.

**Pass:** the box of every instance equals its box in the Part Studio, before and after mating, no body is turned, and the assembly holds only the bodies you inserted.

## Move them

Check each joint alone over its whole travel, then each move of the game: stowed to pickup, pickup to each scoring place. Use 10 steps or more, and end each step within 1/2 in of the last at the farthest point.

At each step turn or slide the body, read where it really went, and check for interference. A mate may hold it back, so trust the place you read, not the one you asked for. Some bodies do not carry the one that hangs on them, such as an elevator stage and the next: move each. Where a body cannot be moved directly, push it with the mate's limits, and set the real limits again at the end.

Keep the smallest gap of each pair and the step it came at. Move the body back at the end.

- An interference check finds overlaps. No finding does not prove a gap. Where the [gaps](SKILL.md#gaps-to-plan-for) ask for 1/2 in, work out the distance by number at every step, from the parts' boxes or outlines, moved with the joint.
- It does not know what you intend. Wheels that squeeze a game piece and a pivot shaft in the other body's plate, which has no hole for it, are meant to touch: list those pairs and judge the rest.

**Pass for the ends:** at the end of the travel the two faces of the hard stop are in contact by number, and nothing else meets before them.

## Last checks

| Check | Pass |
| --- | --- |
| Nothing drawn that the team's features make | no extrude or revolve made a gear, pulley, sprocket, belt, chain or drive shaft |
| Nothing drawn that the library has | every motor, module and bearing block comes from a Derived feature |
| No variables of your own | no variable feature and no Variable Studio, or only what was there before you |
| Features, sketches, parts, mates and overlaps, in the Part Studio and in the assembly | no error, warning or overlap that you cannot give a reason for, and every sketch fully defined |
| Names | none is Onshape's own, such as "Extrude 4" |
| Follows the layout: change one main size by 1 in, read the boxes, then undo | the parts moved with it, and no feature failed |
