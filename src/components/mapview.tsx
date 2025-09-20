"use client";

import React from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import Property from "@/models/data/property";
import { Marker, Popup, Map } from "react-map-gl/mapbox";

interface MapViewProps {
    properties: Property[];
  }

const MapView : React.FC<MapViewProps> = ({ properties }) => {

    const [popupInfo, setPopupInfo] = React.useState<Property | null>(null);
    return (
        <Map
          initialViewState={{
            longitude: -74.006, // NYC center longitude
            latitude: 40.7128,  // NYC center latitude
            zoom: 11,
          }}
          style={{ width: "100%", height: "500px" }}
          mapStyle="mapbox://styles/mapbox/streets-v11"
          mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        >
          {properties.map((property) => (
            <Marker
              key={property.id}
              longitude={property.gps.longitude}
              latitude={property.gps.latitude}
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                setPopupInfo(property);
              }}
            />
          ))}
    
          {popupInfo && (
            <Popup
              longitude={popupInfo.gps.longitude}
              latitude={popupInfo.gps.latitude}
              anchor="top"
              onClose={() => setPopupInfo(null)}
            >
              <div>
                <h3>{popupInfo.title}</h3>
              </div>
            </Popup>
          )}
        </Map>
      );
};

export default MapView;