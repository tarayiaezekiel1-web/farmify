import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const SatelliteView = () => {
  const [selectedBlock, setSelectedBlock] = useState(null);

  // Egerton University, Njoro
  const egertonCoordinates = { lat: -0.3727, lng: 35.9345 };

  // Example campus blocks (you can later replace with real farm sections)
  const blocks = [
    {
      id: "Block A",
      name: "Agriculture Block A",
      coords: [
        [-0.3735, 35.9328],
        [-0.3735, 35.9350],
        [-0.3742, 35.9350],
        [-0.3742, 35.9328],
      ],
    },
    {
      id: "Block B",
      name: "Research Block B",
      coords: [
        [-0.3720, 35.9360],
        [-0.3720, 35.9378],
        [-0.3730, 35.9378],
        [-0.3730, 35.9360],
      ],
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        🛰️ Egerton University Satellite View
      </h2>
      <div className="h-[500px] w-full rounded-xl overflow-hidden">
        <MapContainer
          center={egertonCoordinates}
          zoom={16}
          scrollWheelZoom={true}
          className="h-full w-full"
        >
          {/* Satellite Tiles */}
          <TileLayer
            url="https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
            maxZoom={20}
            subdomains={["mt0", "mt1", "mt2", "mt3"]}
            attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
          />

          {/* Farm / Campus Blocks */}
          {blocks.map((block) => (
            <Polygon
              key={block.id}
              positions={block.coords}
              color={selectedBlock === block.id ? "lime" : "blue"}
              eventHandlers={{
                click: () => setSelectedBlock(block.id),
              }}
            >
              <Popup>
                <div className="text-sm">
                  <strong>{block.name}</strong> <br />
                  Status: Active <br />
                  Crops: Dragon Fruit 🍉
                </div>
              </Popup>
            </Polygon>
          ))}

          {/* Main Marker */}
          <Marker position={egertonCoordinates}>
            <Popup>Egerton University, Njoro Campus</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default SatelliteView;
