/** Formats seconds into "2m 30s" or "1h 2m" */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remainMins = mins % 60;
  return remainMins > 0 ? `${hrs}h ${remainMins}m` : `${hrs}h`;
}

/** Formats distance in metres: "45m", "1.2 km" */
export function formatDistance(metres: number): string {
  if (metres < 1000) return `${Math.round(metres)}m`;
  return `${(metres / 1000).toFixed(1)} km`;
}

/** Formats paise (integer) to a human-readable INR string: 19900 → "₹199" */
export function formatINR(paise: number): string {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}
