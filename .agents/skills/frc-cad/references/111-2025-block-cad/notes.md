# Team 111, 2025, master sketches and four concepts

## Source

- Model: https://cad.onshape.com/documents/8dd86052d2f4490f91ce854c, named 25W0000. Its code was read for the tab "Elev Arch".
- Read on 2026-12-25. Game: Reefscape.

## How it is built

- One Part Studio of master sketches, then a Part Studio and an Assembly for each of four concepts. The final Assembly takes parts from them.
- The sketches cover the drivebase from three sides, each field element, the path of the game piece, the elevator retracted and extended, and later the drive of each mechanism.
- Bodies in the final Assembly are fixed and moving halves of each mechanism, such as "Elev Base", "Elev Moving" and "Elev Carriage".

## How its sketches work

- Variables hold distances measured in the sketches: how far the elevator must rise and how far it can. Their difference, with 0.5 in to spare, sets the height of the carriage plate. A change to the field sketch then moves the plate. We make no variables: dimension the plate to the sketch line instead.
- Clearances are dimensions in the sketch, of 1/8, 1/4 and 1/2 in, and not gaps left by eye.
- The motor, the shaft and the pulleys are drawn as circles in a sketch of the drive before any plate exists.

## A fault in it

Solids and most sketches keep Onshape's numbered names, so nobody can find a part in the tree.
