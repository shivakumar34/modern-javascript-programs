// grades.test.mjs: automated tests with Node's built-in test runner
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { grade, average } from "./grades.mjs";
describe("grade()", () => {
  test("gives O for 90 and above", () => {
    assert.equal(grade(90), "O");
    assert.equal(grade(100), "O");
  });
  test("handles the boundaries", () => {
    assert.equal(grade(89.9), "A+");
    assert.equal(grade(40), "C");
    assert.equal(grade(39.9), "F");
  });
});
describe("average()", () => {
  test("averages numbers", () => assert.equal(average([2, 4, 9]), 5));
  test("returns 0 for an empty list", () => {
    assert.equal(average([]), 0);
  });
});
