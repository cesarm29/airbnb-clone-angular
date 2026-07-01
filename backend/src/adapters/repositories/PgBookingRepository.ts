import pool from '../database/pool';
import { IBookingRepository } from '../../core/ports/outbound/IBookingRepository';
import { Booking, BookingCreateInput } from '../../core/domain/entities/Booking';
import { BookingStatus } from '../../core/domain/value-objects/BookingStatus';

export class PgBookingRepository implements IBookingRepository {
  async create(input: BookingCreateInput): Promise<Booking> {
    const result = await pool.query(
      `INSERT INTO bookings (listing_id, guest_id, check_in, check_out, guests, total_price, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [input.listingId, input.guestId, input.checkIn, input.checkOut, input.guests, input.totalPrice, BookingStatus.PENDING]
    );
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Booking | null> {
    const result = await pool.query('SELECT * FROM bookings WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async findByGuest(guestId: string): Promise<Booking[]> {
    const result = await pool.query(
      `SELECT b.*, l.title, l.images FROM bookings b
       JOIN listings l ON b.listing_id = l.id
       WHERE b.guest_id = $1 ORDER BY b.created_at DESC`,
      [guestId]
    );
    return result.rows.map(this.mapRow);
  }

  async findByListing(listingId: string): Promise<Booking[]> {
    const result = await pool.query('SELECT * FROM bookings WHERE listing_id = $1 ORDER BY created_at DESC', [listingId]);
    return result.rows.map(this.mapRow);
  }

  async findOverlapping(listingId: string, checkIn: string, checkOut: string, excludeBookingId?: string): Promise<Booking[]> {
    let query = `SELECT * FROM bookings WHERE listing_id = $1 AND check_in < $3 AND check_out > $2`;
    const params: any[] = [listingId, checkIn, checkOut];
    if (excludeBookingId) {
      query += ` AND id != $4`;
      params.push(excludeBookingId);
    }
    const result = await pool.query(query, params);
    return result.rows.map(this.mapRow);
  }

  async update(id: string, data: Partial<Booking>): Promise<Booking> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (data.status !== undefined) { fields.push(`status = $${paramIndex++}`); values.push(data.status); }
    if (data.checkIn !== undefined) { fields.push(`check_in = $${paramIndex++}`); values.push(data.checkIn); }
    if (data.checkOut !== undefined) { fields.push(`check_out = $${paramIndex++}`); values.push(data.checkOut); }
    if (data.guests !== undefined) { fields.push(`guests = $${paramIndex++}`); values.push(data.guests); }
    if (data.totalPrice !== undefined) { fields.push(`total_price = $${paramIndex++}`); values.push(data.totalPrice); }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query(
      `UPDATE bookings SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );
    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: any): Booking {
    return {
      id: row.id,
      listingId: row.listing_id,
      guestId: row.guest_id,
      checkIn: row.check_in,
      checkOut: row.check_out,
      guests: row.guests,
      totalPrice: parseFloat(row.total_price),
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      ...(row.title ? { listingTitle: row.title, listingImage: row.images?.[0] } : {}),
    } as Booking & { listingTitle?: string; listingImage?: string };
  }
}
