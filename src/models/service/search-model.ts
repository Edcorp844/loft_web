export type PropertyType = "all" | "house" | "apartment" | "condo";
export type SortOption = "relevance" | "priceAsc" | "priceDesc" | "newest";

export interface Property {
  id: number;
  title: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
}

export class PropertySearchModel {
  private _query: string;
  private _location: string;
  private _type: PropertyType;
  private _bedrooms: string;
  private _bathrooms: string;
  private _price: string;
  private _sort: SortOption;

  constructor(
    query: string = "",
    location: string = "",
    type: PropertyType = "all",
    bedrooms: string = "all",
    bathrooms: string = "all",
    price: string = "all",
    sort: SortOption = "relevance"
  ) {
    this._query = query;
    this._location = location;
    this._type = type;
    this._bedrooms = bedrooms;
    this._bathrooms = bathrooms;
    this._price = price;
    this._sort = sort;
  }

  // ====== Getters & Setters ======
  get query(): string { return this._query; }
  get location(): string { return this._location; }
  get type(): PropertyType { return this._type; }
  get bedrooms(): string { return this._bedrooms; }
  get bathrooms(): string { return this._bathrooms; }
  get price(): string { return this._price; }
  get sort(): SortOption { return this._sort; }

  setQuery(query: string): void { this._query = query; }
  setLocation(location: string): void { this._location = location; }
  setType(type: PropertyType): void { this._type = type; }
  setBedrooms(bedrooms: string): void { this._bedrooms = bedrooms; }
  setBathrooms(bathrooms: string): void { this._bathrooms = bathrooms; }
  setPrice(price: string): void { this._price = price; }
  setSort(sort: SortOption): void { this._sort = sort; }

  // ====== Utility ======
  toObject() {
    return {
      query: this._query,
      location: this._location,
      type: this._type,
      bedrooms: this._bedrooms,
      bathrooms: this._bathrooms,
      price: this._price,
      sort: this._sort,
    };
  }

  // ====== Search Functionality ======
  search(properties: Property[]): Property[] {
    let results = [...properties];

    // Filter by query (title)
    if (this._query.trim()) {
      const q = this._query.toLowerCase();
      results = results.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
      );
    }

    // Filter by location
    if (this._location.trim()) {
      results = results.filter(p =>
        p.location.toLowerCase().includes(this._location.toLowerCase())
      );
    }

    // Filter by type
    if (this._type !== "all") {
      results = results.filter(p => p.type === this._type);
    }

    // Filter by bedrooms
    if (this._bedrooms !== "all") {
      const num = parseInt(this._bedrooms, 10);
      if (!isNaN(num)) {
        results = results.filter(p => p.bedrooms >= num);
      }
    }

    // Filter by bathrooms
    if (this._bathrooms !== "all") {
      const num = parseInt(this._bathrooms, 10);
      if (!isNaN(num)) {
        results = results.filter(p => p.bathrooms >= num);
      }
    }

    // Filter by price
    if (this._price !== "all") {
      const [min, max] = this._price.split("-").map(v => parseInt(v, 10));
      results = results.filter(p => {
        if (!isNaN(min) && !isNaN(max)) {
          return p.price >= min && p.price <= max;
        }
        return true;
      });
    }

    // Sorting
    switch (this._sort) {
      case "priceAsc":
        results.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        results.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        results.sort((a, b) => b.id - a.id); // assuming higher id = newer
        break;
      case "relevance":
      default:
        break; // keep original order
    }

    return results;
  }
}
