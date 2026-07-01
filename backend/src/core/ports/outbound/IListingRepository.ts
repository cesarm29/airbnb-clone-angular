import { Listing, ListingCreateInput, ListingUpdateInput, ListingSearchParams } from '../../domain/entities/Listing';

export interface IListingRepository {
  create(input: ListingCreateInput): Promise<Listing>;
  findById(id: string): Promise<Listing | null>;
  search(params: ListingSearchParams): Promise<Listing[]>;
  findByHost(hostId: string): Promise<Listing[]>;
  update(id: string, input: ListingUpdateInput): Promise<Listing>;
  delete(id: string): Promise<void>;
}
