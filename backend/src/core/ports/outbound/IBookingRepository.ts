import { Booking, BookingCreateInput } from '../../domain/entities/Booking';

export interface IBookingRepository {
  create(input: BookingCreateInput): Promise<Booking>;
  findById(id: string): Promise<Booking | null>;
  findByGuest(guestId: string): Promise<Booking[]>;
  findByListing(listingId: string): Promise<Booking[]>;
  findOverlapping(listingId: string, checkIn: string, checkOut: string, excludeBookingId?: string): Promise<Booking[]>;
  update(id: string, data: Partial<Booking>): Promise<Booking>;
}
