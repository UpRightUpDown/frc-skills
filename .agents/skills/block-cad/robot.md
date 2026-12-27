# From one mechanism to the robot

Go on when the user has looked at the first mechanism, is content with it, and names the next one.

## Order

1. Limits, field and frame in "Layout".
2. One side sketch and one top sketch of all mechanisms together, stowed and in every pose of the game. This is where most of the thinking goes: give it more time than the blocks. The user looks at it before the first solid.
3. For each pair of mechanisms that share a space, write which moves first. A pair without an answer is a change to the layout.
4. A rough version of the whole robot: tubes, plain plates, motors and modules. The user looks at it, because a change of concept is still cheap here.
5. Drivebase blocks, with the swerve modules in the composite. Then structure. Then along the way of the game piece, one mechanism at a time, each through steps 3 to 7 of [the skill](SKILL.md).
6. Climber, battery and electronics, at the same detail as the rest.
7. In "Master", sweep every move of the game again with all bodies in, not only the pairs of one mechanism.

When a mechanism needs something that another one decides, its layout is missing a line. Add the line there. Do not measure it off the other block.

## Bodies and names

One closed composite for each moving body, named "<Subsystem> <Body>": "Elevator Stage 1", "Intake Arm". The detailed subsystems keep the same bodies and names, so that each can replace its block.

## Done

- Every subsystem passes the list at the end of [the skill](SKILL.md).
- Every motor, controller and battery has a place, and the battery has a way out.
- The robot is inside the limits stowed, and in every pose of the game.
- The user has seen "Master" and agreed to it. The block is then ready to detail.
