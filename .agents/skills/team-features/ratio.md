# The ratio of a drive

`scripts/ratio.mjs` takes the job of a drive and gives its ratio, with gears that WCP sells. It then has [ReCalc](https://reca.lc) simulate the same drive, and prints a link that opens the calculation there. ReCalc needs no account and gets only the numbers.

## 1. Collect the job

| Number | Where it comes from |
| --- | --- |
| Load | the weight of everything that moves with the joint or carriage: its parts, its motors and the game piece. Before the parts exist, add up the weights of the bought ones, and estimate the plates and tubes from their size |
| Distance | from the joint to the center of mass of that load, not to the tip |
| Angles, travel | the pose table of the [master sketch](../master-sketch/SKILL.md). Angles are measured from horizontal |
| Time | 0.25 to 0.5 s for a movement, which is what 2910 aims for |
| Drum | the pitch diameter of the pulley or sprocket that pulls the elevator |
| Roller speed | twice the top speed of the drivebase, which is ReCalc's rule |
| Flywheel speed | from the shot. The ball leaves at about half the wheel's surface speed when one wheel throws it against a hood, or at about all of it between two wheels |
| Motor | from [our standards](../frc-cad/standards.md#motors-electronics-and-weight) |

## 2. Run the script

```
node .agents/skills/team-features/scripts/ratio.mjs joint --load 12 --dist 10 --from 0 --to 110 --last 16:60
node .agents/skills/team-features/scripts/ratio.mjs lift --load 25 --travel 50 --drum 1.504 --rise 2 --stage 6 --motor x60 --count 2 --limit 60 --time 0.8
node .agents/skills/team-features/scripts/ratio.mjs roller --diameter 2 --speed 30
node .agents/skills/team-features/scripts/ratio.mjs wheel --diameter 4 --speed 70 --weight 3 --motor x60 --count 2
```

- `--last` is the last stage, as teeth. A joint needs one: take the largest sprocket or gear that fits.
- `--flat` is for a turret, which gravity does not turn. Its distance is the radius of gyration, about 0.7 of the radius for an even disk.
- `--rise 2` is for a cascade elevator, whose carriage moves twice as far as the belt. `--stage` is then the weight of the stage that the belt pulls.
- `--limit` is the current limit of each motor, 40 A unless given. `--hold` is the most it may draw to stand still, 20 A unless given.

For a joint or a lift it gives the lowest ratio that holds 1.25 times the load within `--hold`, and moves it both ways within `--time`, with braking. The margin, the two currents, 5% loss for each stage, at most 5:1 in one stage, and a flywheel at 80% of the motor's free speed are our own choices.

## 3. Choose the gears

Take the first line whose gears fit: the shaft of the second gear clears the motor's body, and every wheel clears the shafts it does not ride on. Then lay each stage out with `drive.mjs`.

WCP's pinions with 8 to 11, 13 and 15 teeth, and its 14 and 15 tooth hex gears, are left out. They are cut for the center distance of a bigger gear: a 10 tooth pinion needs the distance of a 12. Some of the others are sold both ways, such as the 12 and the 14: order the one without "Center Distance" or "CD" in its name. The pitch circle that gives Power Transmission their teeth would put the shafts too close together.

**Pass:** the ratio of the tooth counts you drew is between the lowest and the highest that the script gave, and ReCalc agrees. For a lift without `--stage`, and for a wheel, its time is within 10% of the script's. For a joint it is quicker, because it does not brake. For a cascade with `--stage` it is slower, because it can take the stage's weight only as load.

When the script says that no ratio does the job, tell the user what it says would help. Do not lower the load to get an answer.

## 4. Check it when the parts exist

Read the weight and center of mass of the moving parts from Onshape's mass properties, add what a block leaves out, and run the script again. If the ratio you drew is now outside its range, change the gears before anyone details them.

Give the user the load, the distance, the ratio, the teeth and the ReCalc link, and say which numbers were estimates.
