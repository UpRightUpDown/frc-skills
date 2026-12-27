# What each feature takes

Read from the team's code on 2026-12-25. The feature's own dialog is the final word, because the code can change. A feature placed by a tool or a script runs without its dialog's help: nothing is detected for you, so give every parameter in the tables.

## Power Transmission (`powerTransmission`)

Turns pitch circles into plain disks, smooth bands and round shafts, and puts them all into one closed composite named "Power Transmission N". The drives are 5 mm HTD belt, #25H chain, #35 chain, and gears of any DP.

Top level:

| Parameter | Value |
| --- | --- |
| `stages` | the list below |
| `layers` | the list below. Number 1 is the first |
| `overrideBasePlane`, `basePlane` | false, unless the drive must start from another parallel plane |

Each stage:

| Parameter | For | Value |
| --- | --- | --- |
| `circles` | all | Gears: any number of circles in one plane. Belt and chain: one or two. Shaft: points or circle centers |
| `transType` | all | `GEAR`, `BELT`, `CHAIN`, `SHAFT` |
| `layer` | all | Number of the layer the stage starts on |
| `width`, `dp` | gear | 0.5 in and 20 unless you need others |
| `pulleyWidth`, `beltWidth` | belt | 0.5 in and 9 mm. For a 15 mm belt make the pulley 0.75 in |
| `chainPitch`, `sprocketWidth` | chain | `A25` or `A35`, and 0.5 in |
| `shaftType` | shaft | `HEX_1_2`, `HEX_3_8`, `MAXSPLINE` or `CUSTOM` |
| `customShaftDiameter` | custom shaft | the diameter, such as 0.875 in for a dead axle. It is drawn solid |
| `endLayer` | shaft | Layer where the shaft ends |
| `spacers` | shaft | true makes it 1/4 in larger, to stand for spacers |
| `useIdler`, `idler`, `idlerInside`, `idlerToothed` | belt, chain | One extra circle. A toothed one is a pitch circle, a smooth one its outside |
| `disableValidation` | all | false |

Each layer:

| Parameter | Value |
| --- | --- |
| `layerName` | "Layer 1", "Layer 2" and so on. The dialog hides it, but it must be there |
| `reference` | a plane or mate connector to start from, or empty for the sketch plane |
| `offset` | distance along the sketch plane's normal. It may be negative |

- A stage grows from its layer along the normal. On the Front plane that is toward -Y, the robot's right.
- A band sits in the middle of its wheels' width. #35 chain is 0.472 in wide and #25H is 0.359 in.
- A shaft runs from its layer to `endLayer`, and grows to cover wheels on it that it touches. To carry it through a plate, add a layer at the plate's far face.
- It warns when a circle is not a whole tooth count, when gears bind or do not mesh, when a belt or chain does not fit, when a chain has an odd number of links, when parts of two stages overlap, and when a shaft runs through a wheel.

A motor to a roller, one belt and two shafts:

```
params: {
  stages: [
    { circles: ["<motor circle>", "<roller circle>"], transType: "BELT", layer: 1, pulleyWidth: "0.5 in", beltWidth: "9 mm", useIdler: false, disableValidation: false },
    { circles: ["<roller circle>"], transType: "SHAFT", shaftType: "HEX_1_2", layer: 1, endLayer: 2, spacers: false, disableValidation: false }
  ],
  layers: [
    { layerName: "Layer 1", offset: "0 in" },
    { layerName: "Layer 2", offset: "1.25 in" }
  ],
  overrideBasePlane: false
}
```

How it behaves:

- A pulley without its belt is a `BELT` stage with one circle. The band then comes from the Belt feature.
- Two equal gears that both pinions drive can mesh with each other. The feature draws them overlapping by their teeth, without a warning.
- Its closed composite opens with a `deleteBodies` feature that has `compositePartOption: "DISSOLVE"`. The parts can then go in the composite of the body they move with.
- Give every parameter of every stage, also the ones for another kind.

## Origin cube (`originCube`)

| Parameter | Value |
| --- | --- |
| `createOriginCube` | true, unless given |
| `locationOverride` | true only where the Part Studio has solids already. Without it the feature warns that it should be first |

Its functions and their use: [the skill](SKILL.md#the-origin-cube).

## Belt (`htdBelt`) and Chain (`rollerChain`)

| Parameter | Value |
| --- | --- |
| `beltType` | belt: `SINGLE`, `DOUBLE`, `RUBBER` |
| `chain` | chain: `ANSI_25`, `ANSI_35` |
| `guides` | a list in the order the band passes: `circle`, `side` (`INSIDE`, `OUTSIDE`), `kind` (belt: `PULLEY`, `IDLER`; chain: `SPROCKET`, `IDLER`) |
| `width` | belt only, 9 mm or 15 mm. A rubber coated belt is always 15 mm |
| `hasOffset`, `offsetType`, `offsetDistance`, `offsetOpposite` | how far the middle of the band sits from the sketch plane |
| `skipValidation` | false |

A belt whose ends are clamped, such as an elevator's, is a closed loop too: let it run through both clamping places with `skipValidation: true`, then cut the piece between them. One loop of nine guides worked, with idlers on both sides. Its name shows the tooth count and changes with the layout.

Chain is centered on its plane. When the loop does not fit, the message gives the two center distances that do. Both features give their part a name and a color, so set the subsystem's color afterward.

## Multi-extrude (`multiExtrude`)

The standard extrude, run once for each region, so that regions that touch become separate parts. It takes the parameters of `extrude`. Use `bodyType: "SOLID"` and `operationType: "NEW"`.

## Pulley (`htdPulley`) and Sprocket (`sprocket`)

For detailed CAD. `location` takes a mate connector, a plane or a pitch circle. A pitch circle sets the tooth count by itself, and `teeth` is then ignored. To give `teeth`, pick the flat end of the shaft.

| Parameter | Pulley | Sprocket |
| --- | --- | --- |
| Teeth | `teeth`, 12 to 200 | `teeth`, 7 to 150 |
| Chain | | `chain`: `ANSI_25`, `ANSI_35` |
| Width | `width`, 3/8 in unless given, without flanges: 0.625 in comes out 0.75 in long | `width25` up to 0.110 in, `width35` up to 0.168 in |
| Bore | `bore`: `HEX_1_2`, `HEX_3_8`, `MAXSPLINE`, `HXL`, `ROUND` with `boreDiameter`, `SPLINE_XS`, `NONE` | the same |
| Other | `flanges`, `flangeHeight`, `flangeThickness` | `mountingHoles` with `holeCount`, `holeCircle`, `holeDiameter`, and `chamfer` |
| Place | `symmetric`, `oppositeDirection`, `hasOffset` with its distance. `offsetOpposite: true` moves it back along the shaft | the same |

## Hex shaft (`hexShaft`)

For detailed CAD. `shaftType` is `ROUNDED_HEX_1_2`, `ROUNDED_HEX_3_8`, `HOLLOW_HEX_1_2`, `HEX_LITE_1_2` or `HEX_LITE_3_8`. `location` takes a sketch point, circle, plane or mate connector. `endBound` is `BLIND` with `depth`, or `UP_TO_NEXT`, `UP_TO_SURFACE`, `UP_TO_BODY`, `UP_TO_VERTEX`. Each end can be tapped (`firstEndTapped`), grooved (`firstEndSnapRing`) or captive (`firstEndCaptive`). `symmetricEnds` copies the first end to the other.

## Not used in a block

Internal Thread, Surface text and Print mass are for detailed parts. Delete sketches removes every sketch in the studio, which breaks the link to the layout. Multi-revolve is the revolve twin of Multi-extrude.
