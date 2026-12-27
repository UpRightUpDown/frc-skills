# Team 3005, high-fidelity block CAD (talk and slides)

## Source

- Talk, 50 minutes: https://www.youtube.com/watch?v=GBdY-TMNkeI. Times below are minutes into it. We read its captions.
- Slides, 35 of them: https://docs.google.com/presentation/d/1xWj62HjiANdADNsP5ZN-zCswwD9ZUl7yibvG5EnrUBg. "s. 8" is slide 8.
- Thread with both, and other teams' experience: https://www.chiefdelphi.com/t/470483. "CD #9" is post 9 there.
- Read on 2026-12-25.

## How we differ

Our pages win where they differ from this source.

- 3005 draws more detail where parts are close together and less where there is room, and leaves out some motors, shafts and gearbox plates (min 31 to 35, s. 30 and 31). We draw every subsystem at one level of detail.
- 3005 fuses each body into one part, and adds tabs that do not exist to hold it together (min 25). We keep a part for each real part and join them in a closed composite.
- 3005 draws a gear at its outside diameter (min 26). So do we.
- The slides name wire planning as a use (s. 14). We leave wires out of the CAD for now.

## Pictures

Whole slides of the team's own deck.

- [block-model](pictures/block-model.jpg): two robots as block models, one color for each subsystem (s. 8).
- [level-of-detail](pictures/level-of-detail.jpg): a launcher and an arm with belts and motors (s. 9).
- [derived-into-detail](pictures/derived-into-detail.jpg): the block in transparent purple with detailed parts on top (s. 11).
- [feature-tree](pictures/feature-tree.jpg): folders, sketches first (s. 22).
- [layout-sketch](pictures/layout-sketch.jpg): one mechanism drawn in several positions (s. 24).
- [tubes-motors-gears](pictures/tubes-motors-gears.jpg), [belts-and-plates](pictures/belts-and-plates.jpg): how each part is simplified (s. 26 and 27).
- [where-detail-goes](pictures/where-detail-goes.jpg): joints and tight places (s. 30).

## Order and layout

- Layout sketches come first in the feature tree, one for each field element, the drivetrain, the limits and each subsystem. Blocks follow, a folder for each subsystem, because whole subsystems get deleted and redrawn (min 20 to 23).
- Having to go back to an earlier subsystem to finish it means that its layout sketch was missing something (min 21).
- Field elements are drawn on the front and on the back of the robot, because early on nobody knows which way it will score (min 22).
- A mechanism is drawn in several positions, tied by equal lengths, so that one dimension changes them all. The same number typed on two copies will be changed on one (min 24 and 48).
- The origin is on the floor at the center of the robot, and every subsystem is modeled where it sits (min 13 and 24).
- Each concept is its own document, begun from a template with the field, the limits and the drivetrain (min 19).

## Parts

| Part | How it is drawn | Where |
| --- | --- | --- |
| Tube | solid | min 26 |
| Gear | cylinder at the outside diameter, as wide as its bearing bosses | min 26 and 27 |
| Shaft, 1/2 in rounded hex | 13.75 mm round, or the outside of its spacers | min 27 |
| Belt | one band as wide as the pulley, no pulley | min 27 |
| Plate | real thickness, round ends that show where the shafts are | min 28 |

Nothing is drawn smaller than it is (min 26). Center distances of belts, chains and gears are the final ones (min 4).

## Use after the block

- Each subsystem has its own document. It takes in the blocks it needs and no layout sketches (min 6). Sketches lose their edges when a line is deleted, and the block in between can be mended in one place (min 12).
- Detailed parts take their thickness and shaft positions from the block's faces. Their outline may differ but stays inside the block (min 37 and 38).
- A density for each block gives a rough weight and moment of inertia. The programmers tuned a first controller with it (min 10).
- The movable assembly has limits, and a saved position for each state of the game (min 29). It also goes into the field model to check the reach (min 5 and 42).
- After the robot is built, changes go straight into the detail (min 39).

## Time

- 3005 has a block model a few days after kickoff. It settles about a week in (min 45).
- Another designer timed a whole robot: 3 hours of master sketches and 2.5 hours of blocks (CD #9).
- 254 says it goes less far than this in its own blocks (CD #3).

## What the source does not say

No clearances, and no sizes for motors.

## A mistake it admits

The battery was missing from the block of the robot it calls "last year's", and was hard to fit later (min 32). Draw it from the start.
