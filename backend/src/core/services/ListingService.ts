import { IListingService } from '../ports/inbound/IListingService';
import { IListingRepository } from '../ports/outbound/IListingRepository';
import { Listing, ListingCreateInput, ListingUpdateInput, ListingSearchParams } from '../domain/entities/Listing';
import { NotFoundError, UnauthorizedError } from '../domain/exceptions/AppError';

export class ListingService implements IListingService {
  constructor(private listingRepository: IListingRepository) {}

  async create(input: ListingCreateInput): Promise<Listing> {
    return this.listingRepository.create(input);
  }

  async findById(id: string): Promise<Listing | null> {
    const listing = await this.listingRepository.findById(id);
    if (!listing) {
      throw new NotFoundError('Listing not found');
    }
    return listing;
  }

  async search(params: ListingSearchParams): Promise<Listing[]> {
    return this.listingRepository.search(params);
  }

  async findByHost(hostId: string): Promise<Listing[]> {
    return this.listingRepository.findByHost(hostId);
  }

  async update(id: string, hostId: string, input: ListingUpdateInput): Promise<Listing> {
    const listing = await this.listingRepository.findById(id);
    if (!listing) {
      throw new NotFoundError('Listing not found');
    }
    if (listing.hostId !== hostId) {
      throw new UnauthorizedError('Not authorized to update this listing');
    }
    return this.listingRepository.update(id, input);
  }

  async delete(id: string, hostId: string): Promise<void> {
    const listing = await this.listingRepository.findById(id);
    if (!listing) {
      throw new NotFoundError('Listing not found');
    }
    if (listing.hostId !== hostId) {
      throw new UnauthorizedError('Not authorized to delete this listing');
    }
    await this.listingRepository.delete(id);
  }
}
