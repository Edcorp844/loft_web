'use client'

import FilterBar from "@/components/filter-bar";
import MapView from "@/components/mapview";
import MoreFilterOptions from "@/components/more-filter-options";
import NavBar from "@/components/navbar";
import PropertyGrid from "@/components/property-grid";
import Property from "@/models/data/property";
import { useEffect, useState } from "react";


export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [mapView, setMapView] = useState<boolean>(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch(
          "https://5001-firebase-realtor-web-1755159713482.cluster-lu4mup47g5gm4rtyvhzpwbfadi.cloudworkstations.dev/properties/price?max=1000000&min=0"
        );


        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: Property[] = await response.json();
        setProperties(data);
        console.log(data)
      } catch (err: unknown) {
        let message = "Failed to fetch properties";
      
        if (err instanceof Error) {
          message = err.message;
        }
      
        setError(message);
      } finally {
        setLoading(false);
      }
    };


    fetchProperties();
  }, []);


  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <NavBar />
      <div className="border-b border-separator"></div>

      {/* Content area */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title & Filters */}
        <div className="gap-1">
          <span className="text-label text-xl font-bold">{properties.length} Results</span>{" "}
          <span className="text-labelSecondary">in New York, US</span>
        </div>

        <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row gap-4 mt-2">
          <FilterBar />
          <div className="hidden">
            <MoreFilterOptions />
          </div>
        </div>
        <div>
          <button onClick={() => setMapView(!mapView)}>
            Toggle Map View
          </button>
        </div>

        {/* Scrollable property grid */}
        {mapView && <MapView properties={properties} />}
        {loading && !mapView && <div>Loading...</div>}
        {error && !mapView && <div className="text-red-500">Error: {error}</div>}
        {!loading && !error && !mapView && (
          <div className="flex-1 overflow-y-auto mt-4">
            <PropertyGrid properties={properties} />
          </div>
        )}
      </div>
    </div>
  );
}
