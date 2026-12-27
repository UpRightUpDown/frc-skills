# Our standards

What we build with. Use these unless the user asks for something else, and tell them when you leave the list. For ratios, gaps and sizes on other teams' robots, see [numbers.md](references/numbers.md).

## Where parts come from

1. **West Coast Products (WCP)** first, for every bought part. Take the library part with "(WCP)" in its name, or set its vendor to West Coast Products.
2. **Fabworks** cuts and bends our aluminum.
3. **Bambu 3D printers** make everything else.

Design no part that needs a mill or a lathe. When WCP does not sell a part, take what the library has and tell the user.

## Bolts and rivets

| | Use | In the library |
| --- | --- | --- |
| Bolt | #10-32, button head | "#10-32 Bolt (WCP)" |
| Nut | thin nylock | "#10-32 Nut", type Thin Nylock |
| Rivet | 3/16 in, in the same holes | "3/16" Aluminum Blind Rivet (WCP)", grip range by what it joins |
| Clearance hole | **0.196** | |
| Hole to tap #10-32 | **0.159** | |

- **Bolt by default.** Gussets and bellypans are mostly riveted, with one or two bolts in each.
- **Every plate and gusset has at least one bolt.** Rivets are weak in shear, and the bolt holds the joint tight.
- A flat head goes only where a button head would hit something. Say what.

## Structure

| Part | Standard |
| --- | --- |
| Tube | 2 x 1 or 1 x 1, 1/16 in wall. 1/8 in wall where the load is high. 0.196 holes every 0.5 in |
| Gusset | Bought: "Bracket/Gusset (WCP)", about 0.09 in thick. The library's model is 0.098 |
| Flat plate | 6061-T6 in 1/8, 3/16 or 1/4 in. How it is drawn: [plates](../plates/SKILL.md) |
| Bellypan | 0.09" |
| Standoff | "#10-32 Aluminum Standoff - 3/8" Hex (WCP)", 2 to 8 in in whole inches. Set the gap between two plates to a length that is sold |
| Nutstrip | "Nut Strip (WCP)", in the open corner between two plates, never inside a tube |

## Shafts and bearings

| Part | Standard |
| --- | --- |
| Shaft | rounded hex: 1/2 in across the flats and 0.541 in across the corners, or 3/8 and 0.404. From the team's [Hex shaft](../team-features/parameters.md#hex-shaft-hexshaft) |
| Bearing | round bore for rounded hex, flanged: "Flanged Radial Bearing", vendor West Coast Products. 1.125 in outside for 1/2 in hex, 0.875 in for 3/8 |
| Bearing hole | the bearing's outside size, 1.125 or 0.875, with nothing added |
| Holding a bearing in | "Bearing Retention Hat (WCP)", where nothing on the shaft does it |
| On a motor shaft | "Motor Shaft Spacer - 8mm ID", "Shaft Adapter" for 1/2 in hex, "Shaft End Screw (WCP)" |

## Drives

| Part | Standard |
| --- | --- |
| Gears | 20 DP, bought. 10 DP for a large sector, rack or turret |
| Belt | HTD 5 mm, 9 mm wide. 15 mm only where 9 mm cannot carry the load |
| Pulleys | printed, from the team's [Pulley](../team-features/parameters.md#pulley-htdpulley-and-sprocket-sprocket), with flanges. From 24 teeth up, "3D-Print Insert" for 1/2 in hex (WCP) keeps the hex from rounding out the plastic |
| Pulley on a motor shaft, or under 24 teeth on hex | WCP's metal one. The insert is 1 in across and does not fit a smaller pulley |
| Chain | #25H. #35 for heavy joints |

How a drive is laid out: [team-features](../team-features/SKILL.md).

## Drivebase

**Swerve module:** WCP Swerve X2c, library part "WCP Swerve X2" with Style "Swerve X2c (Left)" or "(Right)". Measured on that part with the corner mount, a Kraken X60 for drive and an X44 for steering:

| | Size |
| --- | --- |
| Wheel center to the outer faces of the frame tubes | 2.5 in, both ways |
| Top of the frame tube, above the floor | 3.75 in. A 2 in tall tube then starts at 1.75 |
| Top of the module, above the floor | 6.51 in |
| Room along the frame from the outer corner | 7.32 in on the long side, 6.75 in on the other |

## Motors, electronics and weight

| | Standard |
| --- | --- |
| Motors | at most 18 on the robot, 8 of them in the swerve modules |
| Motor | Kraken X44. X60 for swerve drive, elevator, shooter and anything else that needs the power |
| Controller, power | SystemCore, REV PDH |
| Camera | Limelight 4: 3.15 x 1.89 x 1.28 in, four #10-32 bolts |
| Encoder on a hex shaft | "WCP Through Bore Encoder" |
| Cable chain | WCP-0157: 0.768 x 1.551 in outside, bend radius 1.1 in or more, #8-32 screws at its ends |
| Weight | 5 lb under the limit in the game's rules. Report it, and change nothing for it until the user asks |

## Bent parts

Make a part flat in 6061 if it can be flat. 6061 cracks when it is bent, so a bent part is 5052-H32. Limits from [Fabworks](https://www.fabworks.com/resources/guidelines/bending), read on 2026-12-26, for a 90 degree bend:

| Thickness | Inside radius | K factor | Shortest flange | Edge of a hole to the bend line | Longest bend |
| --- | --- | --- | --- | --- | --- |
| 0.125 | 0.080 | 0.420 | 0.500 | 0.375 | 119 |
| 0.187 | 0.166 | 0.420 | 0.708 | 0.531 | 79.75 |
| 0.250 | 0.157 | 0.427 | 0.883 | 0.662 | 54.5 |

- Start at 1/8 in. The flange is measured to where the outer faces would meet.
- Where a bend stops partway across the sheet, cut a relief as wide as the sheet is thick, and as deep as the inside radius plus the thickness.

## Cut parts

[Fabworks](https://www.fabworks.com/resources/guidelines/laser-cutting/sheet) holds 0.005 in on holes and outlines, and cuts up to 119 x 47 in. Leave the sheet's thickness between two cuts. Draw the true size: they allow for the laser's width.
