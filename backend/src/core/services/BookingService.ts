import { IBookingService } from '../ports/inbound/IBookingService';
import { IBookingRepository } from '../ports/outbound/IBookingRepository';
import { Booking, BookingCreateInput } from '../domain/entities/Booking';
import { NotFoundError, BadRequestError, UnauthorizedError } from '../domain/exceptions/AppError';
import { BookingStatus } from '../domain/value-objects/BookingStatus';

export class BookingService implements IBookingService {
  constructor(private bookingRepository: IBookingRepository) {}

  async create(input: BookingCreateInput): Promise<Booking> {
    if (new Date(input.checkIn) >= new Date(input.checkOut)) {
      throw new BadRequestError('Check-in must be before check-out');
    }
    const overlapping = await this.bookingRepository.findOverlapping(
      input.listingId, input.checkIn, input.checkOut
    );
    const confirmedOverlapping = overlapping.filter(b => b.status !== BookingStatus.CANCELED);
    if (confirmedOverlapping.length > 0) {
      throw new BadRequestError('Dates are not available');
    }
    return this.bookingRepository.create(input);
  }

  async findByGuest(guestId: string): Promise<Booking[]> {
    return this.bookingRepository.findByGuest(guestId);
  }

  async findByHost(hostId: string): Promise<Booking[]> {
    return this.bookingRepository.findByGuest(hostId);
  }

  async cancel(id: string, userId: string): Promise<Booking> {
    const booking = await this.bookingRepository.findById(id);
    if (!booking) {
      throw new NotFoundError('Booking not found');
    }
    if (booking.guestId !== userId) {
      throw new UnauthorizedError('Not authorized to cancel this booking');
    }
    return this.bookingRepository.update(id, { status: BookingStatus.CANCELED });
  }
}
