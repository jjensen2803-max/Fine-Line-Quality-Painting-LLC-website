import { useRef, useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

/**
 * ServiceAreaMap Component
 * Displays a map showing Cache Valley service area with 75-mile radius coverage
 * Shows the Service Hub marker at Preston, ID
 */
export default function ServiceAreaMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    const map = L.map(mapContainer.current).setView([42.0987, -111.8747], 8);
    mapRef.current = map;

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Center coordinates for Preston, ID (Service Hub)
    const centerLat = 42.0987;
    const centerLng = -111.8747;
    const radiusMiles = 75;

    // Add service radius circle (75 miles = ~120.7 km)
    const radiusMeters = radiusMiles * 1609.34;
    L.circle([centerLat, centerLng], {
      radius: radiusMeters,
      color: '#0088CC',
      fillColor: '#0088CC',
      fillOpacity: 0.15,
      weight: 2,
      opacity: 0.8,
    }).addTo(map);

    // Add the Service Hub marker
    const marker = L.marker([centerLat, centerLng], {
      title: 'Fine Line Quality Painting',
    }).addTo(map);

    // Add popup with service hub information
    const popupContent = `
      <div style="padding: 8px 12px; font-family: Arial, sans-serif; line-height: 1.4; min-width: 200px;">
        <h3 style="margin: 0 0 4px 0; color: #0088CC; font-size: 14px; font-weight: bold;">Fine Line Quality Painting</h3>
        <p style="margin: 0 0 2px 0; font-size: 12px;">📍 Preston, ID (Service Hub)</p>
        <p style="margin: 0; font-size: 12px;">📞 (208) 852-6553</p>
      </div>
    `;

    marker.bindPopup(popupContent);
    marker.openPopup();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      className="w-full h-full rounded-2xl overflow-hidden shadow-md"
      style={{ minHeight: '500px' }}
    />
  );
}
