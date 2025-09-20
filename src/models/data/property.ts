import CurrencyType from "./currency-type";
import GpsCoordinates from "./gps-cordinates";

export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
  sqft: number;
  region: string;
  available_from: number; // unix timestamp
  thumbnail: string;
  images: string[];
  description: string;
  agent: string;
  gps: GpsCoordinates;
  posted_currency_type: CurrencyType;
}

export const PropertySerializer = {
  toJSON: (property: Property): string => JSON.stringify(property),
  fromJSON: (json: string): Property => JSON.parse(json) as Property,
};

export default Property;
