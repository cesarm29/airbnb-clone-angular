export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
  userName?: string;
  userImageUrl?: string;
}

export interface ReviewCreateInput {
  listingId: string;
  rating: number;
  comment: string;
}
