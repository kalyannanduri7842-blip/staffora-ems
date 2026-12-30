export function isWithinOfficePerimeter(lat: number, lng: number, officeLat: number, officeLng: number, radiusMeters: number): boolean {
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180 || radiusMeters <= 0) return false;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat - officeLat);
  const dLng = toRad(lng - officeLng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(officeLat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
  const meters = 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return meters <= radiusMeters;
}
