export type PropertyType = "apartment" | "house" | "condominium" | "studio" | "villa";

export interface Owner {
  id: string;
  name: string;
  role: "owner" | "authorized_representative";
  verified: boolean;
  phone?: string;
  joinedAt: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  area: string; // neighbourhood, e.g. Bole
  subcity: string;
  priceEtb: number; // monthly rent
  bedrooms: number;
  bathrooms: number;
  sizeSqm: number;
  type: PropertyType;
  furnished: boolean;
  amenities: string[];
  images: string[];
  owner: Owner;
  availableFrom: string;
  featured?: boolean;
  createdAt: string;
}

export interface ListingFilters {
  q?: string;
  area?: string;
  maxPrice?: number;
  minPrice?: number;
  bedrooms?: number;
  type?: string;
  furnished?: boolean;
  sort?: "newest" | "price_asc" | "price_desc" | "bedrooms";
}

export interface ViewingRequest {
  id: string;
  listingId: string;
  name: string;
  phone: string;
  preferredDate: string;
  message?: string;
  status: "pending" | "confirmed" | "declined";
  createdAt: string;
}

export interface Inquiry {
  id: string;
  listingId: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}
