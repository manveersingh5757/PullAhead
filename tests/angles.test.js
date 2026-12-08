import test from "node:test";
import assert from "node:assert/strict";
import { normalizeAngle, angleDifference, classifyDirection } from "../src/angles.js";

test("Normalizes a negative angle", () => {
    assert.equal(normalizeAngle(-1), 359);
});
test("Normalizes a positive angle", () => {
    assert.equal(normalizeAngle(90), 90);
});
test("Normalizes a complete rotation angle", () => {
    assert.equal(normalizeAngle(360), 0);
});
test("Normalizes a beyond one rotation  angle", () => {
    assert.equal(normalizeAngle(361), 1);
});
test("Normalizes a negative full rotation angle", () => {
    assert.equal(normalizeAngle(-720), 0);
});
test("Normalizes a decimal angle", () => {
    assert.equal(normalizeAngle(45.5), 45.5);
});
test("Calculates angle across zero degrees", () => {
    assert.equal(angleDifference(350, 20), 30);
});
test("Calculates angle across 90 degrees", () => {
    assert.equal(angleDifference(90, 90), 0);
});
test("Calculates angle across zero 180 degrees", () => {
    assert.equal(angleDifference(0, 180), 180);
});
test("Calculates angle across 359 1 degrees", () => {
    assert.equal(angleDifference(359, 1), 2);
});
test("Calculates angle across -20 30 degrees", () => {
    assert.equal(angleDifference(-20, 30), 50);
});
test("Calculates angle across 720 90 degrees", () => {
    assert.equal(angleDifference(720, 90), 90);
});
test("Calculates angle across 20 350 degrees", () => {
    assert.equal(angleDifference(20, 350), 30);
});
const classificationCases = [
    { input: 0, expected: "Ahead" },
    { input: 45, expected: "Ahead" },
    { input: 45.01, expected: "Side" },
    { input: 134.99, expected: "Side" },
    { input: 135, expected: "Behind" },
    { input: 180, expected: "Behind" },
    { input: -1, expected: null },
    { input: 181, expected: null },
    { input: null, expected: null },
    { input: NaN, expected: null },
    { input: "30", expected: null }
];

classificationCases.forEach(c => {
    test(`Classifies ${c.input} as ${c.expected}`, () => {
        assert.strictEqual(
            classifyDirection(c.input), c.expected
        );
    });
});
