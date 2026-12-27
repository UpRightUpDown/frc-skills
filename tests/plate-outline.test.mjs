#!/usr/bin/env node
// offline test of the plates skill's outline script: what it draws, worked out by hand, and what it must refuse.
//
// usage: node tests/plate-outline.test.mjs
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.agents/skills/plates/scripts/plate.mjs');
let failed = 0;
function check(name, cond, detail) {
  if (!cond) failed++;
  console.log(cond ? `  ok    ${name}` : `  FAIL  ${name}${detail ? `: ${detail}` : ''}`);
}
const run = (circles, ...flags) => new Promise((done) => {
  const p = spawn(process.execPath, [SCRIPT, ...flags, JSON.stringify(circles)]);
  let [out, err] = ['', ''];
  p.stdout.on('data', (d) => { out += d; });
  p.stderr.on('data', (d) => { err += d; });
  p.on('close', (code) => done({ code, err: err.trim(), steps: code ? [] : JSON.parse(out) }));
});
const bolt = (x, y, more) => ({ at: [x, y], hole: 0.196, wall: 0.25, ...more });
const square = [[0, 0], [4, 0], [4, 4], [0, 4]].map((at) => ({ at, r: 0.5 }));
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);

const draws = async () => {
  const [block, finished] = await Promise.all([run(square), run(square.map(({ at }) => ({ at, hole: 0.5, wall: 0.25 })), '--detail')]);
  const corners = block.steps.filter((s) => s.line).map((s) => s.line.from);
  check('a block plate has its sharp corners 0.5 outside the centers', corners.length === 4 && [[-0.5, -0.5], [4.5, -0.5], [4.5, 4.5], [-0.5, 4.5]].every((c) => corners.some((p) => near(p, c))), JSON.stringify(corners));
  check('and no hole', !block.steps.some((s) => s.circle && !s.circle.construction));
  check('a finished plate has a hole at every circle and an arc at every corner', finished.steps.filter((s) => s.circle && !s.circle.construction && s.circle.r === 0.25).length === 4 && finished.steps.filter((s) => s.center_arc).length === 4, finished.err);
};
const follows = async () => {
  const { steps } = await run([{ ...square[0], on: 'Layout.pivot' }, ...square.slice(1)]);
  const [used] = steps.filter((s) => s.use);
  check('a circle with "on" is tied to the layout and gets no distance from the origin', used?.use.from === 'Layout.pivot' && steps.some((s) => s.constraint?.type === 'concentric' && s.constraint.entities.includes(used.use.id)) && !steps.some((s) => s.dim?.entities.includes('part1.center')), JSON.stringify(steps));
};
const accepts = async (name, circles) => { const r = await run(circles, '--detail', '--path'); check(name, r.code === 0, r.err); };
const refuses = async (name, circles, why) => { const r = await run(circles, '--detail', '--path'); check(name, r.code === 1 && why.test(r.err), r.err || 'it was accepted'); };
const notch = { at: [2, 3], r: 1, inside: true };
const notched = [...square.slice(0, 3), notch, square[3]];
await Promise.all([
  draws(),
  follows(),
  accepts('an inward curve, with a hole clear of it', [...notched, bolt(2, 1, { edge: false })]),
  accepts('a hole whose wall just touches the edge', [...square, bolt(2, -0.152, { edge: false })]),
  refuses('a hole the inward curve cuts', [...notched, bolt(2, 2, { edge: false })], /curve round part4 cuts into part6/),
  refuses('a hole a straight edge cuts', [...square, bolt(2, -0.3, { edge: false })], /edge after part1 cuts into part5/),
  refuses('a hole outside the plate', [...square.slice(0, 3), bolt(0, 4, { edge: false })], /part4 lies outside the plate/),
  refuses('clockwise order', [...square].reverse(), /./),
  refuses('an order that crosses itself', [square[0], square[2], square[1], square[3]], /./),
]);
if (failed) process.exit(1);
