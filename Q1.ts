type Point = { x: number; y: number };
type Rect = [Point, Point, Point, Point];

function subtract(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function perpendicular(v: Point): Point {
  return { x: -v.y, y: v.x };
}

function dot(a: Point, b: Point): number {
  return a.x * b.x + a.y * b.y;
}

function project(points: Point[], axis: Point): [number, number] {
  let min = dot(points[0], axis);
  let max = min;
  for (let i = 1; i < points.length; i++) {
    const p = dot(points[i], axis);
    if (p < min) min = p;
    if (p > max) max = p;
  }
  return [min, max];
}

function intervalsOverlap(a: [number, number], b: [number, number]): boolean {
  return !(a[1] < b[0] || b[1] < a[0]);
}

function orderRectPoints(points: Point[]): Rect {
  const cx = (points[0].x + points[1].x + points[2].x + points[3].x) / 4;
  const cy = (points[0].y + points[1].y + points[2].y + points[3].y) / 4;
  return points
    .slice()
    .sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx)) as Rect;
}

function getAxes(rect: Rect): Point[] {
  const axes: Point[] = [];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const edge = subtract(rect[j], rect[i]);
    axes.push(perpendicular(edge));
  }
  return axes;
}

function isIntersecting(rect1: Rect, rect2: Rect): boolean {
  const r1 = orderRectPoints(rect1);
  const r2 = orderRectPoints(rect2);
  const axes = [...getAxes(r1), ...getAxes(r2)];
  for (const axis of axes) {
    const proj1 = project(r1, axis);
    const proj2 = project(r2, axis);
    if (!intervalsOverlap(proj1, proj2)) return false;
  }
  return true;
} 
