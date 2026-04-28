import type { GeoPoint } from '../types';

/** Returns true if lat/lng values are in valid WGS-84 range */
export function isValidCoordinate(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/** Extracts [lat, lng] from a GeoJSON Point (which stores [lng, lat]) */
export function geoPointToLatLng(point: GeoPoint): [lat: number, lng: number] {
  return [point.coordinates[1], point.coordinates[0]];
}

/** Builds a GeoJSON Point from lat/lng (note: GeoJSON stores as [lng, lat]) */
export function latLngToGeoPoint(lat: number, lng: number): GeoPoint {
  return { type: 'Point', coordinates: [lng, lat] };
}
