import test from "node:test";
import assert from "node:assert/strict";
import { toRadians , calculateHaversineDistance } from "../src/geo.js";
import { calculateBearing } from "../src/geo.js";
test("Converts 0 degrees to radians", () => {
    assert.strictEqual(toRadians(0), 0);});
    test("Converts 180 degrees to radians", () => {
    assert.strictEqual(toRadians(180), Math.PI);
});
test("Converts 360 degrees to radians", () => {
    assert.strictEqual(toRadians(360), 2 * Math.PI);
});

test("Haversine returns zero for identical coordinates", () => {
    const truck = { latitude : 46.6, longitude : -79.65 } ;
    const pullout = { latitude : 46.6, longitude : -79.65 } ;
    assert.strictEqual(calculateHaversineDistance(truck, pullout), 0);

});
test("Haversine calculates one degree along the equator", () => {
    const truck = { latitude: 0, longitude: 0 };
    const pullout = { latitude: 0, longitude: 1 };

    const expected = (2 * Math.PI * 6371000) / 360;
    const actual = calculateHaversineDistance(truck, pullout);
    const tolerance = 0.001;

    assert.ok(Math.abs(actual - expected) <= tolerance);
});
test("Haversine distance is symmetric", () => {
    const truck = { latitude: 46.6, longitude: -79.65 };
    const pullout = { latitude: 48.9, longitude: -80.92 };

    const distance1 = calculateHaversineDistance(truck, pullout);
    const distance2 = calculateHaversineDistance(pullout, truck);
    const tolerance = 0.001;
    assert.ok(Math.abs(distance1 - distance2) <= tolerance) ;
});

test("Haversine calculates distance between poles", () => {
    const north = { latitude: 90, longitude: 0 };
    const south = { latitude: -90, longitude: 0 };

    const tolerance = 0.001;

    const actual = calculateHaversineDistance(north, south);
    const expected = Math.PI * 6371000;

    assert.ok(Math.abs(actual - expected) <= tolerance);
});

test("throws invalid coordinates error", () => {
    const truck = { latitude: 91, longitude: 50 };
    const pullout = { latitude: 46.6, longitude: -79.65 };
    assert.throws(() => { calculateHaversineDistance(truck, pullout);}, {
        message : "Invalid coordinates"
    });
})

test("Bearing returns zero degrees for north", () => {
    const truck = { latitude : 0 , longitude : 0};
    const pullout = { latitude : 1, longitude : 0};
    assert.strictEqual(calculateBearing(truck, pullout), 0);

    
})
test("Bearing returns 90 degrees for east", () => {
    const truck = { latitude : 0 , longitude : 0};
    const pullout = { latitude : 0, longitude : 1};
    assert.strictEqual(calculateBearing(truck, pullout), 90);

    
})
test("Bearing returns 180 degrees for south", () => {
    const truck = { latitude : 0 , longitude : 0};
    const pullout = { latitude : -1, longitude : 0};
    assert.strictEqual(calculateBearing(truck, pullout), 180);

    
})
test("Bearing returns 270 degrees for west", () => {
    const truck = { latitude : 0 , longitude : 0};
    const pullout = { latitude : 0, longitude : -1};
    assert.strictEqual(calculateBearing(truck, pullout), 270);

    
})
