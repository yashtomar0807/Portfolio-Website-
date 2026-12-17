import test from 'node:test';
import assert from 'node:assert/strict';
import { canStand, moveWithCollision, findPath, distance } from '../src/game/movement.js';
import { SPAWN, STATIONS, TREES, DOOR, EXIT } from '../src/game/world.js';
test('spawns and door approaches are walkable', () => {
  assert.ok(canStand(SPAWN.outdoor.x, SPAWN.outdoor.y, 'outdoor'));
  assert.ok(canStand(SPAWN.indoor.x, SPAWN.indoor.y, 'indoor'));
  assert.ok(canStand(DOOR.x, DOOR.y, 'outdoor'));
  assert.ok(canStand(EXIT.x, EXIT.y, 'indoor'));
});
test('house, pond, trees, walls, and furniture block movement', () => {
  for (const [x, y, scene] of [[550, 250, 'outdoor'], [200, 280, 'outdoor'], [100, 300, 'indoor'], [250, 200, 'indoor'], [700, 200, 'indoor'], [700, 350, 'indoor'], [363, 365, 'indoor']]) assert.equal(canStand(x, y, scene), false);
  for (const t of TREES) assert.equal(canStand(t.x + 40, t.y + 70, 'outdoor'), false);
  const stopped = moveWithCollision({
    x: 660,
    y: 330
  }, 0, -7, 'outdoor');
  assert.equal(stopped.y, 330);
});
test('diagonal movement can slide along obstacles', () => {
  const moved = moveWithCollision({
    x: 660,
    y: 330
  }, 5, -7, 'outdoor');
  assert.equal(moved.x, 665);
  assert.equal(moved.y, 330);
});
test('all four guide destinations are reachable from every other destination', () => {
  const starts = [{
    x: 320,
    y: 300
  }, ...Object.values(STATIONS)];
  for (const start of starts) for (const target of Object.values(STATIONS)) {
    const path = findPath(start, target);
    assert.ok(path.length > 0, `No route from ${JSON.stringify(start)} to ${target.label}`);
    assert.ok(distance(path.at(-1), target) < 1);
    for (const point of path) assert.ok(canStand(point.x, point.y, 'indoor'));
  }
});
test('guide routes never cut through furniture between grid points', () => {
  for (const target of Object.values(STATIONS)) {
    let previous = {
      x: 320,
      y: 300
    };
    for (const point of findPath(previous, target)) {
      for (let t = 0; t <= 1; t += .1) assert.ok(canStand(previous.x + (point.x - previous.x) * t, previous.y + (point.y - previous.y) * t, 'indoor'));
      previous = point;
    }
  }
});
