import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import { User, CreateUserDto, UpdateUserDto } from '@domain/models/User';

export class UserRepository {
  private db: SQLiteDatabase;

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Create a new user
   */
  async create(dto: CreateUserDto): Promise<User> {
    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db.runAsync(
      `INSERT INTO users (id, email, name, provider, created_at, last_sync_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, dto.email || null, dto.name || null, dto.provider, now, null]
    );

    return {
      id,
      email: dto.email,
      name: dto.name,
      provider: dto.provider,
      createdAt: new Date(now),
      lastSyncAt: undefined,
    };
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<User | null> {
    const row = await this.db.getFirstAsync<any>('SELECT * FROM users WHERE id = ?', [
      id,
    ]);

    return row ? this.mapRowToUser(row) : null;
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    return row ? this.mapRowToUser(row) : null;
  }

  /**
   * Find the current user (assuming single user for now)
   */
  async findCurrent(): Promise<User | null> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM users ORDER BY created_at DESC LIMIT 1'
    );

    return row ? this.mapRowToUser(row) : null;
  }

  /**
   * Update user
   */
  async update(id: string, dto: UpdateUserDto): Promise<User | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const updates: string[] = [];
    const values: any[] = [];

    if (dto.email !== undefined) {
      updates.push('email = ?');
      values.push(dto.email);
    }
    if (dto.name !== undefined) {
      updates.push('name = ?');
      values.push(dto.name);
    }
    if (dto.lastSyncAt !== undefined) {
      updates.push('last_sync_at = ?');
      values.push(dto.lastSyncAt ? dto.lastSyncAt.getTime() : null);
    }

    if (updates.length === 0) return existing;

    values.push(id);

    await this.db.runAsync(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);

    return this.findById(id);
  }

  /**
   * Delete user
   */
  async delete(id: string): Promise<boolean> {
    const result = await this.db.runAsync('DELETE FROM users WHERE id = ?', [id]);
    return result.changes > 0;
  }

  /**
   * Map database row to User model
   */
  private mapRowToUser(row: any): User {
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      provider: row.provider,
      createdAt: new Date(row.created_at),
      lastSyncAt: row.last_sync_at ? new Date(row.last_sync_at) : undefined,
    };
  }
}



