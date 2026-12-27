// Pitch diameters and center distances for gears, 5 mm belts and roller chain, in inches.
//   node drive.mjs gear 12 60 [dp=20]
//   node drive.mjs belt 18 36 5.2      last number: the center distance you would like
//   node drive.mjs chain25 16 48 9
//   node drive.mjs chain35 15 40 12
// Same formulas as the team's Origin Cube and Power Transmission features. The #... at the end of a line is the Origin
// Cube function to type as the dimension's expression, with the number as its value.
const IN = 25.4;
const [kind, ...rest] = process.argv.slice(2);
const [a, b, third] = rest.map(Number);
const LOOPS = {
  belt: { pitch: 5 / IN, unit: 'T belt', step: 5, wheel: 'PulleyPD_5mm', center: 'BeltCTC_5mm', pd: (n) => (5 * n) / Math.PI / IN, od: (d) => d - 1.144 / IN + 0.25, band: (d) => d + 2.32 / IN },
  chain25: { pitch: 0.25, unit: 'L #25 chain', step: 2, wheel: 'SprocketPD_25', center: 'ChainCTC_25', pd: (n) => 0.25 / Math.sin(Math.PI / n), od: (d, n) => 0.25 * (0.6 + 1 / Math.tan(Math.PI / n)), band: (d) => d + 0.237 },
  chain35: { pitch: 0.375, unit: 'L #35 chain', step: 2, wheel: 'SprocketPD_35', center: 'ChainCTC_35', pd: (n) => 0.375 / Math.sin(Math.PI / n), od: (d, n) => 0.375 * (0.6 + 1 / Math.tan(Math.PI / n)), band: (d) => d + 0.356 },
};
const f = (x) => x.toFixed(5);
const fail = (why) => { console.error(why); process.exit(1); };
const whole = (n) => Number.isInteger(n) && n >= 6;
if (!whole(a) || !whole(b)) fail('give two whole tooth counts, 6 or more: node drive.mjs belt 18 36 5.2');

if (kind === 'gear') {
  const dp = third || 20;
  for (const n of [a, b]) console.log(`${n}T gear, ${dp} DP: pitch diameter ${f(n / dp)}, outside ${f((n + 2) / dp)}`);
  console.log(`center distance ${f((a + b) / (2 * dp))}, ratio ${(b / a).toFixed(3)}`);
} else if (LOOPS[kind]) {
  const k = LOOPS[kind];
  if (!(third > 0)) fail('add the center distance you would like, in inches');
  for (const n of [a, b]) { const d = k.pd(n); console.log(`${n}T: pitch diameter ${f(d)}, wheel outside ${f(k.od(d, n))}, over the ${kind === 'belt' ? 'belt' : 'chain'} ${f(k.band(d))}. Pitch circle: #${k.wheel}(${n})`); }
  const diff = (8 / Math.PI ** 2) * (b - a) ** 2;
  const center = (count) => { const x = 2 * count - a - b; return x > 0 && x * x >= diff ? (k.pitch / 8) * (x + Math.sqrt(x * x - diff)) : null; };
  const y = (8 * third) / k.pitch;
  const ideal = ((y * y + diff) / (2 * y) + a + b) / 2;
  const base = Math.floor(ideal / k.step) * k.step;
  const clear = (k.od(k.pd(a), a) + k.od(k.pd(b), b)) / 2;
  const rows = [base - k.step, base, base + k.step, base + 2 * k.step].map((count) => ({ count, c: center(count) })).filter((r) => r.c && r.c > clear);
  if (!rows.length) fail(`the wheels touch at this distance: they need more than ${f(clear)}`);
  for (const r of rows) console.log(`${r.count}${k.unit}: center distance ${f(r.c)}, #${k.center}(${r.count}, ${a}, ${b})`);
  console.log(`ratio ${(b / a).toFixed(3)}. Check that the length is sold.`);
} else fail('kind: gear, belt, chain25 or chain35');
