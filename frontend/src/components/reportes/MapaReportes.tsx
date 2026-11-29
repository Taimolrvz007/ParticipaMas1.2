import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import { latLngBounds } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Reporte } from "../../types/reporte";
import {
  COLOR_ESTADO,
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
} from "../../lib/reportes";

function AjustarVista({ reportes }: { reportes: Reporte[] }) {
  const mapa = useMap();

  useEffect(() => {
    if (reportes.length === 0) return;
    const limites = latLngBounds(
      reportes.map((r) => [r.latitud, r.longitud] as [number, number])
    );
    mapa.fitBounds(limites, { padding: [40, 40], maxZoom: 15 });
  }, [reportes, mapa]);

  return null;
}

export function MapaReportes({ reportes }: { reportes: Reporte[] }) {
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
      <AjustarVista reportes={reportes} />
      {reportes.map((r) => (
        <CircleMarker
          key={r.id}
          center={[r.latitud, r.longitud]}
          radius={9}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: COLOR_ESTADO[r.estado],
            fillOpacity: 0.95,
          }}
        >
          <Popup>
            <strong>{r.titulo}</strong>
            <br />
            {ETIQUETA_CATEGORIA[r.categoria]} · {ETIQUETA_ESTADO[r.estado]}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}