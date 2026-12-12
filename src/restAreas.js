import { calculateBearing, calculateHaversineDistance } from "./geo.js";
import { angleDifference, classifyDirection } from "./angles.js";
export function enrichPullouts(truck, pullouts) {
   return pullouts.map(p => {
    const bearing =calculateBearing( truck , p);
    const distance = calculateHaversineDistance( truck, p );
    const angleDiff =
    Number.isFinite(bearing)
        ? angleDifference(truck.heading, bearing)
        : null;
    const relativeDirection = classifyDirection(angleDiff);


    return {...p, 
    bearing,
    distance,
    angleDiff,
    relativeDirection
}
});
}