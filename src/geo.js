import { isValidCoordinates } from "./validation.js";
import { normalizeAngle } from "./angles.js";
export function toRadians(degrees) {
    return (degrees * Math.PI) / 180;
}
export function toDegrees (radians){
    return ( (radians * 180) / Math.PI );
}
export function calculateHaversineDistance(truck, pullout) {
if(!isValidCoordinates(truck) || !isValidCoordinates(pullout)){
    throw new Error("Invalid coordinates");
}
const R = 6371000;
const { latitude: lat1, longitude: lon1 } = truck;
const { latitude: lat2, longitude: lon2 } = pullout;
const phi1 = toRadians(lat1);
const phi2 = toRadians(lat2);
const deltaPhi = toRadians(lat2 - lat1);
const deltaLambda = toRadians(lon2 - lon1);
const a = 
    Math.sin(deltaPhi / 2) ** 2 + 
    Math.cos(phi1) * Math.cos(phi2) * 
    Math.sin(deltaLambda / 2) ** 2;
const clampedA = Math.max(Math.min(a, 1), 0);
const c = 2 * Math.atan2(Math.sqrt(clampedA),Math.sqrt(1-clampedA));
return R * c ;
}

export function calculateBearing(truck, pullout) {
    if(!isValidCoordinates(truck) || !isValidCoordinates(pullout)){
        throw new Error ( "Invalid coordinates");
    }
    const { latitude : lat1,longitude : lon1} = truck;
    const { latitude : lat2, longitude : lon2} = pullout;
    if ( lat1 === lat2 && lon1 === lon2){
        return null;
    }
    const phi1 = toRadians(lat1);
    const phi2 = toRadians(lat2);
    const deltaLambda = toRadians(lon2 - lon1);
    const y = Math.sin(deltaLambda) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
    const theta = Math.atan2(y, x) ;
    const thetaDegree = toDegrees(theta);
    return normalizeAngle(thetaDegree);
}

