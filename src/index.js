
import restAreas from "../data/highway11.json" with { type: "json" };
import { getPulloutOptions, hasPassedPullout } from "./alertEngine.js";
import { enrichPullouts } from "./restAreas.js";

const truck = {
    latitude: 46.600000,
    longitude: -79.6535309,
    heading: 0,
    direction: "WT"
};

const speed = 25;
const metresPerDegree = 111195;

let activePulloutId = null;
let alternativePulloutId = null;
let previousDistance = null;
let minimumDistance = Infinity;
let hasAlerted = false;

const skippedPullouts = [];

function resetTrackingState() {
    activePulloutId = null;
    alternativePulloutId = null;
    previousDistance = null;
    minimumDistance = Infinity;
    hasAlerted = false;
}

function skipPullout() {
    if (activePulloutId === null) {
        return;
    }

    skippedPullouts.push(activePulloutId);
    resetTrackingState();
}

function resetJourney() {
    skippedPullouts.length = 0;
    resetTrackingState();
}

setInterval(() => {
    truck.latitude += speed / metresPerDegree;

    const newEnrichedPullouts = enrichPullouts(truck, restAreas);

    // Preserve the selected pullouts until the primary is passed or skipped.
    if (activePulloutId === null) {
        const nearestPulloutOptions = getPulloutOptions(
            newEnrichedPullouts,
            skippedPullouts,
            truck.direction
        );

        activePulloutId = nearestPulloutOptions?.nearestOverall?.id ?? null;
        alternativePulloutId = nearestPulloutOptions?.nearestSameSide?.id ?? null;
    }

    const activePullout = newEnrichedPullouts.find(
        p => p.id === activePulloutId
    );

    const alternativePullout = alternativePulloutId !== null
        ? newEnrichedPullouts.find(p => p.id === alternativePulloutId)
        : null;

    if (!activePullout) {
        resetTrackingState();
        return;
    }

    minimumDistance = Math.min(minimumDistance, activePullout.distance);

    if (hasPassedPullout(
        previousDistance,
        activePullout.distance,
        minimumDistance,
        activePullout.angleDiff
    )) {
        console.log("Pullout passed");
        resetTrackingState();
        return;
    }

    if (
        hasAlerted === false &&
        activePullout.distance <= 3000 &&
        activePullout.relativeDirection === "Ahead"
    ) {
        console.log("Upcoming Pullout");
        hasAlerted = true;
    }

    previousDistance = activePullout.distance;

    console.log(activePullout);

    if (activePullout.direction !== truck.direction) {
        console.log("Opposite-side pullout. Enter only when safe and permitted.");
    }

    if (alternativePullout) {
        console.log("Same-side alternative:");
        console.log(alternativePullout);
    }

}, 1000);

// Temporary timers for testing skip and journey reset.
setTimeout(() => {
    skipPullout();
}, 5000);

setTimeout(() => {
    skipPullout();
}, 10000);

setTimeout(() => {
    resetJourney();
}, 15000);
