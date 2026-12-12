import { normalizeAngle } from "./angles.js";
console.log(normalizeAngle(-20));
export function getNearestPullout(pullouts){
    return pullouts.filter(p=> p.relativeDirection === "Ahead"
        && Number.isFinite(p.distance) && p.distance > 0 && p.truckAccessible)
        .reduce((near,p) => p.distance < (near?.distance?? Infinity) ? p : near , null)
    
}
export function hasPassedPullout(
    previousDistance,
    currentDistance,
    minimumDistance,
    angleDiff
) {
    const distances = [ previousDistance, 
        currentDistance, minimumDistance
    ];
    const validDistances = distances.every ( d => 
        Number.isFinite(d) && d >= 0);
    const validAngle = Number.isFinite(angleDiff) && angleDiff >= 0 && angleDiff <= 180 
    if( !validDistances || !validAngle)
    {
        return false;
    }
   return (previousDistance < currentDistance) && 
    (minimumDistance <= 100) &&
    (angleDiff >= 135)

}