# How each part is made

| Part | Made by | Drawn as |
| --- | --- | --- |
| Motor, swerve module, planetary gearbox, elevator bearing block, electronics | Derived from the library's [block models](#library-block-models) | the library part |
| Battery | Derived from the library: "Robot Battery" | the library part |
| Gear, pulley, sprocket, shaft | [Power Transmission](../team-features/SKILL.md) | plain disks, round bars |
| Belt, chain | Power Transmission, where its path decides the packaging: past a pivot, a roller or a plate | smooth band |
| Belt or chain on a path that is already standard and hits nothing, such as an elevator's | not drawn, and neither are its idlers | |
| Dead axle, large round shaft | Power Transmission, shaft with a custom diameter | round bar, no longer than the plates that hold it |
| Tube | Extrude. Multi-extrude when tubes of one sketch touch | solid bar at its outside size and true length, also when a belt runs inside it |
| Plate | Extrude | true thickness, and an outline that wraps what it holds: by [plates](../plates/SKILL.md). No holes, except where a part of another body passes through |
| Standoff | Extrude, all of one gearbox in one sketch | round bar, 3/8 in diameter. It sets the plate's outline |
| Nut strip that a plate or bracket stands on | Extrude | solid 3/8 in bar, because it sets the plate's layer |
| Tie rod | Extrude | round bar, 0.955 in diameter |
| Hard stop | Extrude: see [Hard stops](#hard-stops) | a plate of its own on the tube |
| Cable chain | Extrude | one smooth band: two straight runs and the bend between them, at its true width and thickness |
| Roller, wheel | Extrude | cylinder at its size before it is squeezed |
| Bent sheet, hopper wall, funnel | Extrude, thin | true thickness along its path. A curved sheet is curved, with the ribs that hold it |
| Block that joins two plates at a right angle | Extrude | solid block |
| Turret ring | Extrude | a stack: the fixed plate, the turning plate, the guide rollers between them, and the belt to the motor |
| Bumpers, covers, outside panels, a hopper extension | Extrude | true thickness in place, 40% opaque, so that what is behind them shows |
| Game piece, limit, reserved space | Extrude or revolve | true size, magenta, in "Layout" |
| Bolt, rivet, snap ring, bearing in a plate, spacer on a shaft | not drawn | the gap for it is |
| Belt tensioner, ratchet, flange, printed belt guide | not drawn | |
| Wire, corner fillet, lightening pocket, tube wall, bolt hole, bearing hole | not drawn | |

## Library block models

The library keeps a block model of each large bought part in one document, "Block Models": `https://cad.onshape.com/documents/5e3874e07384706ec3840340/v/02eddefbbbe47c0aa22dae87`. [onshape.md](onshape.md#library-parts) says how to bring one in and place its copies.

| Part | Tab, `/e/...` | Settings |
| --- | --- | --- |
| <a id="block-motor"></a>Motor | "Block Motor", `c0895459c41bc1da9850fd7e` | "Motor": "Kraken X44". "Has Spacer" and "Has Pinion": false, because the pinion comes from Power Transmission |
| Swerve module | "Block Swerve - WCP Swerve X2", `8159ee9baeb13016950044ba` | "Configuration": "X2c Left" or "X2c Right". "Steer Motor": "Kraken X44", because X2c does not build with another. "Drive Motor": "Kraken X60". "Plate Offset": "2.875 in" |
| Elevator bearing block | "Block Model Elevator Block (WCP)", `01c45f4fa0110cf554e4d26e` | "Block Type": "Corner Bearing Block", the one without idlers |

It also has blocks for MAXPlanetary, PlanetaryX, electronics, and the SDS, REV and Thrifty modules.

- A module's origin is the outer corner of the frame at the top of its tubes, 3.75 in above the floor. Seen from above, X2c Left fits the corner at +x, -y as it is, and the one across from it turned by 180 degrees about z. X2c Right fits +x, +y turned by 90, and the one across from it turned by 270. They belong to the drivebase composite.
- A motor's origin is on its mounting face, with the shaft along +z and the body behind it. Turn its terminal bump to where the wires leave. It makes the motor wider than its circle.

| | Kraken X44 | Kraken X60 |
| --- | --- | --- |
| Body | 1.732 in diameter, 2.953 in long | 2.367 in diameter, 2.94 in long |
| Terminal bump, the full length of the body | 1.0 in from the axis | 1.31 in from the axis |

## Hard stops

A hard stop is a plate on the face of a tube, made to be hit. Two of them meet at the end of the travel, one on each body.

- It has a flat contact face, square to the travel. From there a flat ear, 1/2 in tall, reaches across the gap to 1/32 in from the next tube.
- Above the ear, one side slants back to a round top of 3/16 in radius, and the other side stays on the tube. 11/16 in of the width lies on the tube.
- Ours are 1/4 in thick, 0.906 in wide and 2.19 in tall. Where there is little room they are 1 in tall.

Rollers, a bearing block, a crossbar, the edge of a round corner and a mate limit are no stop.

## Parts that follow the layout

- Take lines, centers and depths from the layout, [tied to it](onshape.md#make-the-parts). A size that is typed a second time is a mistake. Type only a thickness, such as 1/4 in of plate.
- A bracket on a bought part takes its bolt holes from that part, such as the mounting holes of a swerve module.
- Shafts pass through solid plates, also at a pivot. Cut an opening only where a part of another body moves through, such as the curved slot for a limit bolt.
- A part that does not move is "Static" in its name: "Intake Static Plate".

## Thickness and size to start from

Take these from [our standards](../frc-cad/standards.md), and what is not there from [numbers.md](../frc-cad/references/numbers.md): plates, tubes, rollers, axles, bash bars and gaps, each with the team that used it. A motor needs its whole length free, and room to slide out.
