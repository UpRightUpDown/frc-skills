// The outline of a plate that wraps round what it holds, as the steps of one sketch, printed as JSON.
//   node plate.mjs '<circles>'            a block plate: sharp corners, no holes
//   node plate.mjs --detail '<circles>'   a finished plate: every hole drawn, every corner an arc
//   --path                                go round the circles in the order given, counterclockwise, instead of the shortest way round
// A circle: { "at": [x, y], "r": 0.25 }, its center in the sketch plane and the radius the outline keeps from it.
//   "hole": 1.125, "wall": 0.25  in place of r: a hole and the metal round it. A plain corner of a finished plate is { "at", "r": 0.25 }.
//   "on": "Layout.pivot"         your name for a layout circle on the same center: the plate then follows the layout
//   "inside": true               with --path: the edge curves inward round it, to clear something
//   "edge": false                with --path: a hole well inside the plate, which the outline does not go round
//   "round": true                a block plate keeps an arc here: a pivot, or a roller at the end of the plate
// The steps, in the order to draw them. Inches, in the sketch plane. Each names what it draws, and later steps use the names:
//   circle      center, r. With construction it only shapes the outline
//   line        from, to
//   center_arc  start, center, end, counterclockwise unless clockwise is true
//   use         the layout circle named in "from", brought into the sketch with Use, as construction
//   dim         a diameter, or a distance from the origin in one direction
//   constraint  between entities, or their points: "edge0.end", "part1.center", "origin"
// In a script: plateSteps(circles, { detail, path }).
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const fail = (why) => { throw new Error(why); };
const n5 = (v) => +v.toFixed(5);
const heading = (l) => Math.atan2(l.to[1] - l.from[1], l.to[0] - l.from[0]);
const TURN = 2 * Math.PI;

export function plateSteps(circles, { detail = false, path = false } = {}) {
  if (!Array.isArray(circles) || circles.length < 2) fail('a plate needs two circles or more');
  circles = circles.map((c) => (c.hole > 0 && c.wall > 0 ? { ...c, r: c.hole / 2 + c.wall } : c));
  for (const c of circles) {
    if (!(c.r > 0) || !(c.at?.length === 2 && c.at.every(Number.isFinite))) fail(`not a circle: ${JSON.stringify(c)}`);
    if (!path && (c.inside || c.edge === false)) fail('inside and edge need --path');
  }
  const id = (c) => `part${circles.indexOf(c) + 1}`;

  const side = (c) => (c.inside ? -c.r : c.r); // how far the circle's center lies left of the outline
  const line = (a, b) => { // tangent to both: a circle lies on its left, an inside one on its right
    const [dx, dy] = [b.at[0] - a.at[0], b.at[1] - a.at[1]];
    const t = Math.atan2(dy, dx) + Math.acos((side(b) - side(a)) / Math.hypot(dx, dy));
    const [c, s] = [Math.cos(t), Math.sin(t)];
    return { c, s, k: c * a.at[0] + s * a.at[1] - side(a), from: [a.at[0] - c * side(a), a.at[1] - s * side(a)], to: [b.at[0] - c * side(b), b.at[1] - s * side(b)] };
  };

  // The shortest way round, counterclockwise: from each circle, the next one is that whose tangent leaves every circle on its left.
  function shortest() {
    const start = circles.reduce((m, c) => (c.at[1] - c.r < m.at[1] - m.r ? c : m));
    const hull = [];
    for (let at = start, dir = 0; hull.length < 2 * circles.length;) {
      const next = circles.filter((c) => c !== at && Math.hypot(c.at[0] - at.at[0], c.at[1] - at.at[1]) > Math.abs(c.r - at.r))
        .map((c) => ({ c, l: line(at, c) }))
        .filter(({ l }) => circles.every((o) => l.c * o.at[0] + l.s * o.at[1] - o.r >= l.k - 1e-6))
        .map(({ c, l }) => ({ c, l, turn: (heading(l) - dir + 2 * TURN + 1e-9) % TURN }))
        .sort((p, q) => p.turn - q.turn || Math.hypot(q.l.to[0] - q.l.from[0], q.l.to[1] - q.l.from[1]) - Math.hypot(p.l.to[0] - p.l.from[0], p.l.to[1] - p.l.from[1]))[0];
      if (!next) fail('one circle holds all the others: the plate is that circle');
      if (hull.length && at === start && next.c === hull[0].next) break;
      hull.push({ circle: at, next: next.c, line: next.l });
      dir = heading(next.l);
      at = next.c;
    }
    return hull;
  }

  // The order given, with what would make a wrong plate refused.
  function inOrder() {
    const on = circles.filter((c) => c.edge !== false);
    if (on.length < 2) fail('the outline needs two circles or more to go round');
    const way = on.map((circle, i) => ({ circle, line: line(circle, on[(i + 1) % on.length]) }));
    way.forEach((w, i) => { if (Number.isNaN(w.line.c)) fail(`no line is tangent to both ${id(w.circle)} and ${id(on[(i + 1) % on.length])}: they overlap too far`); });
    const points = []; // the outline, its arcs in steps of about a degree
    way.forEach((w, i) => {
      const turn = heading(w.line) - heading(way.at(i - 1).line);
      const swept = w.circle.inside ? -((-turn + 2 * TURN) % TURN) : (turn + 2 * TURN) % TURN;
      if (Math.abs(swept) < 0.02 || Math.abs(swept) > 0.75 * TURN) fail(`the outline does not turn round ${id(w.circle)}: check the order (counterclockwise), or give it "edge": false or "inside": true`);
      const { at, r } = w.circle;
      const [x, y] = way.at(i - 1).line.to;
      const from = Math.atan2(y - at[1], x - at[0]);
      const n = Math.ceil(Math.abs(swept) * 60);
      for (let k = 0; k <= n; k++) points.push([at[0] + r * Math.cos(from + (swept * k) / n), at[1] + r * Math.sin(from + (swept * k) / n)]);
      // how near the arc comes to a point: straight out from its center where the arc reaches that way, else at its ends, which the edges cover
      w.arcTo = (p) => (((Math.atan2(p[1] - at[1], p[0] - at[0]) - from) * Math.sign(swept) + 2 * TURN) % TURN <= Math.abs(swept) ? Math.abs(Math.hypot(p[0] - at[0], p[1] - at[1]) - r) : Infinity);
    });
    const sides = points.map((p, i) => [p, points[(i + 1) % points.length]]);
    const left = ([a, b], p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    const cross = (p, q) => left(p, q[0]) * left(p, q[1]) < -1e-12 && left(q, p[0]) * left(q, p[1]) < -1e-12;
    if (sides.reduce((sum, [a, b]) => sum + a[0] * b[1] - b[0] * a[1], 0) <= 0 || sides.some((p, i) => sides.slice(i + 1).some((q) => cross(p, q)))) fail('the outline crosses itself: check the order, which is counterclockwise');
    const holds = ([x, y]) => sides.filter(([a, b]) => (a[1] > y) !== (b[1] > y) && x < a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])).length % 2 === 1;
    for (const c of circles) {
      for (const { line: l, circle, arcTo } of way) {
        const [dx, dy] = [l.to[0] - l.from[0], l.to[1] - l.from[1]];
        const t = Math.max(0, Math.min(1, ((c.at[0] - l.from[0]) * dx + (c.at[1] - l.from[1]) * dy) / (dx * dx + dy * dy)));
        if (Math.hypot(l.from[0] + t * dx - c.at[0], l.from[1] + t * dy - c.at[1]) < c.r - 1e-6) fail(`the edge after ${id(circle)} cuts into ${id(c)}`);
        if (c !== circle && arcTo(c.at) < c.r - 1e-6) fail(`the curve round ${id(circle)} cuts into ${id(c)}`);
      }
      if (holds(c.at) === Boolean(c.inside)) fail(`${id(c)} lies ${c.inside ? 'inside' : 'outside'} the plate`);
    }
    return way;
  }
  const hull = path ? inOrder() : shortest();

  const used = [...new Set(hull.map((h) => h.circle))];
  const within = circles.filter((c) => !used.includes(c));
  const steps = [];
  const tie = (type, ...entities) => steps.push({ constraint: { type, entities } });
  const place = (c, name) => { // the center of a circle just drawn
    if (c.on) { steps.push({ use: { from: c.on, construction: true, id: `${name}on` } }); tie('concentric', `${name}on`, name); return; }
    for (const [i, direction, zero] of [[0, 'horizontal', 'vertical'], [1, 'vertical', 'horizontal']]) {
      if (Math.abs(c.at[i]) < 1e-9) tie(zero, `${name}.center`, 'origin');
      else steps.push({ dim: { type: 'distance', entities: [`${name}.center`, 'origin'], value: n5(Math.abs(c.at[i])), direction } });
    }
  };
  for (const c of used) {
    steps.push({ circle: { center: c.at, r: c.r, id: id(c), construction: true } }, { dim: { type: 'diameter', entities: [id(c)], value: n5(2 * c.r) } });
    place(c, id(c));
  }
  const sized = new Map(); // one dimension for each hole size, the rest equal to it
  if (detail) for (const c of circles.filter((x) => x.hole > 0)) {
    const hole = `hole${circles.indexOf(c) + 1}`;
    steps.push({ circle: { center: c.at, r: c.hole / 2, id: hole } });
    if (sized.has(c.hole)) tie('equal', sized.get(c.hole), hole);
    else { sized.set(c.hole, hole); steps.push({ dim: { type: 'diameter', entities: [hole], value: n5(c.hole) } }); }
    if (used.includes(c)) tie('concentric', id(c), hole); else place(c, hole);
  }
  const corners = hull.map((h, i) => {
    if (detail || h.circle.inside || h.circle.round) return null;
    const [p, q] = [hull.at(i - 1).line, h.line];
    const turn = (Math.acos(Math.max(-1, Math.min(1, p.c * q.c + p.s * q.s))) * 180) / Math.PI;
    const det = p.c * q.s - p.s * q.c;
    return 180 - turn < 75 ? null : [(p.k * q.s - p.s * q.k) / det, (p.c * q.k - p.k * q.c) / det];
  });
  hull.forEach((h, i) => steps.push({ line: { from: corners[i] ?? h.line.from, to: corners[(i + 1) % hull.length] ?? h.line.to, id: `edge${i}` } }));
  hull.forEach((h, i) => {
    const [before, after, c] = [`edge${(i + hull.length - 1) % hull.length}`, `edge${i}`, id(h.circle)];
    if (corners[i]) { tie('coincident', `${before}.end`, `${after}.start`); tie('tangent', before, c); tie('tangent', after, c); return; }
    const arc = `arc${i}`;
    steps.push({ center_arc: { start: hull.at(i - 1).line.to, center: h.circle.at, end: h.line.from, id: arc, ...(h.circle.inside && { clockwise: true }) } });
    tie('coincident', `${before}.end`, `${arc}.start`); tie('coincident', `${arc}.end`, `${after}.start`);
    tie('concentric', arc, c); tie('equal', arc, c); tie('tangent', before, arc); tie('tangent', arc, after);
  });
  return { steps, note: `${hull.length} edges, ${corners.filter((c) => !c).length} arcs${detail ? `, ${circles.filter((c) => c.hole > 0).length} holes` : ''}. Within the outline${detail ? '' : ', not drawn'}: ${within.map(id).join(', ') || 'none'}` };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const flags = process.argv.slice(2).filter((a) => a.startsWith('--'));
    if (flags.some((f) => f !== '--detail' && f !== '--path')) fail('the flags are --detail and --path');
    let circles;
    try { circles = JSON.parse(process.argv.slice(2).find((a) => !a.startsWith('--'))); } catch { fail('give a JSON list of circles: [{ "at": [x, y], "r": 0.25, "on": "Layout.pivot" }]'); }
    const { steps, note } = plateSteps(circles, { detail: flags.includes('--detail'), path: flags.includes('--path') });
    console.error(note);
    console.log(JSON.stringify(steps));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
