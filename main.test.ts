import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"), "line must not contain a newline");
  assert.equal(LINE.trim(), LINE);
});

test("line length is between 1 and 160 characters", () => {
  assert.ok(LINE.length >= 1, `too short: ${LINE.length}`);
  assert.ok(LINE.length <= 160, `too long: ${LINE.length}`);
});

test("line names Santa's backup reindeer", () => {
  assert.match(LINE, /Santa/);
  assert.match(LINE, /Rudolph/);
  assert.match(LINE, /Encore/);
});
