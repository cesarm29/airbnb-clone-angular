import { IFavoriteService } from '../ports/inbound/IFavoriteService';
import { IFavoriteRepository } from '../ports/outbound/IFavoriteRepository';
import { Favorite } from '../domain/entities/Favorite';

export class FavoriteService implements IFavoriteService {
  constructor(private favoriteRepository: IFavoriteRepository) {}

  async toggle(userId: string, listingId: string): Promise<{ favorited: boolean }> {
    const existing = await this.favoriteRepository.findByUserAndListing(userId, listingId);
    if (existing) {
      await this.favoriteRepository.delete(userId, listingId);
      return { favorited: false };
    }
    await this.favoriteRepository.create(userId, listingId);
    return { favorited: true };
  }

  async findByUser(userId: string): Promise<Favorite[]> {
    return this.favoriteRepository.findByUser(userId);
  }

  async check(userId: string, listingId: string): Promise<boolean> {
    const existing = await this.favoriteRepository.findByUserAndListing(userId, listingId);
    return existing !== null;
  }
}
