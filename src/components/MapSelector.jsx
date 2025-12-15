import { MapContainer, TileLayer, Marker, Circle, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
});

function MapSelector({ lat, lng, setLat, setLng, radius = 100 }) {
  function MarkerHandler() {
    useMapEvents({
      click(e) {
        setLat(e.latlng.lat);
        setLng(e.latlng.lng);
      },
    });

    return (
      <Marker
        position={[lat, lng]}
        icon={icon}
        draggable
        eventHandlers={{
          dragend: (e) => {
            const pos = e.target.getLatLng();
            setLat(pos.lat);
            setLng(pos.lng);
          },
        }}
      />
    );
  }

  // Circle styling
  const circleFillColor = "#3498db"; // Blue color
  const circleBorderColor = "#2980b9"; // Darker blue border

  return (
    <MapContainer 
      center={[lat, lng]} 
      zoom={15} 
      style={{ height: "400px", width: "100%" }}
      className="map-container"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {/* Radius Circle */}
      <Circle
        center={[lat, lng]}
        radius={radius}
        pathOptions={{
          fillColor: circleFillColor,
          fillOpacity: 0.2, // Light fill
          color: circleBorderColor,
          weight: 3, // Border thickness
          opacity: 0.8, // Border opacity
          dashArray: "5, 10", // Dashed border
        }}
      />
      
      {/* Center Marker */}
      <MarkerHandler />
    </MapContainer>
  );
}

export default MapSelector;