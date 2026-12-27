// Works out the gear ratio of a drive from its job. Inches, pounds, degrees, seconds, amps.
//   node ratio.mjs joint --load 12 --dist 10 --from 0 --to 110      a pivot. Angles from horizontal. --flat: no gravity (turret)
//   node ratio.mjs lift --load 25 --travel 50 --drum 1.504          --rise 2: cascade. --stage 6: weight that moves with the belt. --angle 90
//   node ratio.mjs roller --diameter 2 --speed 30                   speed of the roller's surface, ft/s
//   node ratio.mjs wheel --diameter 4 --speed 70 --weight 3         a flywheel. Speed of its surface, ft/s
// For all: --motor x44|x60 --count 1 --limit 40 --last 16:60 --offline. For joint and lift: --time 0.5 --hold 20.
// The answer is checked in ReCalc (https://reca.lc), which gets these numbers and nothing else.
const MOTORS = { // from ReCalc's motor list, both with FOC
  x44: { name: 'Kraken X44 (FOC)', free: 7367, stall: 5.011, kT: 0.0154, idle: 3.231 },
  x60: { name: 'Kraken X60 (FOC)', free: 5784, stall: 9.362, kT: 0.0198, idle: 3.496 },
};
const NEEDS = { joint: ['load', 'dist', 'from', 'to'], lift: ['load', 'travel', 'drum'], roller: ['diameter', 'speed'], wheel: ['diameter', 'speed', 'weight'] };
const EXTRA = { joint: ['flat', 'time', 'hold'], lift: ['rise', 'stage', 'angle', 'time', 'hold'], roller: [], wheel: [] };
const IN = 0.0254, LB = 0.45359237, G = 9.80665, RPM = Math.PI / 30;
const MARGIN = 1.25; // the load is an estimate until the parts are weighed
const LOSS = 0.95; // what one stage passes on
const BIGGEST = 5; // the most one stage reduces
const HEADROOM = 0.8; // a flywheel runs at this part of the motor's free speed, and has the rest to recover with

const fail = (why) => { console.error(why); process.exit(1); };
const [kind, ...rest] = process.argv.slice(2);
if (!NEEDS[kind]) fail(`first word: ${Object.keys(NEEDS).join(', ')}`);
const o = { motor: 'x44', count: 1, limit: 40, time: 0.5, hold: 20, rise: 1, stage: 0, angle: 90 };
const known = [...NEEDS[kind], ...EXTRA[kind], 'motor', 'count', 'limit', 'last', 'offline'];
for (let i = 0; i < rest.length; i++) {
  const key = rest[i].replace(/^--/, '');
  if (!rest[i].startsWith('--') || !known.includes(key)) fail(`${kind} does not take ${rest[i]}. It takes ${known.map((k) => `--${k}`).join(' ')}`);
  if (key === 'flat' || key === 'offline') { o[key] = true; continue; }
  const text = rest[++i];
  o[key] = key === 'motor' || key === 'last' ? text : Number(text);
  if (text === undefined || Number.isNaN(o[key])) fail(`--${key} needs a value`);
  if (typeof o[key] === 'number' && !['from', 'to', 'stage', 'angle'].includes(key) && !(o[key] > 0)) fail(`--${key} must be more than 0`);
}
for (const key of NEEDS[kind]) if (o[key] === undefined) fail(`${kind} needs --${key}`);
const motor = MOTORS[o.motor] || fail('--motor: x44 or x60');
if (!Number.isInteger(o.count)) fail('--count: a whole number of motors');
if (kind === 'joint' && !(o.to > o.from)) fail('--to must be above --from');
if (o.stage < 0) fail('--stage: 0 or more');
if (o.limit <= o.hold && NEEDS[kind].includes('load')) fail('--limit must be above --hold, or nothing is left to move the load with');
const last = o.last === undefined ? 1 : ((m) => (m && +m[1] && +m[2] ? m[2] / m[1] : fail('--last: the last stage as teeth:teeth, such as 16:60')))(/^(\d+):(\d+)$/.exec(o.last));

const atCurrent = (amps) => motor.kT * (amps - motor.idle) * o.count;
const push = (radPerSec) => Math.min(atCurrent(o.limit), motor.stall * o.count * (1 - radPerSec / RPM / motor.free));
const n = (x, digits = 2) => String(+x.toFixed(digits));

// A load that is moved and stopped. x runs over the travel, pull(x) is what gravity takes at the output, lead is motor
// travel for one of output travel at 1:1.
function mover(margin) {
  const m = o.load * margin * LB;
  if (kind === 'joint') {
    const r = o.dist * IN, rad = Math.PI / 180;
    return { span: (o.to - o.from) * rad, mass: m * r * r, lead: 1, pull: (x) => (o.flat ? 0 : m * G * r * Math.cos(o.from * rad + x)) };
  }
  const s = o.stage * margin * LB, up = Math.sin(o.angle * Math.PI / 180); // the stage moves 1 / rise as far
  return { span: o.travel * IN, mass: m + s / o.rise ** 2, lead: 2 / (o.drum * IN) / o.rise, pull: () => (m + s / o.rise) * G * up };
}
const STEPS = 400;
// Shortest time from rest to rest: full current until the last point from which full current still stops it.
function moveTime(ratio, eff, job, way) {
  const h = job.span / STEPS, turns = ratio * job.lead;
  const drag = (i) => way * job.pull(way > 0 ? (i + 0.5) * h : job.span - (i + 0.5) * h);
  const stop = new Array(STEPS + 1).fill(0);
  for (let i = STEPS - 1; i >= 0; i--) {
    const slow = (atCurrent(o.limit) * turns * eff + drag(i)) / job.mass;
    if (slow <= 0) return Infinity;
    stop[i] = stop[i + 1] + 2 * slow * h;
  }
  let v2 = 0, time = 0;
  for (let i = 0; i < STEPS; i++) {
    const v = Math.sqrt(v2);
    const gain = (push(v * turns) * turns * eff - drag(i)) / job.mass;
    const next = Math.min(v2 + 2 * gain * h, stop[i + 1]);
    if (next <= 0 && i < STEPS - 1) return Infinity;
    time += (2 * h) / (v + Math.sqrt(Math.max(next, 0)));
    v2 = Math.max(next, 0);
  }
  return time;
}
function holding(ratio, eff, job) {
  let most = 0;
  for (let i = 0; i <= STEPS; i++) most = Math.max(most, Math.abs(job.pull((job.span * i) / STEPS)));
  return most ? most / (ratio * job.lead * eff * motor.kT * o.count) + motor.idle : 0;
}

const recalc = async (tool, args) => {
  const r = await fetch('https://reca.lc/api/mcp', { method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } }) });
  const body = await r.json();
  const text = body.result?.content?.[0]?.text;
  if (!text || body.result.isError) throw new Error(String(text || body.error?.message || r.status).slice(0, 300));
  return JSON.parse(text);
};
const u = (value, unit) => ({ value, unit });

// What WCP sells in 20 DP on the motor's shaft and in 1/2 in hex. Its pinions of 8 to 11, 13 and 15 teeth, and the hex ones
// of 14 and 15, are cut for the center distance of a bigger gear. Power Transmission reads the teeth from the pitch circle,
// so one circle cannot give both, and they are left out.
const evens = (a, b) => Array.from({ length: (b - a) / 2 + 1 }, (_, i) => a + 2 * i);
const PINIONS = [12, 14, 16, 17, 18, 19, 20, 21, 22, 24];
const HEX = evens(16, 84);
const MOTOR_PULLEYS = [12, 14, 15, 16, 18, 20, 24, 30, 36];
const HEX_PULLEYS = [15, 18, 20, ...Array.from({ length: 49 }, (_, i) => i + 24)]; // the small ones from WCP, printed from 24
const pairs = (from, to) => from.flatMap((a) => to.map((b) => ({ a, b, r: b / a }))).filter((p) => p.r <= BIGGEST);
function gears(low, high, count) {
  const sets = count === 1 ? pairs(PINIONS, HEX).map((p) => [p])
    : pairs(PINIONS, HEX).filter((p) => p.r > 1).flatMap((p) => pairs(HEX, HEX).filter((q) => q.r > 1 && p.r * q.r >= low && p.r * q.r <= high).map((q) => [p, q]));
  return sets.map((set) => ({ r: set.reduce((x, p) => x * p.r, 1), teeth: set.reduce((x, p) => x + p.a + p.b, 0), text: set.map((p) => `${p.a}:${p.b}`).join(' then ') }))
    .filter((g) => g.r >= low && g.r <= high).sort((x, y) => x.teeth - y.teeth).slice(0, 5);
}
function belts(low, high) {
  const middle = (low + high) / 2;
  return pairs(MOTOR_PULLEYS, HEX_PULLEYS).filter((p) => p.r >= low && p.r <= high)
    .sort((x, y) => Math.abs(x.r - middle) - Math.abs(y.r - middle) || x.a + x.b - y.a - y.b).slice(0, 5).map((p) => ({ r: p.r, text: `${p.a}:${p.b}` }));
}
// The fewest stages that reach a ratio, with the last one if it was given. need(eff) is the lowest ratio that does the job
// when that part of the torque comes through: each stage loses some, so each one can ask for a higher ratio.
function plan(need) {
  for (let count = 1; ; count++) {
    const eff = LOSS ** (count + (o.last ? 1 : 0)), low = need(eff);
    if (low === Infinity || low / last <= BIGGEST ** count) return { count, eff, low };
  }
}
function stages({ count }, low, high) {
  const a = low / last, b = high / last;
  if (count > 2) return console.log(`stages: ${n(a)}:1 is more than two gear stages of ${BIGGEST}:1. Give ${o.last ? 'a bigger last stage than' : 'the last stage: --last'} ${o.last || '16:60'}, with the largest sprocket or gear that fits.`);
  const show = (name, list) => list.length && console.log(`${name}:\n${list.map((g) => `  ${g.text}${o.last ? ` then ${o.last}` : ''} = ${n(g.r * last)}:1`).join('\n')}`);
  const g = gears(a, b, count), t = count === 1 && kind !== 'joint' ? belts(a, b) : [];
  show('gears WCP sells, 20 DP, smallest first', g);
  show(`${g.length ? 'or ' : ''}one HTD 5 mm belt from the motor`, t);
  if (!g.length && !t.length) console.log('stages: none in this range. Try another --last.');
}

console.log(`${o.count} x ${motor.name}, ${o.limit} A limit for each`);
if (kind === 'joint' || kind === 'lift') {
  const heavy = mover(MARGIN), real = mover(1);
  const works = (eff) => {
    const rows = [];
    for (let ratio = 1; ratio < 600; ratio *= 1.01) rows.push({ ratio, amps: holding(ratio, eff, heavy), time: Math.max(moveTime(ratio, eff, heavy, 1), moveTime(ratio, eff, heavy, -1)) });
    return { rows, good: rows.filter((r) => r.amps <= o.hold && r.time <= o.time) };
  };
  const drive = plan((eff) => works(eff).good[0]?.ratio ?? Infinity);
  const { rows, good } = works(drive.eff);
  const quick = (list) => list.reduce((a, b) => (b.time < a.time ? b : a));
  if (!good.length) {
    const held = rows.find((r) => r.amps <= o.hold), best = quick(rows);
    fail(`no ratio does this job with ${MARGIN} times the load. ${held ? `It holds the load at ${o.hold} A from ${n(held.ratio, 1)}:1 on` : `No ratio holds the load at ${o.hold} A`}, and the quickest move is ${Number.isFinite(best.time) ? `${n(best.time)} s at ${n(best.ratio, 1)}:1` : 'none'}. Use more motors or an X60, a lighter load closer in, or more time.`);
  }
  const { low, eff, count } = drive;
  const within = good.filter((r) => r.ratio <= last * BIGGEST ** count * 1.000001), high = within.at(-1).ratio; // a higher one takes one more stage, with its loss
  const best = quick(within).ratio, all = count + (o.last ? 1 : 0);
  const at = (ratio) => `  ${n(ratio)}:1  ${o.flat ? '' : `holds at ${n(holding(ratio, eff, real), 1)} A, `}moves in ${n(moveTime(ratio, eff, real, 1))} s out and ${n(moveTime(ratio, eff, real, -1))} s back`;
  console.log(`ratio ${n(low)}:1 or a little more. It is the lowest that ${o.flat ? 'moves' : `holds ${MARGIN} times the load at ${o.hold} A or less and moves`} ${o.flat ? `${MARGIN} times the load` : 'it'} in ${o.time} s or less.`);
  console.log(`with ${all} stage${all > 1 ? 's' : ''} it works up to ${n(high)}:1, quickest at ${n(best)}:1. With the load you gave:\n${[...new Set([at(low), at(best)])].join('\n')}`);
  stages(drive, low, Math.min(high, low * 1.1));
  const same = { motor: { name: motor.name, quantity: o.count }, ratio: +low.toFixed(3), statorLimit: u(o.limit, 'A'), efficiency: +(100 * eff).toFixed(1) };
  const time = (r) => (r.reachedGoal ? `${n(r.timeToGoal.value)} s` : 'never');
  if (o.offline) { /* nothing to ask */ }
  else if (o.flat) console.log('ReCalc has no calculator without gravity, so this is not checked there.');
  else if (kind === 'lift' && o.rise !== 1 && o.rise !== 2) console.log('ReCalc knows a cascade of two stages only, so this is not checked there.');
  else if (kind === 'joint') await check('arm', { ...same, load: u(o.load, 'lbs'), armLength: u(o.dist, 'in'), minAngle: u(o.from, 'deg'), maxAngle: u(o.to, 'deg') }, (r) => `${time(r.up)} out, ${time(r.down)} back. It does not brake at the end, so it must be a little quicker than the times above`);
  else await check('linear', { ...same, load: u(o.load + o.stage / o.rise, 'lbs'), travelDistance: u(o.travel, 'in'), spoolDiameter: u(o.drum, 'in'), cascade: o.rise === 2, angle: u(o.angle, 'deg') }, (r) => `${time(r)} out, braking at the end${o.stage && o.rise === 2 ? `. This is a rough check: ReCalc takes no weight for the stage, so half of it was added to the load. That pulls the same but is slower to speed up` : ''}`);
} else {
  const radius = (o.diameter / 2) * IN, spin = (o.speed * 0.3048) / radius; // rad/s
  const ratio = (motor.free * RPM * (kind === 'wheel' ? HEADROOM : 1)) / spin;
  const drive = plan(() => ratio);
  if (kind === 'roller') {
    console.log(`ratio ${n(ratio)}:1. The roller turns at ${n(spin / RPM, 0)} rpm with nothing in it, and pushes with ${n((push(0) * ratio * drive.eff) / radius / LB / G, 1)} lb at ${o.limit} A.`);
    console.log('A higher ratio pushes harder and runs slower, in the same proportion.');
  } else {
    let time = 0;
    const inertia = 0.5 * o.weight * LB * radius ** 2;
    for (let i = 0; i < STEPS; i++) time += (inertia * (spin / STEPS)) / (push((spin * ratio * (i + 0.5)) / STEPS) * ratio * drive.eff);
    console.log(`ratio ${n(ratio)}:1. The wheel turns at ${n(spin / RPM, 0)} rpm with the motor at ${100 * HEADROOM}% of its free speed, and gets there in ${n(time)} s, as a solid disk.`);
  }
  stages(drive, ratio * 0.95, ratio * 1.05);
  const same = { motor: { name: motor.name, quantity: o.count }, ratio: +ratio.toFixed(3) };
  if (!o.offline && kind === 'roller') await check('intake', { ...same, rollerDiameter: u(o.diameter, 'in'), drivetrainSpeed: u(o.speed / 2, 'ft/s'), statorCurrentLimit: u(o.limit, 'A') }, (r) => `${n(r.surfaceSpeed.value)} ft/s at the roller's surface`);
  if (!o.offline && kind === 'wheel') await check('flywheel', { ...same, shooterDiameter: u(o.diameter, 'in'), shooterWeight: u(o.weight, 'lbs'), shooterTargetSpeed: u(Math.round(spin / RPM), 'rpm'), statorLimit: u(o.limit, 'A'), efficiency: +(100 * drive.eff).toFixed(1) }, (r) => (r.spinUp.reachedTarget ? `${n(r.spinUp.time.value)} s to speed` : 'never reaches the speed'));
}
async function check(tool, args, say) {
  try {
    const r = await recalc(tool, args);
    const [page, query] = r.link.split('?'); // the page fills in the inputs that are left out
    console.log(`ReCalc says, with the load you gave: ${say(r)}.\n${page}?${query.split('&').filter((q) => q.split('=')[0] in args).join('&')}`);
  } catch (e) { console.log(`ReCalc did not answer (${e.message}), so only this script worked it out. Say so.`); }
}
