package com.staffora.workforce;

public final class OfficePunchGeoFence {
    public boolean withinOfficeRadiusMeters(double lat, double lng, double officeLat, double officeLng, double radiusMeters) {
        if (Math.abs(lat) > 90 || Math.abs(lng) > 180 || radiusMeters <= 0) return false;
        double dLat = Math.toRadians(lat - officeLat);
        double dLng = Math.toRadians(lng - officeLng);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
            + Math.cos(Math.toRadians(officeLat)) * Math.cos(Math.toRadians(lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        double meters = 6371000.0 * 2.0 * Math.atan2(Math.sqrt(a), Math.sqrt(1.0 - a));
        return meters <= radiusMeters;
    }
}
