import { normalizeAngle } from "./angles.js";
console.log(normalizeAngle(-20));

export function getNearestPullout(
    pullouts,
    skippedPullouts = [],
    direction,
    maxSearchDistance = 75000
) {
    return pullouts
        .filter(p =>
            p.relativeDirection === "Ahead" &&
            Number.isFinite(p.distance) &&
            p.distance > 0 &&
            p.distance <= maxSearchDistance &&
            p.truckAccessible &&
            !skippedPullouts.includes(p.id) &&
            (direction === undefined || direction === p.direction)
        )
        .reduce(
            (near, p) => p.distance < (near?.distance ?? Infinity)
                ? p
                : near,
            null
        );
}

export function hasPassedPullout(
    previousDistance,
    currentDistance,
    minimumDistance,
    angleDiff
) {
    const distances = [previousDistance,
        currentDistance, minimumDistance
    ];
    const validDistances = distances.every(d =>
        Number.isFinite(d) && d >= 0);
    const validAngle = Number.isFinite(angleDiff) && angleDiff >= 0 && angleDiff <= 180
    if (!validDistances || !validAngle) {
        return false;
    }
    return (previousDistance < currentDistance) &&
        (minimumDistance <= 100) &&
        (angleDiff >= 135)

}

export function getPulloutOptions(pullouts, skippedPullouts, direction, maxSearchDistance = 75000){
    const nearestOverall = getNearestPullout(pullouts,skippedPullouts,undefined, maxSearchDistance);
    let nearestSameSide = null;
    
    if (nearestOverall !== null && nearestOverall.direction !== direction){
       nearestSameSide = getNearestPullout(pullouts, skippedPullouts, direction, maxSearchDistance)
    }
    return { nearestOverall, nearestSameSide}
    
}