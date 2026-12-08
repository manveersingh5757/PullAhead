export function normalizeAngle(angle) { 
    return ((angle % 360) + 360 ) % 360;
};
export function angleDifference(heading, bearing) {
    const difference = normalizeAngle(bearing - heading);
    return Math.min(difference , 360 - difference);

}
export function classifyDirection(angleDiff) {
    if (!Number.isFinite(angleDiff) || angleDiff < 0 || angleDiff > 180) {
        return null;
    }

    return angleDiff <= 45
        ? "Ahead"
        : angleDiff < 135
            ? "Side"
            : "Behind";
}