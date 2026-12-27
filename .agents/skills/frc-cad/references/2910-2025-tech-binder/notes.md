# Team 2910, 2025 tech brief (Spectre)

## Source

- Binder: https://drive.google.com/file/d/1bjl1LJRS1vXOiLeVq6HdaQw0rmdQOUhk/view (10 pages). Page numbers are the PDF's.
- The team posted it, and answers questions, in https://www.chiefdelphi.com/t/500310. "CD #218" below means post 218 there.
- Read on 2026-12-25.
- Game: Reefscape. The robot puts plastic pipes (Coral) on a four-level rack, handles large balls (Algae), and climbs a hanging cage.
- Sizes are in inches, as the source gives them.

## Pictures

Whole pages of the team's own documents. Read the sizes written on them, and measure nothing off a picture.

- [robot](pictures/robot.jpg): the whole robot with its arm out (p. 4).
- [drivebase](pictures/drivebase.jpg): frame, modules and ballast bar (p. 5).
- [pivot](pictures/pivot.jpg): pivot on its A-frame (p. 6).
- [climber](pictures/climber.jpg): climber (p. 7).
- [intake-and-wrist](pictures/intake-and-wrist.jpg): intake and wrist (p. 8).
- [arm](pictures/arm.jpg): arm (p. 9).

## Layout

- A telescoping arm turns on a dead axle at the top of an A-frame. The A-frame leans, at one end of the chassis, with its motors low (read by eye, p. 6).
- One intake at the end of the arm does everything. It picks up Coral and Algae and scores both, forward or backward (p. 8).
- The pivot is offset from the arm, so the arm lies very low when stowed (p. 9).
- The climber rides a carriage along the outside of the arm (p. 7).
- Arm length was added behind the pivot, instead of making the chassis longer (CD #135).

## What the team aimed for

| Item | Value | Where |
| --- | --- | --- |
| Every movement | 0.25 to 0.5 s | p. 2 |
| Center of gravity when driving | below 7 | p. 3 |
| Center of gravity, final Coral driving pose | about 8.5, estimated | CD #96 |
| Weight without battery and bumpers | 90 lb, which the team chose to give up | p. 2 |
| Climb | under 2 s | p. 3 |

To size a gearbox, the team aims for under 20 A per motor and 0.25 to 0.5 s per movement. Endgame mechanisms may draw 40 to 50 A (CD #218).

## Drivebase

| Item | Value | Where |
| --- | --- | --- |
| Frame tubes | 2 x 1 | p. 5 |
| Modules, most of the season | SDS MK4i, L2, eight X60 | p. 5 |
| Modules, championship | MK5 prototypes, four X60 drive and four X44 steering, wheels 2.25 wide | p. 5 |
| Ballast, front rail | 10 lb solid brass bar | p. 5 |
| Ballast, back rail | brass bar added for the championship, about 5 lb in the binder and 5.5 lb in the thread | p. 5, CD #140 |

The front bar balances the arm (p. 5).

## Pivot

| Item | Value | Where |
| --- | --- | --- |
| Pivot motors and ratio | three X60, 120.83:1, last stage #35 chain | p. 6 |
| Pivot time | 90 degrees in 0.32 s, worked out | CD #218 |
| Axle | dead axle, arm comes off with one bolt | p. 6 |

The pivot and extension gearboxes are nearly identical and sit together on the A-frame (p. 6). The A-frame also has a cradle that softens the arm's landing (p. 6).

## Arm

| Item | Value | Where |
| --- | --- | --- |
| Type | two moving stages, cascade | p. 9 |
| Extension motors and ratio | three X60, 6.28:1, last stage #25 chain | p. 6 |
| Extension time | full travel in 0.37 s, worked out | CD #218 |
| First stage drive | two #25 chains | p. 9 |
| Second stage drive | 3 mm UHMWPE string | p. 9 |
| Fixed tube | 3 square, 1/8 wall | CD #228 |
| First moving tube | 2.375, 1/8 wall, cut down from 2.5 x 3/16 | CD #13, CD #228 |
| Second moving tube | 1.875, 1/16 wall, cut down from 2 x 1/8 | CD #13, CD #228 |

- The extension sprocket shares the pivot's axle, so the motors stay on the A-frame (p. 9).
- Cutting the tubes down makes room for the chain without going up a tube size (CD #13).
- Plates are 7075. Box tube and rear bearing blocks are 6061 (CD #54).

## Intake and wrist

| Item | Value | Where |
| --- | --- | --- |
| Horizontal rollers | one X60 | p. 8 |
| Vertical wheels | four wheels, two X44 | p. 8 |
| Front wheels | 2 in compliant | CD #127 |
| Funnel wheels | 4 in compliant, on 1/2 hex | CD #127 |
| Algae roller | 1 in tube, later with 2 in compliant wheels | CD #127 |
| Lower and upper roller ratios | about 7.1:1 and 8.3:1 | CD #190 |
| Compression on Coral, as designed | 1/8 with 2.25 in wheels | CD #158 |
| Wrist | one X44, over 180 degrees | p. 8 |
| Wrist chains | three, all 12:38 | CD #122 |
| Wrist time | 180 degrees in 0.28 s, worked out | CD #218 |
| Weight | about 12 lb, down from about 15 | CD #106 |

- The vertical and horizontal wheels together turn Coral lengthwise for the high levels or sideways for the lowest (p. 8).
- The wheels later went from 2.25 in to 2 in with no other change, and it still worked (CD #158).

## Climber

| Item | Value | Where |
| --- | --- | --- |
| Grabber | one cage bar between two wheels, one X44 | p. 7 |
| Carriage | one X60, #25 chain, full travel in 0.57 s, worked out | p. 7, p. 9, CD #218 |

- The arm's pivot does the lifting, so there is no separate winch (p. 7).
- The carriage moves the hanging point to balance the robot. With a fixed point, the best estimate was only 0.5 to 1.5 of clearance (CD #280).

## Motors

20 in all (CD #142). Beyond the swerve that is six on the A-frame, two for the climber, three for the intake and one for the wrist (p. 6, p. 7, p. 8).

## What failed or changed

- The first intake ran on belts, which skipped. The wrist and front roller moved to chain (CD #127).
- The Algae roller was too far forward to take Coral against a wall, so it moved back twice (CD #127).
- One motor drove both funnel wheels, and Coral caught in the middle stalled. Two motors fixed it (CD #127).
- The rod that takes the intake's hits was a 1/4-20 bolt, then 3/8 steel. Both bent. A 1/2 steel rod held (CD #53).

The team shared prototype photos at https://photos.app.goo.gl/E9RLncRxG5rYGSpv9 (CD #127). These notes did not open them.

## Worked out from its numbers

Our arithmetic and reading, not the team's words.

- The arm tubes nest as 3, 2.375, 1.875. That leaves about 0.19 between the fixed tube and the first moving tube on each side, and 0.125 between the two moving tubes.
- A heavy arm on one end needs weight on the other. Leave room in a frame rail for it.

## What the source does not say

- Frame length and width.
- Height of the robot or of the pivot.
- Arm lengths and travel in inches.
- Tooth counts of the pivot and extension sprockets.

The team released its CAD. These notes did not open it.
