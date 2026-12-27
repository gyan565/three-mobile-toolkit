'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { VirtualJoystick, TouchCameraController, ActionButton, PerformanceMonitor } = require('../src/index.js');

test('joystick deadzone and clamp', () => {
  const j = new VirtualJoystick(null, { deadzone: 0.12 });
  assert.deepStrictEqual(j.setFromOffset(0.05, 0.05), { x: 0, y: 0, magnitude: 0 });
  const v = j.setFromOffset(3, 4);
  assert.ok(Math.abs(v.magnitude - 1) < 1e-9);
  assert.ok(Math.abs(v.x - 0.6) < 1e-9 && Math.abs(v.y - 0.8) < 1e-9);
});

test('camera pitch is clamped', () => {
  const c = new TouchCameraController(null, {});
  c.rotate(0, 100000); assert.strictEqual(c.pitch, c.maxPitch);
  c.rotate(0, -100000); assert.strictEqual(c.pitch, c.minPitch);
  const cam = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {} };
  c.applyTo(cam, { x: 0, y: 0, z: 0 });
  assert.ok(Number.isFinite(cam.position.x + cam.position.y + cam.position.z));
  // Direction: yaw 0 => camera behind player at +z, forward is -z.
  // Joystick up / W is iz=-1 (screen-down positive), S / down is iz=+1.
  const d = new TouchCameraController(null, { yaw: 0 });
  assert.deepStrictEqual(d.groundMove(0, -1), { x: 0, z: -1 }); // W/up: forward, away
  assert.deepStrictEqual(d.groundMove(0, 1), { x: 0, z: 1 });   // S/down: toward camera
  assert.deepStrictEqual(d.groundMove(1, 0), { x: 1, z: 0 });   // D/right
  assert.deepStrictEqual(d.groundMove(-1, 0), { x: -1, z: 0 }); // A/left
  // Camera orbited 90deg (camera at +x looking -x): forward=-x, right=-z.
  const d2 = new TouchCameraController(null, { yaw: Math.PI / 2 });
  const f = d2.groundMove(0, -1), r = d2.groundMove(1, 0);
  assert.ok(Math.abs(f.x + 1) < 1e-9 && Math.abs(f.z) < 1e-9, 'forward ' + JSON.stringify(f));
  assert.ok(Math.abs(r.x) < 1e-9 && Math.abs(r.z + 1) < 1e-9, 'right ' + JSON.stringify(r));
});

test('action button press/release fires once', () => {
  let presses = 0, releases = 0;
  const b = new ActionButton(null, { onPress: () => presses++, onRelease: () => releases++ });
  b.press(); b.press(); assert.strictEqual(presses, 1); assert.strictEqual(b.pressed, true);
  b.release(); b.release(); assert.strictEqual(releases, 1); assert.strictEqual(b.pressed, false);
});

test('performance monitor scales down on low fps, up on high', () => {
  const p = new PerformanceMonitor({ targetFps: 50 });
  p.adjust(20); assert.ok(p.scale < 1);
  for (let i = 0; i < 10; i++) p.adjust(5);
  assert.strictEqual(p.scale, p.minScale);
  for (let i = 0; i < 20; i++) p.adjust(120);
  assert.strictEqual(p.scale, p.maxScale);
  // update() computes fps from timestamps
  const q = new PerformanceMonitor({});
  for (let t = 0; t <= 1000; t += 16.7) q.update(t);
  assert.ok(q.fps >= 55 && q.fps <= 65, 'fps=' + q.fps);
});
