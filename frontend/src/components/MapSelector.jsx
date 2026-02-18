import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet Default Icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl
});

function LocationMarker({ position, setPosition }) {
    const map = useMapEvents({
        click(e) {
            setPosition(e.latlng);
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

export default function MapSelector({ onLocationSelect, initialPosition }) {
    const [position, setPosition] = useState(initialPosition || null);
    const [radius, setRadius] = useState(500); // 500 meters default

    useEffect(() => {
        if (position) {
            onLocationSelect({ ...position, radius });
        }
    }, [position, radius]);

    // specific location or default to 0,0 if GPS not ready, but better to use current location if available
    // For now default to a known location or just 0,0
    const defaultCenter = [51.505, -0.09];

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 relative z-0">
                <MapContainer center={defaultCenter} zoom={13} scrollWheelZoom={true} className="h-full w-full">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationMarker position={position} setPosition={setPosition} />
                    {position && <Circle center={position} radius={radius} pathOptions={{ fillColor: 'blue' }} />}
                </MapContainer>
            </div>
            <div className="p-4 bg-white shadow-up z-10">
                <label className="block text-sm font-medium text-gray-700">Alarm Radius: {radius}m</label>
                <input
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full mt-2"
                />
            </div>
        </div>
    );
}
