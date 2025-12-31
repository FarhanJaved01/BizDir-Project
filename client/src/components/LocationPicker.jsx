import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Navigation } from 'lucide-react';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationMarker = ({ setLocation, position, setPosition }) => {
    const map = useMapEvents({
        click(e) {
            setPosition(e.latlng);
            setLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    useEffect(() => {
        if (position) {
            map.flyTo(position, map.getZoom());
        }
    }, [position, map]);

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
};

// Component to handle "Locate Me" button inside MapContainer
const LocateControl = ({ setPosition, setLocation }) => {
    const map = useMap();

    const handleLocate = (e) => {
        e.preventDefault(); // Prevent form submission if inside a form
        e.stopPropagation(); // Stop event bubbling

        map.locate().on("locationfound", function (e) {
            setPosition(e.latlng);
            setLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
            map.flyTo(e.latlng, map.getZoom());
        }).on("locationerror", function (e) {
            alert("Could not access your location.");
        });
    };

    return (
        <div className="leaflet-bottom leaflet-right">
            <div className="leaflet-control leaflet-bar">
                <button
                    type="button" // Explicitly set type to button
                    onClick={handleLocate}
                    style={{
                        backgroundColor: 'white',
                        border: 'none',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        padding: 0
                    }}
                    title="Locate Me"
                >
                    <Navigation size={18} color="#333" />
                </button>
            </div>
        </div>
    );
};

const LocationPicker = ({ onLocationSelect, initialLocation }) => {
    // Default to a central location (e.g., Lahore)
    const defaultCenter = [31.5204, 74.3587];
    const [position, setPosition] = useState(initialLocation || null);

    // If initialLocation is provided, ensure position state is set
    useEffect(() => {
        if (initialLocation) {
            setPosition(initialLocation);
        }
    }, [initialLocation]);

    return (
        <div className="location-picker-container">
            <MapContainer center={initialLocation || defaultCenter} zoom={13} scrollWheelZoom={false} style={{ height: '300px', width: '100%', borderRadius: '8px' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker setLocation={onLocationSelect} position={position} setPosition={setPosition} />
                <LocateControl setPosition={setPosition} setLocation={onLocationSelect} />
            </MapContainer>
            <p className="location-help-text" style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
                Click on the map to set location or use the target icon to find your location.
            </p>
        </div>
    );
};

export default LocationPicker;
