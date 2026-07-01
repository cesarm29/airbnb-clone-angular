import pool from '../database/pool';
import { IReviewRepository } from '../../core/ports/outbound/IReviewRepository';
import { Review, ReviewCreateInput } from '../../core/domain/entities/Review';

export class PgReviewRepository implements IReviewRepository {
  async create(input: ReviewCreateInput): Promise<Review> {
    const result = await pool.query(
      `INSERT INTO reviews (listing_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *`,
      [input.listingId, input.userId, input.rating, input.comment]
    );
    return this.mapRow(result.rows[0]);
  }

  async findByListing(listingId: string): Promise<Review[]> {
    const result = await pool.query(
      `SELECT r.*, u.name as user_name, u.image_url as user_image_url
       FROM reviews r JOIN users u ON r.user_id = u.id
       WHERE r.listing_id = $1 ORDER BY r.created_at DESC`,
      [listingId]
    );
    return result.rows.map(this.mapRow);
  }

  private mapRow(row: any): Review {
    return {
      id: row.id,
      listingId: row.listing_id,
      userId: row.user_id,
      rating: row.rating,
      comment: row.comment,
      createdAt: row.created_at,
      ...(row.user_name ? { userName: row.user_name, userImageUrl: row.user_image_url } : {}),
    } as Review & { userName?: string; userImageUrl?: string };
  }
}
