import restAreas from "../data/highway11.json" with { type: "json" };
import { angleDifference, classifyDirection } from "./angles.js";
import { getNearestPullout, hasPassedPullout } from "./alertEngine.js";
import { enrichPullouts } from "./restAreas.js";
//console.log(restAreas);
import { calculateHaversineDistance, calculateBearing } from "./geo.js";
const truck = { 
    latitude : 46.600000,
    longitude : -79.6535309,
    heading : 0
}

const pullout = restAreas[0];
const distance = calculateHaversineDistance( truck, pullout);
console.log(distance);
const enrichedPullouts = enrichPullouts(truck, restAreas);
//console.log(restAreas[0]);
//console.log(enrichedPullouts[0]);
//console.log(enrichedPullouts.length);
const nearestPullout = getNearestPullout(enrichedPullouts);
//console.log(nearestPullout);
const speed = 25;
const metresPerDegree = 111195
let activePulloutId = null;
let previousDistance = null;
let minimumDistance = Infinity;
let hasAlerted = false;
function resetTrackingState() {
    activePulloutId = null;
    previousDistance = null;
    minimumDistance = Infinity;
    hasAlerted = false;
}
setInterval (() => {
    truck.latitude += speed/metresPerDegree;
    const newEnrichedPullouts = enrichPullouts(truck, restAreas);
    if (activePulloutId === null){
    const nearestPullout = getNearestPullout(newEnrichedPullouts);
    activePulloutId = nearestPullout?.id?? null;
    }
   
    const activePullout = newEnrichedPullouts.find(p => p.id === activePulloutId);
    if(!activePullout){
        resetTrackingState();
        return;
    }
    minimumDistance = Math.min(minimumDistance, activePullout.distance);
    if(hasPassedPullout(previousDistance, activePullout.distance, minimumDistance, activePullout.angleDiff )){
        console.log("Pullout passed");
        resetTrackingState();
        return;
         }
    if(hasAlerted === false && activePullout.distance <= 3000 && activePullout.relativeDirection === "Ahead"){
        console.log("Upcoming Pullout");
        hasAlerted = true;
    }
    previousDistance = activePullout.distance
    console.log(activePullout);

}, 1000);
