import pool from '../database/pool';
import { IUserRepository } from '../../core/ports/outbound/IUserRepository';
import { User, UserCreateInput, UserUpdateInput } from '../../core/domain/entities/User';

export class PgUserRepository implements IUserRepository {
  async create(input: UserCreateInput): Promise<User> {
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, name, image_url)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [input.email, input.passwordHash, input.name, input.imageUrl || null]
    );
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) return null;
    return this.mapRow(result.rows[0]);
  }

  async update(id: string, input: UserUpdateInput): Promise<User> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (input.name !== undefined) { fields.push(`name = $${paramIndex++}`); values.push(input.name); }
    if (input.imageUrl !== undefined) { fields.push(`image_url = $${paramIndex++}`); values.push(input.imageUrl); }
    if (input.isHost !== undefined) { fields.push(`is_host = $${paramIndex++}`); values.push(input.isHost); }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );
    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: any): User {
    return {
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      name: row.name,
      imageUrl: row.image_url,
      isHost: row.is_host,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
