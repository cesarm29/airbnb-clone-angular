import { Favorite } from '../../domain/entities/Favorite';

export interface IFavoriteRepository {
  create(userId: string, listingId: string): Promise<Favorite>;
  delete(userId: string, listingId: string): Promise<void>;
  findByUser(userId: string): Promise<Favorite[]>;
  findByUserAndListing(userId: string, listingId: string): Promise<Favorite | null>;
}
