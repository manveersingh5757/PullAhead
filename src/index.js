import restAreas from "../data/highway11.json" with { type: "json" };
import { angleDifference, classifyDirection } from "./angles.js";

//console.log(restAreas);
import { calculateHaversineDistance, calculateBearing } from "./geo.js";
const truck = { 
    latitude : 46.600000,
    longitude : -79.650000,
    heading : 0
}

const pullout = restAreas[0];
const distance = calculateHaversineDistance( truck, pullout);
console.log(distance);
const enrichedPullouts = restAreas.map(p => {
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
//console.log(restAreas[0]);
console.log(enrichedPullouts[0]);
console.log(enrichedPullouts.length);