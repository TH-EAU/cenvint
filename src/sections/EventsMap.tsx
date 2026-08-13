import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import 'leaflet/dist/leaflet.css';

export default function EventsMap() {
    return (
        <MapContainer
            center={[31, -32]}
            zoom={2}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© OpenStreetMap contributors"
            />
            <Marker position={[41.7, 12.4]}>
                <Popup>Italie</Popup>
            </Marker>
            <Marker position={[48.8, 2.39]}>
                <Popup>France</Popup>
            </Marker>
            <Marker position={[44.78, 20.44]}>
                <Popup>Serbie</Popup>
            </Marker>
            <Marker position={[50.83, 4.35]}>
                <Popup>Belgique</Popup>
            </Marker>
            <Marker position={[41.03, 28.98]}>
                <Popup>Turquie</Popup>
            </Marker>
            <Marker position={[40.8, -74.12]}>
                <Popup>Etats-Unis</Popup>
            </Marker>
            <Marker position={[19.46, -99.12]}>
                <Popup>Mexique</Popup>
            </Marker>
            <Marker position={[55.72, -104.29]}>
                <Popup>Canada</Popup>
            </Marker>
            <Marker position={[14.77, -17.36]}>
                <Popup>Senegal</Popup>
            </Marker>
            <Marker position={[36.72, 3.11]}>
                <Popup>Algérie</Popup>
            </Marker>
            <Marker position={[5.31, -4.02]}>
                <Popup>Côte d'Ivoire</Popup>
            </Marker>
            <Marker position={[-18.92, 47.53]}>
                <Popup>Madagascar</Popup>
            </Marker>
        </MapContainer>
    )
}
