import test from "node:test";
import assert from "node:assert/strict";
import { getNearestPullout, hasPassedPullout } from "../src/alertEngine.js";
test("Returns the nearest qualifying pullout", () => {
    const testPullouts = [
        { id: 1, distance: 1500, relativeDirection: "Ahead", truckAccessible: true },
        { id: 2, distance: 500, relativeDirection: "Ahead", truckAccessible: true },
        { id: 3, distance: 1000, relativeDirection: "Ahead", truckAccessible: true }

    ]
    const near = getNearestPullout(testPullouts);
    assert.deepStrictEqual(near, testPullouts[1]);
}
)
test("ignore  closer pullout behinde the truck ", () => {
    const testPullouts = [
        { id: 1, distance: 200, relativeDirection: "Behind", truckAccessible: true },
        { id: 2, distance: 1000, relativeDirection: "Ahead", truckAccessible: true },
        { id: 3, distance: 1500, relativeDirection: "Ahead", truckAccessible: true }

    ]
    const near = getNearestPullout(testPullouts);
    assert.deepStrictEqual(near, testPullouts[1]);
})

const testCases = [
    {
        name: "Ignore inaccessible pullouts",
        pullouts: [
            { id: 1, distance: 1000, relativeDirection: "Ahead", truckAccessible: false },
            { id: 2, distance: 1000, relativeDirection: "Ahead", truckAccessible: true },
            { id: 3, distance: 1000, relativeDirection: "Ahead", truckAccessible: false }
        ],
        expected: {
            id: 2, distance: 1000, relativeDirection: "Ahead", truckAccessible: true

        }
    },
    {
        name: "Rejects zero distances",
        pullouts: [
            { id: 1, distance: 0, relativeDirection: "Ahead", truckAccessible: false },
            { id: 2, distance: 0, relativeDirection: "Ahead", truckAccessible: true },
            { id: 3, distance: 0, relativeDirection: "Ahead", truckAccessible: false }
        ],
        expected: null
    },
    {
        name: "Rejects negative distances",
        pullouts: [
            { id: 1, distance: -100, relativeDirection: "Ahead", truckAccessible: false },
            { id: 2, distance: -100, relativeDirection: "Ahead", truckAccessible: false },
            { id: 3, distance: -200, relativeDirection: "Ahead", truckAccessible: true }
        ],
        expected: null
    },
    {
        name: "Rejects Nan Distances",
        pullouts: [
            { id: 1, distance: NaN, relativeDirection: "Ahead", truckAccessible: true },
            { id: 2, distance: NaN, relativeDirection: "Ahead", truckAccessible: true },
            { id: 3, distance: NaN, relativeDirection: "Ahead", truckAccessible: true }
        ],
        expected: null
    },
    {
        name: "Rejects infinite Distances",
        pullouts: [
            { id: 1, distance: Infinity, relativeDirection: "Ahead", truckAccessible: true },

        ],
        expected: null
    },

    {
        name: "Rejects Empty Array",
        pullouts: [
        ],
        expected: null
    },
    {
        name: "Rejects  none qualifying distances",
        pullouts: [
            { id: 1, distance: 0, relativeDirection: "Behind", truckAccessible: false },
            { id: 2, distance: 200, relativeDirection: "Behind", truckAccessible: true },
            { id: 3, distance: 5757, relativeDirection: "Behind", truckAccessible: false }
        ],
        expected: null
    },
    {
        name: "Handle equal distances",
        pullouts: [
            { id: 1, distance: 500, relativeDirection: "Ahead", truckAccessible: true },
            { id: 2, distance: 500, relativeDirection: "Ahead", truckAccessible: true },
            { id: 3, distance: 500, relativeDirection: "Ahead", truckAccessible: false }
        ],
        expected:
            { id: 1, distance: 500, relativeDirection: "Ahead", truckAccessible: true }

    },


]
testCases.forEach(c => {
    test(c.name, () => {
        assert.deepStrictEqual(getNearestPullout(c.pullouts), c.expected);

    });
});
const testPassedPullouts = [
    { previousDistance: 30, currentDistance: 55, minimumDistance: 30, angleDiff: 170, expected: true },
    { previousDistance: 500, currentDistance: 525, minimumDistance: 500, angleDiff: 170, expected: false },
    { previousDistance: 100, currentDistance: 125, minimumDistance: 100, angleDiff: 135, expected: true },

    { previousDistance: 0, currentDistance: 25, minimumDistance: 0, angleDiff: 180, expected: true },

    { previousDistance: 50, currentDistance: 40, minimumDistance: 40, angleDiff: 160, expected: false },

    { previousDistance: 30, currentDistance: 55, minimumDistance: 30, angleDiff: 134, expected: false },

    { previousDistance: null, currentDistance: 55, minimumDistance: 30, angleDiff: 170, expected: false },

    { previousDistance: 30, currentDistance: Infinity, minimumDistance: 30, angleDiff: 170, expected: false },

    { previousDistance: 30, currentDistance: 55, minimumDistance: -10, angleDiff: 170, expected: false },

    { previousDistance: 30, currentDistance: 55, minimumDistance: 30, angleDiff: 181, expected: false },
]
testPassedPullouts.forEach(c => {
    test(`Checks passed pullouts at ${c.angleDiff} degrees`, () => {
        assert.strictEqual(
            hasPassedPullout(
                c.previousDistance,
                c.currentDistance,
                c.minimumDistance,
                c.angleDiff
            ),
            c.expected
        );
    });
});

