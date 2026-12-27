# frc-skills

Skills that teach an AI agent to do FRC CAD in Onshape, from the first layout to parts that are ready to order.

| Skill | For |
| --- | --- |
| [frc-cad](.agents/skills/frc-cad/SKILL.md) | The rules, our standards, and notes on how strong teams built their robots. Read first |
| [master-sketch](.agents/skills/master-sketch/SKILL.md) | The layout of a mechanism or robot, with every pose worked out in numbers |
| [block-cad](.agents/skills/block-cad/SKILL.md) | A mechanism or robot as blocks |
| [detail-cad](.agents/skills/detail-cad/SKILL.md) | A finished block turned into real parts |
| [plates](.agents/skills/plates/SKILL.md) | The shape of any plate, gusset or bracket |
| [team-features](.agents/skills/team-features/SKILL.md) | Gears, belts, chains, pulleys, sprockets and shafts, from the team's Onshape features |

## Use them

Open your agent in this folder. It finds the skills in `.agents/skills`, and Claude Code finds them through `.claude/skills`. To use them in another project, copy both folders to its root.

The skills say what to do in Onshape, and leave how to reach it to the tools your agent has. The scripts need Node and nothing else. They were tested with version 24.

## Tests

```
node --test
```
