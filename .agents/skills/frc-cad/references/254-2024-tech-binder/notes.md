# Team 254, 2024 technical binder (Vortex)

## Source

- Binder: https://media.team254.com/2024/10/8f2607a0-2024-Tech-Binder.pdf (22 pages). Printed page numbers match the PDF's.
- The team's answers about it: https://www.chiefdelphi.com/t/472576. "CD #41" below means post 41 there.
- Turret prototypes: https://www.chiefdelphi.com/t/462385, cited as "turret thread".
- Read on 2026-12-25.
- Game: Crescendo. The robot shoots foam rings (Notes) at a high goal, drops them in a low one, and climbs a chain.
- Sizes are in inches, as the source gives them.

## Pictures

Whole pages of the team's own documents. Read the sizes written on them, and measure nothing off a picture.

- [robot](pictures/robot.jpg): the whole robot, with each mechanism named (p. 9).
- [drivebase](pictures/drivebase.jpg): frame, modules and battery (p. 10).
- [intake](pictures/intake.jpg): under-bumper intake (p. 11).
- [turret](pictures/turret.jpg): turret and its mount tubes (p. 12).
- [feeder](pictures/feeder.jpg): feeder around the turret (p. 13).
- [shooter](pictures/shooter.jpg): shooter and hood (p. 14).
- [amplifier](pictures/amplifier.jpg): Amplifier (p. 15).
- [climber](pictures/climber.jpg): climber (p. 16).

## Layout

- The intake sits under the front bumper. The Amplifier, a short elevator with rollers, stands above it on the same side plates (p. 9, p. 11, p. 15).
- The turret is in the middle, on two tubes across the frame. The shooter stands on it (p. 9, p. 12).
- The feeder is a round flat channel around the turret, resting on the swerve modules (p. 13).
- One climber arm lies along each side, low, above the bumper (read by eye from the p. 9 photo).
- The battery is at the end away from the intake, to balance it (p. 10).

Path of a Note: under the bumper, around the turret, up into the shooter's first stage, where it waits. For the Amplifier everything reverses, and a small one-way flap sends the Note up instead of back out (CD #62).

Why this shape: the Note rolls around the turret, so the shooter can keep aiming while a Note comes in from any angle (p. 13).

## Drivebase

| Item | Value | Where |
| --- | --- | --- |
| Frame | 27 x 27, 1/4 plates on left and right | p. 10 |
| Frame tubes | 3 x 1 x 1/8 aluminum | p. 10 |
| Bellypan | 1/8 aluminum, pocketed, 1/2 above the floor | p. 10 |
| Modules | SDS MK4i, L3 ratio, 18 ft/s, 4 in neoprene-tread wheels, Kraken drive and steering | p. 10 |
| Motors on the robot | 19 | p. 10 |
| Weight at the championship | 125.4 lb | CD #41 |

The 3 tall tubes are there to drop the bellypan and lower the center of gravity (p. 10).

## Intake

| Item | Value | Where |
| --- | --- | --- |
| Side plates | 1/4 aluminum, shared with the Amplifier | p. 11 |
| Front stiffener | 1/4 plate and a solid 1 x 1 7075 bar | p. 11 |
| Front roller | 2 in mecanum wheels on 1/2 hex | p. 11 |
| Kicker and upper rollers | 1.125 OD, 1/32 wall aluminum, silicone cover | p. 11 |
| Redirect roller | 3 OD, 1/16 wall polycarbonate, silicone cover | p. 11 |
| Angled centering wheels | 3 OD, 3D printed, dead axle | p. 11 |
| Drive | 1 Kraken, about 15 ft/s at the surface | p. 11 |

- It is fixed under the bumper so that hits do not break it (p. 8).
- Its surface speed is below the drive's top speed on purpose. The motor needed torque to bend the Note around corners, and a Note does not roll like a ball (CD #21).

## Turret

| Item | Value | Where |
| --- | --- | --- |
| Range | 720° | p. 12 |
| Mount tubes | 1.5 x 1.5 x 1/8 | p. 12 |
| Bearing | thin section, 8 ID | p. 12 |
| Drive | 1 Kraken, 14:52T 20DP, then 10:125T 10DP | p. 12 |
| Output gear | 1/4 plate, also the base of the feeder rollers | p. 12 |

- The wire chain is 3D printed and lies on a polycarbonate shelf between the bellypan and the turret (p. 12).
- Its profile was made about 3/8 taller than the original, to hold more wires and stay narrow (turret thread #21).

## Feeder

- Walls are 1/16 polycarbonate with Teflon tape, held to the module tops with hook-and-loop so they lift off (p. 13).
- 2 in REV Stealth Wheels roll the Note around (p. 13).
- 2 Krakens drive them, through 15:18T then 15:15T belts. Two motors let it change direction, which clears jams and picks the short way around (p. 13).
- The gap is about 8 between the outside of the feeder wheels and the inside of the polycarbonate wall. The Note rolls in that gap like a ball in a bearing (turret thread #19).

## Shooter and hood

| Item | Value | Where |
| --- | --- | --- |
| Stage 1 rollers | 2.8 OD, printed, nitrile tread | p. 14 |
| Stage 1 drive | 1 Kraken, 12:30T then 15:30T belts | p. 14 |
| Stage 2 wheels | 3 OD Stealth Wheels, 2.5 urethane wheels, 2.5 printed wheels with grip tape | p. 14 |
| Stage 2 drive | 1 Kraken on top, 1 on the bottom, 32:18T pulleys | p. 14 |
| Shot angle | 10° to 50° above horizontal | p. 14 |
| Hood drive | 1 Kraken, 14:48T, 15:36T, then a 10:160T sector gear | p. 14 |

- The mixed wheels put spin on the Note so it flies flatter and farther (p. 14).
- The backing plate is bent 1/32 aluminum, with a printed ramp that moves with the hood (CD #10).
- Heavy rubber wheels became light printed ones plus large aluminum flywheels. That kept the inertia for shots in a row at less weight (CD #91).

## Amplifier

| Item | Value | Where |
| --- | --- | --- |
| Travel | 17, in under 1 s | p. 15 |
| Uprights | 1 x 1 x 1/16 aluminum | p. 15 |
| Carriage plates | 1/4, with 3/4 bearings and Teflon | p. 15 |
| Lift drive | 1 Kraken, 11:36T, 18:15T, then a 15:15T lifting belt | p. 15 |
| Lift belts | two, 110T, 5 mm HTD | CD #41 |
| Rollers | 1 OD, 1/16 wall, polycarbonate or aluminum, grip tape | p. 15 |
| Roller drive | 1 Kraken, 12:30T belt | p. 15 |
| Carriage weight | 8.2 lb | CD #41 |

- Both sides are driven through a jackshaft, so the wide carriage does not bind. The shaft runs through the middle of the 3 in redirect roller, which saves a shaft's worth of space (CD #41).
- Plates were lighter than a tube carriage and hold the rollers directly (CD #41).

## Climber

- Two arms of 1 x 1 x 1/16 tube, lifted by 15 lb gas springs, with 3/16 aluminum hook plates (p. 16).
- 1 Kraken winches rope onto a 1/2 hex shaft, through 11:40T then 14:42T (p. 16).
- It lifts the robot 16 off the floor in about 1 s (p. 16).

## Prototyped, failed or changed

- The feeder prototype was one large base plate with rows of holes, to vary the ring diameter and compression (turret thread #19).
- The shooter in the binder is the second one (p. 14).
- Some Notes tore when the intake and feeder ran at different speeds. Matching the speeds fixed it (turret thread #19).
- Grip tape came off one Amplifier roller to make the Trap shot repeatable (CD #58).
- A Note stored bent before a match flew worse, so it was stored flat in the elevator (turret thread #26).
- Dead axles only suit rollers of about 1 OD or more. Smaller ones need live axles (CD #58).

## Worked out from its numbers

Our arithmetic and reading, not the team's words.

- A 125T 10DP gear has a 12.5 pitch diameter. Block the turret as a disk of about 12.7 across.
- Total ratios work out to about 46:1 for the turret, 132:1 for the hood and 10.9:1 for the climber.
- 19 motors is 8 on the drive and 11 elsewhere: intake 1, turret 1, feeder 2, shooter 3, hood 1, Amplifier 2, climber 1. That matches the pages.
- With 8 of gap around the feeder wheels, the round channel uses nearly the whole frame. Place it first.

## What the source does not say

- Overall height, bumper size, and the height of the turret plate or feeder floor.
- Whether the frame size includes the side plates.
- Roller positions, center distances and intake compression.
- Spacing of the shooter wheels and compression on the Note.
- Climber arm length and pivot position.
- Amplifier upright length.
