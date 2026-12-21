import test from "node:test";
import assert from "node:assert/strict";
import { getNearestPullout, hasPassedPullout, getPulloutOptions } from "../src/alertEngine.js";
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

const pullouts = [
    { id: 1, distance: 10, relativeDirection: "Ahead", truckAccessible: true },
    { id: 2, distance: 200, relativeDirection: "Ahead", truckAccessible: true },
    { id: 3, distance: 5757, relativeDirection: "Ahead", truckAccessible: true }
]

const skippedPulloutsTestCases = [
    {
        name: " first skipped pullout",
        skippedPullouts: [1],
        expected: 2
    },
    {
        name: " first second skipped pullout",
        skippedPullouts: [1, 2],
        expected: 3
    },
    {
        name: " third skipped pullout",
        skippedPullouts: [3],
        expected: 1
    },
    {
        name: " empty skipped pullout",
        skippedPullouts: [],
        expected: 1
    },
    {
        name: " all skipped pullout",
        skippedPullouts: [1, 2, 3],
        expected: null
    },
    {
        name: " skipped pullout not in array",
        skippedPullouts: [4],
        expected: 1
    },
    {
        name: " no skipped pullout",
        expected: 1
    }
]

skippedPulloutsTestCases.forEach(c => {
    test(c.name, () => {
        assert.strictEqual(
            getNearestPullout(pullouts, c.skippedPullouts)?.id ?? null,
            c.expected
        );
    });
});

const directionTestPullouts = [
    {
        id: 1,
        distance: 100,
        direction: "WT",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: 2,
        distance: 200,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: 3,
        distance: 300,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: 4,
        distance: 50,
        direction: "TW",
        relativeDirection: "Behind",
        truckAccessible: true
    },
    {
        id: 5,
        distance: 80,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: false
    }
];

const inAccessiblePullouts = [
    {
        id: 1,
        distance: 100,
        direction: "WT",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: 2,
        distance: 200,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: false
    },
    {
        id: 3,
        distance: 300,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: false
    }
];

const behindPullouts = [
    {
        id: 1,
        distance: 100,
        direction: "WT",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: 2,
        distance: 200,
        direction: "TW",
        relativeDirection: "Behind",
        truckAccessible: true
    },
    {
        id: 3,
        distance: 300,
        direction: "TW",
        relativeDirection: "Behind",
        truckAccessible: true
    }
];

const directionTestCases = [
    {
        name: " if direction is not supplied",
        expected: {
            id: 1,
            distance: 100,
            direction: "WT",
            relativeDirection: "Ahead",
            truckAccessible: true
        }
    },
    {
        name: " if direction supplied is TW",
        direction: "TW",
        expected: {
            id: 2,
            distance: 200,
            direction: "TW",
            relativeDirection: "Ahead",
            truckAccessible: true
        },
    },
    {
        name: " if direction supplied is WT",
        direction: "WT",
        expected: {
            id: 1,
            distance: 100,
            direction: "WT",
            relativeDirection: "Ahead",
            truckAccessible: true
        }
    },
    {
        name: ` if direction supplied is Empty ""`,
        direction: "",
        skippedPullouts: [],
        expected: null

    },
    {
        name: " if direction is WT but skipped ID is 1",
        direction: "WT",
        skippedPullouts: [1],
        expected: null
    },
    {
        name: " if direction is TW but pullout is inaccesible",
        direction: "TW",
        pullouts: inAccessiblePullouts,
        skippedPullouts: [],
        expected: null
    },
    {
        name: " if direction is TW but pullout are Behind",
        direction: "TW",
        pullouts: behindPullouts,
        skippedPullouts: [],
        expected: null
    },

]


directionTestCases.forEach(c => {
    test(c.name, () => {
        assert.strictEqual(
            getNearestPullout(c.pullouts ?? directionTestPullouts, c.skippedPullouts, c.direction)?.id ?? null,
            c.expected?.id ?? null
        )

    })
})



/*function findFirstDuplicate(number){
    const recorded = new Set();
    for ( const n of number){
        if(recorded.has(n)){
            return n
        }
        recorded.add(n);
        
    }
    return null


}*/
const optionsTestPullouts = [
    {
        id: "H11-001",
        distance: 100,
        direction: "WT",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: "H11-002",
        distance: 200,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: true
    },
    {
        id: "H11-003",
        distance: 300,
        direction: "TW",
        relativeDirection: "Ahead",
        truckAccessible: true
    }
];

const optionsTestCases = [

    {
        name: "Truck Direction TW and skipped none",
        direction: "TW",
        skippedPullouts: [],
        expectedOverall: "H11-001",
        expectedSameSide: "H11-002"
    },
    {
        name: "Truck Direction WT and skipped none",
        direction: "WT",
        skippedPullouts: [],
        expectedOverall: "H11-001",
        expectedSameSide: null
    },
    {
        name: "Truck Direction WT and skipped H11-001",
        direction: "TW",
        skippedPullouts: ["H11-001"],
        expectedOverall: "H11-002",
        expectedSameSide: null
    },
    {
        name: "Truck Direction TW and skipped H11-002",
        direction: "TW",
        skippedPullouts: ["H11-002"],
        expectedOverall: "H11-001",
        expectedSameSide: "H11-003"
    },
    {
        name: "Truck Direction TW and skipped H11-002 and H11-003",
        direction: "TW",
        skippedPullouts: ["H11-002", "H11-003"],
        expectedOverall: "H11-001",
        expectedSameSide: null
    },
    {
        name: "Truck Direction TW and skipped all",
        direction: "TW",
        skippedPullouts: ["H11-001", "H11-003", "H11-002"],
        expectedOverall: null,
        expectedSameSide: null
    },
    {
    name: "Custom limit excludes same-side alternative",
    direction: "TW",
    skippedPullouts: [],
    maxSearchDistance: 150,
    expectedOverall: "H11-001",
    expectedSameSide: null
    },
   {
    name: "Custom limit excludes all pullouts",
    direction: "TW",
    skippedPullouts: [],
    maxSearchDistance: 50,
    expectedOverall: null,
    expectedSameSide: null
   }
]
optionsTestCases.forEach(c => {

    test(c.name, () => {

        const result = getPulloutOptions(
            optionsTestPullouts,
            c.skippedPullouts,
            c.direction,
            c.maxSearchDistance
        );

        assert.strictEqual(
            result.nearestSameSide?.id ?? null,
            c.expectedSameSide
        )
        assert.strictEqual(
            result.nearestOverall?.id ?? null,
            c.expectedOverall
        )

    })

})
const searchDistanceTestCases = [
    {
        name: "Accepts distance below default limit",
        distance: 74999,
        expected: 1
    },
    {
        name: "Accepts exact search boundary",
        distance: 75000,
        expected: 1
    },
    {
        name: "Rejects distance beyond default limit",
        distance: 75001,
        expected: null
    },
    {
        name: "Rejects distance beyond custom limit",
        distance: 40000,
        maxSearchDistance: 30000,
        expected: null
    },
    {
        name: "Accepts distance within custom limit",
        distance: 90000,
        maxSearchDistance: 100000,
        expected: 1
    }
];

searchDistanceTestCases.forEach(c => {
    test(c.name, () => {
        const testPullouts = [
            {
                id: 1,
                distance: c.distance,
                relativeDirection: "Ahead",
                truckAccessible: true
            }
        ];

        const result = getNearestPullout(
            testPullouts,
            undefined,
            undefined,
            c.maxSearchDistance
        );

        assert.strictEqual(result?.id ?? null, c.expected);
    });
});