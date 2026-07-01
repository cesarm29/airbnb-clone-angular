import { PropertyType } from '../value-objects/PropertyType';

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
  propertyType: PropertyType;
  lat: number;
  lng: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ListingCreateInput {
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
  propertyType: PropertyType;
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
  propertyType?: PropertyType;
  lat?: number;
  lng?: number;
}

export interface ListingSearchParams {
  city?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: PropertyType;
  limit?: number;
  offset?: number;
}
