# frc-skills

The skills are in `.agents/skills`. Each folder in `.claude/skills` holds only a pointer to the skill of the same name, with the same description: change both together.

Write the skills for any way of reaching Onshape. Name what to do there, such as "a Derived feature" or "a revolute mate", and no command of one tool.

## Checks

`node --test` runs the tests of the scripts, in `tests/`. Run it before a commit.

## Commands that make you wait

- Send a command that takes more than about ten seconds in the background, or in a message of its own. Calls sent in the same message wait until it ends.
- Give `python -` and `node -` their input in the same command (`<<'EOF'`). Without it they wait for typing that never comes, until the time limit stops them.
