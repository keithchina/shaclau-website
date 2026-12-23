/** Geometry for the plot planner. Points are in drawing units, x east and y south. */
export type Pt = [number, number];
/** Corners in order: north-west, north-east, south-east, south-west */
export type Quad = [Pt, Pt, Pt, Pt];

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

export function area(q: Pt[]) {
  let s = 0;
  for (let i = 0; i < q.length; i++) {
    const [x1, y1] = q[i];
    const [x2, y2] = q[(i + 1) % q.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

/** True when every corner turns the same way, with no corner folded nearly flat */
export function isUsable(q: Quad) {
  for (let i = 0; i < 4; i++) {
    const a = q[i];
    const b = q[(i + 1) % 4];
    const c = q[(i + 2) % 4];
    const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (dist(a, b) < 70 || cross / (dist(a, b) * dist(b, c)) < 0.2) return false;
  }
  return true;
}

/** Whole-circle bearing from north, as surveyors write it: 083° 40' */
export function bearing(a: Pt, b: Pt) {
  const deg = ((Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI + 360) % 360;
  const mins = Math.round(deg * 60) % 21600;
  return `${String(Math.floor(mins / 60)).padStart(3, '0')}° ${String(mins % 60).padStart(2, '0')}'`;
}

/** Cut a quad between its left and right sides so the pieces hold the given shares of the area */
function cut(q: Quad, shares: number[]): Quad[] {
  const total = area(q);
  const out: Quad[] = [];
  let prev = 0;
  let acc = 0;
  for (let i = 0; i < shares.length; i++) {
    acc += shares[i];
    let t = 1;
    if (i < shares.length - 1) {
      let lo = prev;
      let hi = 1;
      for (let k = 0; k < 30; k++) {
        t = (lo + hi) / 2;
        const a = area([q[0], lerp(q[0], q[1], t), lerp(q[3], q[2], t), q[3]]);
        if (a / total < acc) lo = t;
        else hi = t;
      }
    }
    out.push([lerp(q[0], q[1], prev), lerp(q[0], q[1], t), lerp(q[3], q[2], t), lerp(q[3], q[2], prev)]);
    prev = t;
  }
  return out;
}

/** Same cut, but between the top and bottom sides */
const cutRows = (q: Quad, shares: number[]): Quad[] =>
  cut([q[3], q[0], q[1], q[2]], [...shares].reverse())
    .reverse()
    .map(([a, b, c, d]) => [b, c, d, a] as Quad);

/** Split into n portions of equal area, in as many rows as keeps them a sensible shape */
export function subdivide(q: Quad, n: number): Quad[] {
  const w = (dist(q[0], q[1]) + dist(q[3], q[2])) / 2;
  const h = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2;
  let rows = 1;
  let best = Infinity;
  for (let r = 1; r <= Math.min(6, n); r++) {
    const depthToFront = (h / r) / (w / (n / r));
    const score = Math.abs(Math.log(depthToFront / 1.7));
    if (score < best) {
      best = score;
      rows = r;
    }
  }
  const counts = Array.from({ length: rows }, (_, i) => Math.floor(n / rows) + (i < n % rows ? 1 : 0));
  return cutRows(q, counts.map((c) => c / n)).flatMap((row, i) =>
    cut(row, Array.from({ length: counts[i] }, () => 1 / counts[i]))
  );
}

export const centre = (q: Quad): Pt => [
  (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4,
  (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4,
];
