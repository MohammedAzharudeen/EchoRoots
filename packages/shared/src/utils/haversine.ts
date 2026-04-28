const EARTH_RADIUS_M = 6_371_000;

/**
 * Returns straight-line distance in metres between two lat/lng coordinates.
 * Accurate within ~0.5% at distances relevant to GPS triggers (<500m).
 */
export function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

  return EARTH_RADIUS_M * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Returns true if the given point is within radiusMetres of the target. */
export function isWithinRadius(
  guestLat: number,
  guestLng: number,
  targetLat: number,
  targetLng: number,
  radiusMetres: number
): boolean {
  return haversineDistance(guestLat, guestLng, targetLat, targetLng) <= radiusMetres;
}
