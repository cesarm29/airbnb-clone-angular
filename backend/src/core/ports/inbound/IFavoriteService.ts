import { Favorite } from '../../domain/entities/Favorite';

export interface IFavoriteService {
  toggle(userId: string, listingId: string): Promise<{ favorited: boolean }>;
  findByUser(userId: string): Promise<Favorite[]>;
  check(userId: string, listingId: string): Promise<boolean>;
}
