export interface Favorite {
  id: string;
  userId: string;
  listingId: string;
  createdAt: string;
  listingTitle?: string;
  listingImage?: string;
  pricePerNight?: number;
  city?: string;
  state?: string;
  country?: string;
}
