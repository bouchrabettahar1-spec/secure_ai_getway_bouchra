// Turns a series of numbers into smooth SVG paths (no chart library).
// Cubic Bézier through every point (Catmull-Rom tangents), with control points
// clamped to the segment's vertical range, so every curve stays between its own
// data points and therefore inside [top, height - bottom] (never leaves the box).

const r = (n) => Math.round(n * 100) / 100;

/** values -> [{x,y}] in a viewBox of width x height (y=height is 0, y=top is `max`). */
export function toPoints(values, { width = 600, height = 140, top = 10, bottom = 3, max } = {}) {
  const yMax = max ?? Math.max(...values, 0);
  const n = values.length;
  return values.map((v, i) => ({
    x: n === 1 ? 0 : (i * width) / (n - 1),
    y: yMax > 0 ? height - bottom - (Math.max(v, 0) / yMax) * (height - bottom - top) : height - bottom,
  }));
}

/** [{x,y}] -> "M x,y C ..." */
export function smoothPath(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M${r(points[0].x)},${r(points[0].y)}`;
  let d = `M${r(points[0].x)},${r(points[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, n - 1)];
    const lo = Math.min(p1.y, p2.y);
    const hi = Math.max(p1.y, p2.y);
    const clamp = (y) => Math.min(hi, Math.max(lo, y));
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = clamp(p1.y + (p2.y - p0.y) / 6);
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = clamp(p2.y - (p3.y - p1.y) / 6);
    d += ` C${r(c1x)},${r(c1y)} ${r(c2x)},${r(c2y)} ${r(p2.x)},${r(p2.y)}`;
  }
  return d;
}

/** Closes a line path down to the baseline for the gradient fill. */
export function areaPath(linePath, points, height = 140) {
  if (points.length < 2) return '';
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePath} L${r(last.x)},${height} L${r(first.x)},${height} Z`;
}
