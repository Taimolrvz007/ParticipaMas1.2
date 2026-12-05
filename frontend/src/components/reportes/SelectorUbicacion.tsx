import { useEffect } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";

export interface Posicion {
  lat: number;
  lng: number;
}

const icono = divIcon({
  className: "",
  html: '<div style="width:26px;height:26px;border-radius:50%;background:#ff8a1f;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)"></div>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

function Clics({ onCambio }: { onCambio: (p: Posicion) => void }) {
  useMapEvents({
    click(e) {
      onCambio({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

function Enfocar({ foco }: { foco: Posicion | null }) {
  const mapa = useMap();
  useEffect(() => {
    if (foco) mapa.flyTo([foco.lat, foco.lng], 17);
  }, [foco, mapa]);
  return null;
}

interface Props {
  posicion: Posicion | null;
  foco: Posicion | null;
  onCambio: (p: Posicion) => void;
}

export function SelectorUbicacion({ posicion, foco, onCambio }: Props) {
  return (
    <MapContainer
      center={[4.57, -74.3]}
      zoom={5}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Clics onCambio={onCambio} />
      <Enfocar foco={foco} />
      {posicion && (
        <Marker
          position={[posicion.lat, posicion.lng]}
          icon={icono}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const p = e.target.getLatLng();
              onCambio({ lat: p.lat, lng: p.lng });
            },
          }}
        />
      )}
    </MapContainer>
  );
}