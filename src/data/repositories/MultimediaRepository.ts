import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import { Multimedia, CreateMultimediaDto } from '@domain/models/Multimedia';
import { MediaType } from '@domain/types/enums';

export class MultimediaRepository {
  private db: SQLiteDatabase;

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Create a new multimedia entry
   */
  async create(dto: CreateMultimediaDto): Promise<Multimedia> {
    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db.runAsync(
      `INSERT INTO multimedia (id, answer_id, type, path, title, thumbnail_path, duration, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        dto.answerId,
        dto.type,
        dto.path,
        dto.title || null,
        dto.thumbnailPath || null,
        dto.duration || null,
        now,
      ]
    );

    return {
      id,
      answerId: dto.answerId,
      type: dto.type,
      path: dto.path,
      title: dto.title,
      thumbnailPath: dto.thumbnailPath,
      duration: dto.duration,
      createdAt: new Date(now),
    };
  }

  /**
   * Find multimedia by ID
   */
  async findById(id: string): Promise<Multimedia | null> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM multimedia WHERE id = ?',
      [id]
    );

    return row ? this.mapRowToMultimedia(row) : null;
  }

  /**
   * Find all multimedia for an answer
   */
  async findByAnswer(answerId: string): Promise<Multimedia[]> {
    const rows = await this.db.getAllAsync<any>(
      'SELECT * FROM multimedia WHERE answer_id = ? ORDER BY created_at ASC',
      [answerId]
    );

    return rows.map(this.mapRowToMultimedia);
  }

  /**
   * Find multimedia by type for an answer
   */
  async findByAnswerAndType(answerId: string, type: MediaType): Promise<Multimedia[]> {
    const rows = await this.db.getAllAsync<any>(
      'SELECT * FROM multimedia WHERE answer_id = ? AND type = ? ORDER BY created_at ASC',
      [answerId, type]
    );

    return rows.map(this.mapRowToMultimedia);
  }

  /**
   * Delete multimedia
   */
  async delete(id: string): Promise<boolean> {
    const result = await this.db.runAsync('DELETE FROM multimedia WHERE id = ?', [id]);
    return result.changes > 0;
  }

  /**
   * Delete all multimedia for an answer
   */
  async deleteByAnswer(answerId: string): Promise<number> {
    const result = await this.db.runAsync(
      'DELETE FROM multimedia WHERE answer_id = ?',
      [answerId]
    );
    return result.changes;
  }

  /**
   * Count multimedia for an answer
   */
  async countByAnswer(answerId: string): Promise<number> {
    const result = await this.db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM multimedia WHERE answer_id = ?',
      [answerId]
    );

    return result?.count || 0;
  }

  /**
   * Get all multimedia paths for export
   */
  async getAllPathsByProject(projectId: string): Promise<string[]> {
    const query = `
      SELECT m.path, m.thumbnail_path
      FROM multimedia m
      INNER JOIN answers a ON m.answer_id = a.id
      WHERE a.project_id = ?
    `;

    const rows = await this.db.getAllAsync<any>(query, [projectId]);

    const paths: string[] = [];
    rows.forEach((row) => {
      if (row.path) paths.push(row.path);
      if (row.thumbnail_path) paths.push(row.thumbnail_path);
    });

    return paths;
  }

  /**
   * Map database row to Multimedia model
   */
  private mapRowToMultimedia(row: any): Multimedia {
    return {
      id: row.id,
      answerId: row.answer_id,
      type: row.type as MediaType,
      path: row.path,
      title: row.title,
      thumbnailPath: row.thumbnail_path,
      duration: row.duration,
      createdAt: new Date(row.created_at),
    };
  }
}



