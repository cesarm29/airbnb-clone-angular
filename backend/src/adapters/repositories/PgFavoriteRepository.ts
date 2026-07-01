import pool from '../database/pool';
import { IFavoriteRepository } from '../../core/ports/outbound/IFavoriteRepository';
import { Favorite } from '../../core/domain/entities/Favorite';

export class PgFavoriteRepository implements IFavoriteRepository {
  async create(userId: string, listingId: string): Promise<Favorite> {
    const result = await pool.query(
      'INSERT INTO favorites (user_id, listing_id) VALUES ($1, $2) RETURNING *',
      [userId, listingId]
    );
    return this.mapRow(result.rows[0]);
  }

  async delete(userId: string, listingId: string): Promise<void> {
    await pool.query(
      'DELETE FROM favorites WHERE user_id = $1 AND listing_id = $2',
      [userId, listingId]
    );
  }

  async findByUser(userId: string): Promise<Favorite[]> {
    const result = await pool.query(
      `SELECT f.*, l.title, l.images, l.price_per_night, l.city, l.state, l.country
       FROM favorites f JOIN listings l ON f.listing_id = l.id
       WHERE f.user_id = $1 ORDER BY f.created_at DESC`,
      [userId]
    );
    return result.rows.map(this.mapRow);
  }

  async findByUserAndListing(userId: string, listingId: string): Promise<Favorite | null> {
    const result = await pool.query(
      'SELECT * FROM favorites WHERE user_id = $1 AND listing_id = $2',
      [userId, listingId]
    );
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: any): Favorite {
    return {
      id: row.id,
      userId: row.user_id,
      listingId: row.listing_id,
      createdAt: row.created_at,
      ...(row.title ? { listingTitle: row.title, listingImage: row.images?.[0], pricePerNight: row.price_per_night, city: row.city, state: row.state, country: row.country } : {}),
    } as Favorite;
  }
}
