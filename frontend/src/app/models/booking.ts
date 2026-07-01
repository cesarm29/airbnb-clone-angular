export interface Booking {
  id: string;
  listingId: string;
  guestId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELED' | 'COMPLETED';
  listingTitle?: string;
  listingImage?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BookingCreateInput {
  listingId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}
