# Team 254, 2023 technical binder (Breakdown)

## Source

- Binder: https://media.team254.com/2023/10/90bc07c6-2023-Tech-Binder-V6.pdf (22 pages). Printed page numbers match the PDF's.
- The team's answers about it: https://www.chiefdelphi.com/t/443167. "CD #39" below means post 39 there.
- Read on 2026-12-25.
- Game: Charged Up. The robot moves cones and cubes from a feeder shelf or the floor to a three-level grid, then balances on a tilting platform.
- Sizes are in inches, as the source gives them.

## Pictures

Whole pages of the team's own documents. Read the sizes written on them, and measure nothing off a picture.

- [layout-sketches](pictures/layout-sketches.jpg): early blocks and side sketches of the layout they built, and a sketch of balancing (p. 8).
- [robot](pictures/robot.jpg): the whole robot, with each mechanism named (p. 9).
- [drivebase](pictures/drivebase.jpg): frame, modules and battery (p. 11).
- [elevator](pictures/elevator.jpg): elevator with its A-frame (p. 12).
- [laterator](pictures/laterator.jpg): laterator (p. 13).
- [intake-prototypes](pictures/intake-prototypes.jpg): the four intakes they tried (p. 14).
- [roller-claw](pictures/roller-claw.jpg): roller claw (p. 15).
- [floor-intake](pictures/floor-intake.jpg): floor intake (p. 16).
- [forks](pictures/forks.jpg): forks (p. 17).

## Layout

- The elevator stands vertical at the back of the frame. The laterator (a sideways telescoping arm) rides on it and reaches forward over the robot. The floor intake slides out of the front, above the bumper. The forks ride on the back of the elevator (p. 9).
- Intake and scoring are on the same side (p. 9, CD #8).
- The battery sits in the middle of the bellypan (p. 11).

Why this shape: the team planned to drive straight into the feeder shelf over and over, so the arm had to go "up and in" without sticking out. That put a vertical elevator at the back, which needed a long reach, which needed three stages (CD #8). It also left room at the front to change the intake (CD #37).

## Drivebase

| Item | Value | Where |
| --- | --- | --- |
| Frame | 26 x 26 | p. 11 |
| Real frame perimeter with 1/4 side plates and corner spacers | 26.5 x 26.5 | CD #105 |
| Inside of the bumper wood | 26.75 x 26.75 | CD #105 |
| Modules | SDS MK4i, L3 ratio, 18 ft/s, 4 in nitrile-tread wheels, Falcon 500 for drive and steering | p. 11 |
| Bellypan | 1/8, pocketed | p. 11 |
| Ballast | two steel bellypans, 15.5 lb each | p. 11 |
| Steel bellypan thickness | 1/8 each | CD #41 |
| Weight without battery and bumpers | 115 lb | CD #156 |

## Elevator

| Item | Value | Where |
| --- | --- | --- |
| Type | one stage, belt driven | CD #39 |
| Travel | 41.5 in, in 0.4 s | p. 12 |
| Motor and ratio | 1 Falcon 500, 4.64:1 | p. 12 |
| Gears | 12:26 then 14:30 | CD #6 (picture) |
| Drive pulley | 24T, 5 mm HTD | p. 12 |
| Belt | 9 mm wide, 5 mm HTD, open ended | CD #39 |
| Uprights | 2 x 1 x 1/16 tube, with an A-frame and crossbars | p. 12 |
| Carriage side plates | 3/16 | p. 12 |
| Carriage top plate | 5/16 | CD #39 |
| Carriage bearings | 3/4 OD, 1/4 ID, stacked in pairs | CD #39 |
| Load used in the calculation | 15 lb | CD #6 (picture) |
| Camera at the top | tilted 40° down | p. 12 |

- The gearbox sits between the uprights at the bottom. The belt runs up the back, to keep weight rearward and out of the way (p. 12, CD #84).
- The carriage rolls on the inside faces of the uprights. The fork carriage slides on the outside faces of the same tubes (CD #39).
- The carriage starts a match about two thirds of the way up, on a kickstand (CD #39).

## Laterator

| Item | Value | Where |
| --- | --- | --- |
| Type | three moving stages, cascade rigged, belt driven | p. 13, CD #34 |
| Tilt | 15° up | p. 13 |
| Total travel | 49.875 | p. 13 |
| Travel of each stage | 16.625 | CD #106 (picture) |
| Tubes | 1 x 1 carbon fiber | p. 13 |
| Tube inside and wall | 1 ID, 0.04 wall | CD #56 |
| Drive pulley | 18T, 5 mm HTD | p. 13 |
| Rollers | PEEK bushings, 3/8 OD, 1/4 ID, on dowel pins | p. 13, CD #6 |
| Motor | 1 Falcon 500 | p. 13 |

**The binder's gearing is wrong.** Page 13 says 3.75:1 and 0.18 s. The team later said so and posted what they built: 11:30 then 18:42, which is 6.36:1, at about 0.30 s loaded (CD #106). Use the later numbers.

Why cascade: the stages overlap most at middle positions, which is stiffer, and the light carbon stages made the extra moving mass matter less (CD #34).

## Roller claw

- 3 in flex wheels, 1/2 tall, center pieces and hold cubes. 2 in Fairlane rollers, 1/2 tall, grip cones (p. 15).
- Two arms flip back to make room for a cube, or go over center to hold a cone at three points (p. 15).
- Mounted 16° downward (p. 15).
- 1 Falcon 500 through 1:3.5, then 18T pulleys and 5 mm HTD belts (p. 15).

## Floor intake

| Item | Value | Where |
| --- | --- | --- |
| Roller | one, 1.25 OD, 1/8 wall polycarbonate, dead axle, grip tape | p. 16, CD #68 |
| Roller drive | 1 Falcon 500, 12T:18T, 5 mm HTD belt | p. 16 |
| Deploy | rack and pinion, straight out over the bumper | p. 16 |
| Deploy drive | 1 Falcon 500, 3.3:1, then 18T:18T | p. 16 |
| Jackshaft and pinions | 3/8 hex, 10T 10DP | p. 16 |
| Side plates | two stacked 1/4 polycarbonate plates a side, rack cut in one | p. 16 |
| Height of the rack plates | 1.375 | CD #68 |
| Whole weight | 8 lb | CD #68 |

The team would now cut the rack into both plates, because the teeth skipped in hard hits (CD #150, #180).

## Forks

- Carbon fiber rods pivot down at the back and go under a partner (p. 17). The binder says 1/2 in rods (p. 17). A later post says 5/8 OD (CD #69). The source does not settle it.
- Travel is 6.75 in, in 1 s, from 1 Falcon 500 through 14.6:1 to a 1 OD drum and Dyneema rope (p. 17).
- Surgical tubing pulls the carriage up (p. 17).
- Fork side plates are solid 1/4 aluminum, after the pocketed pair bent (CD #69).

## Prototyped, failed or changed

- Four intakes were tried: a two-roller claw, a two-roller floor intake, a pinching claw and the articulating roller claw (p. 14).
- Stiffness was the limit all year, mostly side sway when the drive stopped or turned. Fixes were a middle crossbar, a thicker top crossbar, a thicker carriage top plate and the steel bellypans (CD #37, #80, #84).
- Carbon tubes broke, mostly at drilled holes. The team put 1 OD, 0.03 wall aluminum tubes inside, and would use a wall near 0.060 and no holes next time (CD #56).
- The team would move the elevator forward next time, to about halve the overhang at the high positions (CD #37).
- The A-frame should have reached further forward and higher (CD #80).
- By the championship the forks were seldom needed (CD #6).

## Worked out from its numbers

Our arithmetic and reading, not the team's words.

- 6 motors run the mechanisms: elevator, laterator, claw, forks, and two in the floor intake. With 8 on the drive that makes 14.
- For a block model, three stages of 16.625 travel plus overlap set the arm's stowed length. Do not size it as one 50 in slide.
- Leave a full-width slot above the front bumper for the 1.375 rack plates.

## What the source does not say

- Overall height, bumper height and thickness, and ground clearance.
- Upright length, the gap between uprights, and how far the elevator stands from the back rail.
- Laterator tube length and overlap.
- Floor intake travel, roller width, and roller compression on either game piece.
- Center distances, and claw arm length and angles.
- Fork length.
