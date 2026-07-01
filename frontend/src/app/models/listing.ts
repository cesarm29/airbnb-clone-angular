export interface Listing {
  id: string;
  hostId: string;
  title: string;
  description: string;
  city: string;
  state: string;
  country: string;
  pricePerNight: number;
  images: string[];
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  propertyType: string;
  lat: number;
  lng: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ListingCreateInput {
  title: string;
  description: string;
  city: string;
  state: string;
  country: string;
  pricePerNight: number;
  images: string[];
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  propertyType: string;
  lat: number;
  lng: number;
}

export interface ListingUpdateInput {
  title?: string;
  description?: string;
  city?: string;
  state?: string;
  country?: string;
  pricePerNight?: number;
  images?: string[];
  maxGuests?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  amenities?: string[];
  propertyType?: string;
  lat?: number;
  lng?: number;
}
