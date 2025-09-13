'use client'

import FilterBar from "@/components/filter-bar";
import MoreFilterOptions from "@/components/more-filter-options";
import NavBar from "@/components/navbar";
import PropertyGrid from "@/components/property-grid";
import Property from "@/models/data/property";
import { useEffect, useState } from "react";


export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch(
          "https://5001-firebase-realtor-data-base-1756891891424.cluster-fbfjltn375c6wqxlhoehbz44sk.cloudworkstations.dev/properties/price"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: Property[] = await response.json();
        setProperties(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch properties");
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
        <div>
          <span className="text-label text-2xl font-bold">178 Results</span>{" "}
          <span className="text-labelSecondary">in New York, US</span>
        </div>

        <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row gap-4 mt-2">
          <FilterBar />
          <div className="hidden">
            <MoreFilterOptions />
          </div>
        </div>


        {/* Scrollable property grid */}
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-500">Error: {error}</div>}
        {!loading && !error && (
          <div className="flex-1 overflow-y-auto mt-4">
            <PropertyGrid properties={properties} />
          </div>
        )}
      </div>
    </div>
  );
}
