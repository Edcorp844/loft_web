"use client";


import Property from "@/models/data/property";
import { Bath, LandPlot, Sofa } from "lucide-react";
import Image from "next/image";

interface PropertyGridProps {
    properties: Property[];
}

const PropertyGrid: React.FC<PropertyGridProps> = ({ properties }) => {

    
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {properties.map((property) => (
                <div
                    key={property.id}
                    className="bg-backgroundLayer1 rounded-4xl overflow-hidden transition p-2 text-sm"
                >

                    <div className="relative h-[100px] sm:h-[150px] w-full aspect-square rounded-t-3xl rounded-b-lg overflow-hidden">
                        <Image
                            src={property.thumbnail}
                            alt="Property"
                            fill
                            className="object-cover"
                        />

                        {/* Details */}
                        <div className="absolute flex flex-col left-2 top-2 gap-1 w-max">
                            {/* Title */}
                            <div className="bg-backdrop text-sm px-2 py-1 rounded-xl whitespace-nowrap">
                                {property.title}
                            </div>

                            {/* Square Footage - only mobile */}
                            <div className="bg-backdrop text-sm px-2 py-1 rounded-xl flex items-center gap-1 lg:hidden w-min">
                                <LandPlot className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="w-max">{property.sqft} Ft</span>
                            </div>
                        </div>

                    </div>

                    <div className="flex justify-between items-center mt-2 gap-1">
                        {/* Bedrooms */}
                        <div className="bg-backgroundLayer2 flex items-center gap-1 sm:gap-2 p-1 sm:p-2 rounded-lg w-full text-xs sm:text-sm">
                            <Sofa className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{property.bedrooms} Beds</span>
                        </div>

                        {/* Bathrooms */}
                        <div className="bg-backgroundLayer2 flex items-center gap-1 sm:gap-2 p-1 sm:p-2 rounded-lg w-full text-xs sm:text-sm">
                            <Bath className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{property.bathrooms} Baths</span>
                        </div>

                        {/* Square Footage (hidden on mobile & tablet, visible only on desktop) */}
                        <div className="bg-backgroundLayer2 flex items-center gap-1 sm:gap-2 p-1 sm:p-2 rounded-lg w-full text-xs sm:text-sm hidden lg:flex">
                            <LandPlot className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{property.sqft} Ft</span>
                        </div>
                    </div>


                    <div className="flex bg-backgroundLayer2 mt-2 rounded-t-lg rounded-b-3xl py-2 px-3 sm:p-2 md:p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
  {/* Price */}
  <span className="text-xs sm:text-lg md:text-2xl sm:items-end flex font-bold justify-center">
    $ {property.price.toLocaleString()}
  </span>

  {/* Location - hidden on mobile & tablet */}
  <div className="hidden md:flex flex-col">
    <span className="text-lg">{property.city}</span>
    <span className="text-labelTertiary">{property.address}</span>
  </div>
</div>




                </div>
            ))}
        </div>
    );
};

export default PropertyGrid;
