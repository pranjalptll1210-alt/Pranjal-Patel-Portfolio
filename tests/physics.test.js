import test from "node:test";
import assert from "node:assert/strict";
import { createState, step, jump, overlaps } from "../game/physics.js";
test("jump lands, cannot double-jump, and is stable across frame rates", () => {
  const outcomes = [];
  for (const fps of [30, 60, 120]) {
    const s = createState(() => 0.5);
    s.running = true;
    s.spawn = 100;
    assert.equal(jump(s), true);
    step(s, 1 / fps);
    assert.equal(jump(s), false);
    let apex = s.y;
    for (let i = 1; i < fps; i++) {
      step(s, 1 / fps);
      apex = Math.min(apex, s.y);
    }
    assert.equal(s.y, 0);
    assert.equal(s.vy, 0);
    assert.ok(apex < -94 && apex > -100);
    outcomes.push(s.distance);
  }
  assert.ok(Math.max(...outcomes) - Math.min(...outcomes) < 0.2);
});
test("collision ends a run, jumping clears an obstacle, pause freezes physics", () => {
  const s = createState();
  s.running = true;
  s.obstacles = [{ x: 110, w: 30, h: 38, kind: 0 }];
  step(s, 1 / 60);
  assert.equal(s.over, true);
  const airborne = createState();
  airborne.running = true;
  airborne.y = -120;
  airborne.obstacles = [{ x: 110, w: 30, h: 38, kind: 0 }];
  step(airborne, 1 / 60);
  assert.equal(airborne.over, false);
  airborne.running = false;
  const distance = airborne.distance;
  step(airborne, 0.1);
  assert.equal(airborne.distance, distance);
  assert.equal(
    overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 }),
    false,
  );
});
test("obstacles stay fairly spaced and speed is capped", () => {
  const s = createState(() => 0);
  s.running = true;
  s.elapsed = 500;
  s.spawn = 0;
  s.y = -10000;
  step(s, 0.01);
  assert.equal(s.obstacles.length, 1);
  assert.ok(s.spawn >= 1.24);
  assert.equal(s.speed, 440);
  for (let i = 0; i < 120; i++) step(s, 0.01);
  assert.equal(s.obstacles.length, 1);
});

test("rapid input cannot double-jump; a late landing input is buffered once", () => {
  const s = createState();
  s.running = true;
  s.spawn = 100;
  assert.equal(jump(s), true);
  assert.equal(jump(s), false);
  s.y = -6;
  s.vy = 400;
  assert.equal(jump(s), false);
  step(s, 0.03);
  assert.ok(s.vy < 0);
  assert.ok(s.y < 0);
  assert.equal(s.jumpBuffer, 0);
});
test("mobile difficulty has its own speed cap and pause freezes a queued jump", () => {
  const s = createState();
  s.running = true;
  s.speedLimit = 360;
  s.elapsed = 200;
  s.spawn = 100;
  step(s, 0.05);
  assert.equal(s.speed, 360);
  s.running = false;
  s.jumpBuffer = 0.08;
  step(s, 0.1);
  assert.equal(s.jumpBuffer, 0.08);
});
