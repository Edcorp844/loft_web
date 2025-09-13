interface Property {
    id: number;
    title: string;
    address: string;
    city: string;
    state: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    type: string;
    thumbnail: string;
    images: string[];
    description: string;
    agent: String;
}

export const PropertySerializer = {
    toJSON: (property: Property): string => JSON.stringify(property),
    fromJSON: (json: string): Property => JSON.parse(json) as Property,
  };

export default Property;
