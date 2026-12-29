import assert from "node:assert/strict";
import { test } from "node:test";
import { getAvatarOffset } from "../src/lib/avatar-motion.mjs";

const bounds = { left: 100, top: 200, width: 400, height: 600 };

test("center stays at rest", () => {
  assert.deepEqual(getAvatarOffset(bounds, 300, 500), { x: 0, y: 0 });
});

test("moves in all four cardinal directions", () => {
  assert.deepEqual(getAvatarOffset(bounds, 100, 500), { x: -32, y: 0 });
  assert.deepEqual(getAvatarOffset(bounds, 500, 500), { x: 32, y: 0 });
  assert.deepEqual(getAvatarOffset(bounds, 300, 200), { x: 0, y: -32 });
  assert.deepEqual(getAvatarOffset(bounds, 300, 800), { x: 0, y: 32 });
});

test("moves diagonally and proportionally", () => {
  assert.deepEqual(getAvatarOffset(bounds, 400, 650), { x: 16, y: 16 });
  assert.deepEqual(getAvatarOffset(bounds, 200, 350), { x: -16, y: -16 });
  assert.deepEqual(getAvatarOffset(bounds, 400, 350), { x: 16, y: -16 });
  assert.deepEqual(getAvatarOffset(bounds, 200, 650), { x: -16, y: 16 });
});

test("clamps out-of-bounds coordinates and scales down for narrower portraits", () => {
  assert.deepEqual(getAvatarOffset(bounds, -100, 1000), { x: -32, y: 32 });
  assert.deepEqual(getAvatarOffset({ ...bounds, width: 200 }, 300, 500), { x: 18, y: 0 });
  assert.deepEqual(getAvatarOffset({ ...bounds, width: 0 }, 300, 500), { x: 0, y: 0 });
});
