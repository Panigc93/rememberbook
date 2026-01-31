import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import {
  Answer,
  CreateAnswerDto,
  UpdateAnswerDto,
  AnswerWithDetails,
} from '@domain/models/Answer';
import { Section } from '@domain/types/enums';

export class AnswerRepository {
  private db: SQLiteDatabase;

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Create a new answer
   */
  async create(dto: CreateAnswerDto): Promise<Answer> {
    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db.runAsync(
      `INSERT INTO answers (id, project_id, question_id, text, event_date, author, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        dto.projectId,
        dto.questionId,
        dto.text || null,
        dto.eventDate ? dto.eventDate.getTime() : null,
        dto.author || null,
        now,
        now,
      ]
    );

    return {
      id,
      projectId: dto.projectId,
      questionId: dto.questionId,
      text: dto.text,
      eventDate: dto.eventDate,
      author: dto.author,
      createdAt: new Date(now),
      updatedAt: new Date(now),
    };
  }

  /**
   * Find answer by ID
   */
  async findById(id: string): Promise<Answer | null> {
    const row = await this.db.getFirstAsync<any>('SELECT * FROM answers WHERE id = ?', [
      id,
    ]);

    return row ? this.mapRowToAnswer(row) : null;
  }

  /**
   * Find answer by question
   */
  async findByQuestion(questionId: string): Promise<Answer | null> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM answers WHERE question_id = ? ORDER BY created_at DESC LIMIT 1',
      [questionId]
    );

    return row ? this.mapRowToAnswer(row) : null;
  }

  /**
   * Find all answers for a project
   */
  async findByProject(projectId: string): Promise<Answer[]> {
    const rows = await this.db.getAllAsync<any>(
      'SELECT * FROM answers WHERE project_id = ? ORDER BY created_at DESC',
      [projectId]
    );

    return rows.map(this.mapRowToAnswer);
  }

  /**
   * Find answers with question details
   */
  async findByProjectWithDetails(projectId: string): Promise<AnswerWithDetails[]> {
    const query = `
      SELECT 
        a.*,
        q.text as question_text,
        (SELECT COUNT(*) FROM multimedia WHERE answer_id = a.id) as multimedia_count
      FROM answers a
      LEFT JOIN questions q ON a.question_id = q.id
      WHERE a.project_id = ?
      ORDER BY a.created_at DESC
    `;

    const rows = await this.db.getAllAsync<any>(query, [projectId]);

    return rows.map((row) => ({
      ...this.mapRowToAnswer(row),
      questionText: row.question_text,
      multimedia: row.multimedia_count,
    }));
  }

  /**
   * Find answers by section
   */
  async findBySection(projectId: string, section: Section): Promise<AnswerWithDetails[]> {
    const query = `
      SELECT 
        a.*,
        q.text as question_text,
        (SELECT COUNT(*) FROM multimedia WHERE answer_id = a.id) as multimedia_count
      FROM answers a
      LEFT JOIN questions q ON a.question_id = q.id
      WHERE a.project_id = ? AND q.section = ?
      ORDER BY a.created_at DESC
    `;

    const rows = await this.db.getAllAsync<any>(query, [projectId, section]);

    return rows.map((row) => ({
      ...this.mapRowToAnswer(row),
      questionText: row.question_text,
      multimedia: row.multimedia_count,
    }));
  }

  /**
   * Update answer
   */
  async update(id: string, dto: UpdateAnswerDto): Promise<Answer | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const updates: string[] = [];
    const values: any[] = [];

    if (dto.text !== undefined) {
      updates.push('text = ?');
      values.push(dto.text);
    }
    if (dto.eventDate !== undefined) {
      updates.push('event_date = ?');
      values.push(dto.eventDate ? dto.eventDate.getTime() : null);
    }
    if (dto.author !== undefined) {
      updates.push('author = ?');
      values.push(dto.author);
    }

    if (updates.length === 0) return existing;

    updates.push('updated_at = ?');
    values.push(Date.now());
    values.push(id);

    await this.db.runAsync(
      `UPDATE answers SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  /**
   * Delete answer
   */
  async delete(id: string): Promise<boolean> {
    const result = await this.db.runAsync('DELETE FROM answers WHERE id = ?', [id]);
    return result.changes > 0;
  }

  /**
   * Count answered questions for a project
   */
  async countByProject(projectId: string): Promise<number> {
    const result = await this.db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM answers WHERE project_id = ?',
      [projectId]
    );

    return result?.count || 0;
  }

  /**
   * Check if question has been answered
   */
  async isQuestionAnswered(questionId: string): Promise<boolean> {
    const result = await this.db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM answers WHERE question_id = ?',
      [questionId]
    );

    return (result?.count || 0) > 0;
  }

  /**
   * Map database row to Answer model
   */
  private mapRowToAnswer(row: any): Answer {
    return {
      id: row.id,
      projectId: row.project_id,
      questionId: row.question_id,
      text: row.text,
      eventDate: row.event_date ? new Date(row.event_date) : undefined,
      author: row.author,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }
}



