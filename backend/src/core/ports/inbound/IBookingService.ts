import { Booking, BookingCreateInput } from '../../domain/entities/Booking';

export interface IBookingService {
  create(input: BookingCreateInput): Promise<Booking>;
  findByGuest(guestId: string): Promise<Booking[]>;
  findByHost(hostId: string): Promise<Booking[]>;
  cancel(id: string, userId: string): Promise<Booking>;
}
