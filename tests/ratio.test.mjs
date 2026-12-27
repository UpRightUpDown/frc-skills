#!/usr/bin/env node
// offline test of the ratio script of the team-features skill: its answers against formulas done by hand, against what
// ReCalc's simulation gave for the same drives on 2026-12-27, and its gears against the rules it states.
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.agents/skills/team-features/scripts/ratio.mjs');
const run = (line) => { const r = spawnSync(process.execPath, [SCRIPT, ...line.split(' '), '--offline'], { encoding: 'utf8' }); return { code: r.status, out: r.stdout, err: r.stderr }; };
let failed = 0;
const check = (name, ok, detail) => { if (!ok) failed++; console.log(`  ${ok ? 'ok   ' : 'FAIL '} ${name}${ok ? '' : `: ${detail}`}`); };
const near = (a, b, part) => Math.abs(a - b) <= part * Math.abs(b);
const ratioOf = (r) => Number(/^ratio ([\d.]+):1/m.exec(r.out)?.[1]);
const firstRow = (r) => { const m = /([\d.]+):1 {2}(?:holds at ([\d.]+) A, )?moves in ([\d.]+) s out and ([\d.]+) s back/.exec(r.out) || []; return { ratio: +m[1], amps: +m[2], out: +m[3], back: +m[4] }; };
const IN = 0.0254, LB = 0.45359237, G = 9.80665;
const loss = (stages) => 0.95 ** stages;
// the lines with gears: their pairs, and what they multiply to
const sets = (r) => r.out.split('\n').filter((l) => /^ {2}\d+:\d+.* = /.test(l)).map((l) => { const pairs = [...l.split('=')[0].matchAll(/(\d+):(\d+)/g)].map((m) => [+m[1], +m[2]]); return { l, pairs, says: +/= ([\d.]+):1/.exec(l)[1], ratio: pairs.reduce((x, [a, b]) => (x * b) / a, 1) }; });

console.log('ratio.mjs: a joint');
const arm = run('joint --load 12 --dist 10 --from 0 --to 110 --last 16:60');
const a = firstRow(arm);
const torque = 12 * LB * G * 10 * IN; // N m, level
check('the current that holds the load is torque / (ratio, losses, kT) and the free current', near(a.amps, torque / (a.ratio * loss(3) * 0.0154) + 3.231, 0.01), JSON.stringify(a));
check('the lowest ratio is where 1.25 times the load takes 20 A', near(1.25 * torque / (a.ratio * loss(3) * 0.0154) + 3.231, 20, 0.01), JSON.stringify(a));
check('it brakes, so it is slower than ReCalc, which does not (0.26 s out, 0.24 s back)', a.out > 0.26 && a.out < 0.4 && a.back > 0.24 && a.back < 0.4, JSON.stringify(a));
const lighter = ratioOf(run('joint --load 6 --dist 10 --from 0 --to 110'));
check('half the load asks for a lower ratio, two motors too', lighter < a.ratio && ratioOf(run('joint --load 12 --dist 10 --from 0 --to 110 --count 2')) < a.ratio, lighter);

const top = +/works up to ([\d.]+):1, quickest at ([\d.]+):1/.exec(arm.out)[1], best = +/quickest at ([\d.]+):1/.exec(arm.out)[1];
check('the range ends where these three stages do, at 5 x 5 x 60/16', top <= 93.75 && best <= top && top > 92, `${top} ${best}`);

console.log('a turret, without gravity');
const turret = firstRow(run('joint --load 20 --dist 7 --from 0 --to 180 --flat --time 0.8'));
// far under the motor's free speed the move is two halves at one acceleration: t = 2 sqrt(angle J / torque)
const byHand = 2 * Math.sqrt((Math.PI * 20 * LB * (7 * IN) ** 2) / (0.0154 * (40 - 3.231) * turret.ratio * loss(2)));
check('the time is 2 sqrt(angle x inertia / torque)', near(turret.out, byHand, 0.03) && turret.out === turret.back, `${JSON.stringify(turret)} by hand ${byHand}`);

console.log('an elevator');
const lift = firstRow(run('lift --load 25 --travel 25 --drum 1.504 --motor x60 --count 2 --limit 60'));
check('within 10% of the 0.33 s ReCalc gave at 4.32:1', near(lift.ratio, 4.32, 0.01) && near(lift.out, 0.33, 0.1), JSON.stringify(lift));
const tower = run('lift --load 28 --travel 50 --drum 1.504 --rise 2 --motor x60 --count 2 --limit 60 --time 0.8');
const cascade = firstRow(tower);
check('within 10% of the 0.68 s ReCalc gave for a cascade at 10.16:1', near(cascade.ratio, 10.16, 0.01) && near(cascade.out, 0.68, 0.1), JSON.stringify(cascade));
const staged = firstRow(run('lift --load 5 --travel 50 --drum 1.504 --rise 2 --stage 20 --motor x60 --count 2 --limit 60 --time 1'));
const pulls = (5 + 20 / 2) * LB * G * 1.504 * IN; // N m at the drum: the carriage at twice its radius, the stage at once
check('a stage counts at half its weight, without the margin', near(staged.amps, pulls / (staged.ratio * loss(2) * 0.0198 * 2) + 3.496, 0.01), JSON.stringify(staged));
check('a cascade needs more than twice the ratio', cascade.ratio > 2 * lift.ratio, `${cascade.ratio} and ${lift.ratio}`);

console.log('rollers and flywheels');
check('a 2 in roller at 30 ft/s is ReCalc\'s 2.143:1', near(ratioOf(run('roller --diameter 2 --speed 30')), 2.143, 0.002), run('roller --diameter 2 --speed 30').out);
const wheel = run('wheel --diameter 4 --speed 70 --weight 3 --motor x60 --count 2 --limit 60');
check('a flywheel is at speed at 80% of free speed, within 10% of ReCalc\'s 0.29 s', near(ratioOf(wheel), 0.8 * 5784 / 4010.7, 0.005) && near(+/there in ([\d.]+) s/.exec(wheel.out)[1], 0.29, 0.1), wheel.out);

console.log('the gears');
const lines = sets(arm);
check('there are five, each ending in the last stage that was given', lines.length === 5 && lines.every((s) => s.l.includes('then 16:60 =')), arm.out);
check('each has the ratio it says, up to 10% over the lowest, no stage above 5:1', lines.every((s) => near(s.ratio, s.says, 0.001) && s.ratio <= a.ratio * 1.11 && s.pairs.every(([x, y]) => y / x <= 5)), lines.map((s) => s.l).join(' | '));
check('each holds 1.25 times the load at 20 A with the loss of its own stages', [[lines, torque, 0.0154, 3.231], [sets(tower), 28 * LB * G * 1.504 * IN, 0.0198 * 2, 3.496]].every(([list, t, kT, idle]) => list.length === 5 && list.every((s) => (1.25 * t) / (s.ratio * loss(s.pairs.length) * kT) + idle <= 20.001)), `${arm.out}${tower.out}`);
const shifted = [8, 9, 10, 11, 13, 15]; // WCP cuts these for the center distance of a bigger gear, and in hex 14 too
check('none has a gear whose center distance is not its own teeth', [...lines, ...sets(tower)].every((s) => !shifted.includes(s.pairs[0][0]) && s.pairs[1][0] >= 16), arm.out + tower.out);
check('without a last stage it asks for one when two gear stages cannot do it', /--last 16:60/.test(run('joint --load 12 --dist 10 --from 0 --to 110').out), 'no question');

console.log('jobs it refuses');
const heavy = run('joint --load 60 --dist 30 --from 0 --to 90');
check('a load no ratio can hold: says so, and what would help', heavy.code === 1 && /No ratio holds/.test(heavy.err) && /more motors/.test(heavy.err), heavy.err);
for (const [line, word] of [['joint --load 60 --dst 30', '--dst'], ['lift --load 5', '--travel'], ['joint --load -5 --dist 3 --from 0 --to 9', '--load'], ['joint --load 5 --dist 3 --from 9 --to 0', '--from'], ['joint --load 5 --dist 3 --from 0 --to 9 --last 60', '--last'], ['joint --load 5 --dist 3 --from 0 --to 9 --motor neo', '--motor'], ['spin', 'joint']]) { const r = run(line); check(line, r.code === 1 && r.err.includes(word) && !/at .*mjs:\d/.test(r.err), r.err || r.out); }

console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
