import { WORLD, getColliders } from './world.js';
export function canStand(x, y, scene) {
  const radius = 9;
  if (x < radius || y < 92 || x > WORLD.width - radius || y > WORLD.height - radius) return false;
  return !getColliders(scene).some(r => x + radius > r.x && x - radius < r.x + r.w && y + 4 > r.y && y - 8 < r.y + r.h);
}
export function moveWithCollision(position, dx, dy, scene) {
  const next = {
    ...position
  };
  if (canStand(next.x + dx, next.y, scene)) next.x += dx;
  if (canStand(next.x, next.y + dy, scene)) next.y += dy;
  return next;
}
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// Small grid pathfinder: guide routes obey the same collision as visitors.
export function findPath(start, target, scene = 'indoor') {
  const step = 16,
    snap = p => ({
      x: Math.round(p.x / step) * step,
      y: Math.round(p.y / step) * step
    });
  const from = snap(start),
    goal = snap(target),
    key = p => `${p.x},${p.y}`;
  const queue = [from],
    parents = new Map([[key(from), null]]);
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    if (distance(current, goal) < step) {
      const path = [target];
      let p = current;
      while (parents.get(key(p))) {
        path.unshift(p);
        p = parents.get(key(p));
      }
      return path;
    }
    for (const [dx, dy] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
      const next = {
        x: current.x + dx,
        y: current.y + dy
      };
      if (!parents.has(key(next)) && canStand(next.x, next.y, scene)) {
        parents.set(key(next), current);
        queue.push(next);
      }
    }
  }
  return [];
}
