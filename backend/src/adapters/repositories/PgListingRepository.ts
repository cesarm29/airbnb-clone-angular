import pool from '../database/pool';
import { IListingRepository } from '../../core/ports/outbound/IListingRepository';
import { Listing, ListingCreateInput, ListingUpdateInput, ListingSearchParams } from '../../core/domain/entities/Listing';

export class PgListingRepository implements IListingRepository {
  async create(input: ListingCreateInput): Promise<Listing> {
    const result = await pool.query(
      `INSERT INTO listings (host_id, title, description, city, state, country, price_per_night, images, max_guests, bedrooms, beds, bathrooms, amenities, property_type, lat, lng)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) RETURNING *`,
      [input.hostId, input.title, input.description, input.city, input.state, input.country,
       input.pricePerNight, input.images, input.maxGuests, input.bedrooms, input.beds,
       input.bathrooms, input.amenities, input.propertyType, input.lat, input.lng]
    );
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<Listing | null> {
    const result = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async search(params: ListingSearchParams): Promise<Listing[]> {
    const conditions: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (params.city) {
      conditions.push(`(LOWER(city) LIKE LOWER($${paramIndex}) OR LOWER(state) LIKE LOWER($${paramIndex}) OR LOWER(country) LIKE LOWER($${paramIndex}))`);
      values.push(`%${params.city}%`);
      paramIndex++;
    }
    if (params.guests) {
      conditions.push(`max_guests >= $${paramIndex}`);
      values.push(params.guests);
      paramIndex++;
    }
    if (params.minPrice !== undefined) {
      conditions.push(`price_per_night >= $${paramIndex}`);
      values.push(params.minPrice);
      paramIndex++;
    }
    if (params.maxPrice !== undefined) {
      conditions.push(`price_per_night <= $${paramIndex}`);
      values.push(params.maxPrice);
      paramIndex++;
    }
    if (params.propertyType) {
      conditions.push(`property_type = $${paramIndex}`);
      values.push(params.propertyType);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const limit = params.limit || 50;
    const offset = params.offset || 0;

    const result = await pool.query(
      `SELECT * FROM listings ${whereClause} ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...values, limit, offset]
    );
    return result.rows.map(this.mapRow);
  }

  async findByHost(hostId: string): Promise<Listing[]> {
    const result = await pool.query('SELECT * FROM listings WHERE host_id = $1 ORDER BY created_at DESC', [hostId]);
    return result.rows.map(this.mapRow);
  }

  async update(id: string, input: ListingUpdateInput): Promise<Listing> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (input.title !== undefined) { fields.push(`title = $${paramIndex++}`); values.push(input.title); }
    if (input.description !== undefined) { fields.push(`description = $${paramIndex++}`); values.push(input.description); }
    if (input.city !== undefined) { fields.push(`city = $${paramIndex++}`); values.push(input.city); }
    if (input.state !== undefined) { fields.push(`state = $${paramIndex++}`); values.push(input.state); }
    if (input.country !== undefined) { fields.push(`country = $${paramIndex++}`); values.push(input.country); }
    if (input.pricePerNight !== undefined) { fields.push(`price_per_night = $${paramIndex++}`); values.push(input.pricePerNight); }
    if (input.images !== undefined) { fields.push(`images = $${paramIndex++}`); values.push(input.images); }
    if (input.maxGuests !== undefined) { fields.push(`max_guests = $${paramIndex++}`); values.push(input.maxGuests); }
    if (input.bedrooms !== undefined) { fields.push(`bedrooms = $${paramIndex++}`); values.push(input.bedrooms); }
    if (input.beds !== undefined) { fields.push(`beds = $${paramIndex++}`); values.push(input.beds); }
    if (input.bathrooms !== undefined) { fields.push(`bathrooms = $${paramIndex++}`); values.push(input.bathrooms); }
    if (input.amenities !== undefined) { fields.push(`amenities = $${paramIndex++}`); values.push(input.amenities); }
    if (input.propertyType !== undefined) { fields.push(`property_type = $${paramIndex++}`); values.push(input.propertyType); }
    if (input.lat !== undefined) { fields.push(`lat = $${paramIndex++}`); values.push(input.lat); }
    if (input.lng !== undefined) { fields.push(`lng = $${paramIndex++}`); values.push(input.lng); }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query(
      `UPDATE listings SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );
    return this.mapRow(result.rows[0]);
  }

  async delete(id: string): Promise<void> {
    await pool.query('DELETE FROM listings WHERE id = $1', [id]);
  }

  private mapRow(row: any): Listing {
    return {
      id: row.id,
      hostId: row.host_id,
      title: row.title,
      description: row.description,
      city: row.city,
      state: row.state,
      country: row.country,
      pricePerNight: parseFloat(row.price_per_night),
      images: row.images || [],
      maxGuests: row.max_guests,
      bedrooms: row.bedrooms,
      beds: row.beds,
      bathrooms: row.bathrooms,
      amenities: row.amenities || [],
      propertyType: row.property_type,
      lat: parseFloat(row.lat),
      lng: parseFloat(row.lng),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
