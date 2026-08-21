import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, 16);
  }, [center, map]);

  return null;
}

export default function LiveMap({ lat, lng }) {
  const position = [lat || 11.0168, lng || 76.9558];

  return (
    <MapContainer
      center={position}
      zoom={16}
      scrollWheelZoom={true}
      style={{
        height: "260px",
        width: "100%",
      }}
    >
      <ChangeView center={position} />

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position}>
        <Popup>
          🚛 Mining Truck
          <br />
          Live GPS Location
        </Popup>
      </Marker>
    </MapContainer>
  );
}