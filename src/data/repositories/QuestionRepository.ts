import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import {
  Question,
  CreateQuestionDto,
  UpdateQuestionDto,
} from '@domain/models/Question';
import { Section, QuestionType } from '@domain/types/enums';

export class QuestionRepository {
  private db: SQLiteDatabase;

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Create a new question
   */
  async create(dto: CreateQuestionDto): Promise<Question> {
    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db.runAsync(
      `INSERT INTO questions (id, project_id, section, text, order_num, language, type, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        dto.projectId || null,
        dto.section,
        dto.text,
        dto.order,
        dto.language,
        dto.type,
        now,
      ]
    );

    return {
      id,
      projectId: dto.projectId,
      section: dto.section,
      text: dto.text,
      order: dto.order,
      language: dto.language,
      type: dto.type,
      createdAt: new Date(now),
    };
  }

  /**
   * Find question by ID
   */
  async findById(id: string): Promise<Question | null> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM questions WHERE id = ?',
      [id]
    );

    return row ? this.mapRowToQuestion(row) : null;
  }

  /**
   * Find questions by project
   */
  async findByProject(projectId: string, section?: Section): Promise<Question[]> {
    let query = 'SELECT * FROM questions WHERE project_id = ?';
    const params: any[] = [projectId];

    if (section) {
      query += ' AND section = ?';
      params.push(section);
    }

    query += ' ORDER BY order_num ASC';

    const rows = await this.db.getAllAsync<any>(query, params);
    return rows.map(this.mapRowToQuestion);
  }

  /**
   * Find native questions by language and section
   */
  async findNativeQuestions(language: string, section?: Section): Promise<Question[]> {
    let query =
      'SELECT * FROM questions WHERE type = ? AND language = ? AND project_id IS NULL';
    const params: any[] = [QuestionType.NATIVE, language];

    if (section) {
      query += ' AND section = ?';
      params.push(section);
    }

    query += ' ORDER BY section, order_num ASC';

    const rows = await this.db.getAllAsync<any>(query, params);
    return rows.map(this.mapRowToQuestion);
  }

  /**
   * Find all questions for a section (native + custom for project)
   */
  async findBySection(
    section: Section,
    projectId: string,
    language: string
  ): Promise<Question[]> {
    const query = `
      SELECT * FROM questions 
      WHERE section = ? 
        AND language = ?
        AND (
          (type = ? AND project_id IS NULL) OR 
          (type = ? AND project_id = ?)
        )
      ORDER BY type, order_num ASC
    `;

    const rows = await this.db.getAllAsync<any>(query, [
      section,
      language,
      QuestionType.NATIVE,
      QuestionType.CUSTOM,
      projectId,
    ]);

    return rows.map(this.mapRowToQuestion);
  }

  /**
   * Update question
   */
  async update(id: string, dto: UpdateQuestionDto): Promise<Question | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const updates: string[] = [];
    const values: any[] = [];

    if (dto.text !== undefined) {
      updates.push('text = ?');
      values.push(dto.text);
    }
    if (dto.order !== undefined) {
      updates.push('order_num = ?');
      values.push(dto.order);
    }
    if (dto.section !== undefined) {
      updates.push('section = ?');
      values.push(dto.section);
    }

    if (updates.length === 0) return existing;

    values.push(id);

    await this.db.runAsync(
      `UPDATE questions SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  /**
   * Delete question
   */
  async delete(id: string): Promise<boolean> {
    const result = await this.db.runAsync('DELETE FROM questions WHERE id = ?', [id]);
    return result.changes > 0;
  }

  /**
   * Bulk insert native questions (for seeding)
   */
  async bulkInsertNative(questions: CreateQuestionDto[]): Promise<void> {
    for (const dto of questions) {
      await this.create(dto);
    }
  }

  /**
   * Map database row to Question model
   */
  private mapRowToQuestion(row: any): Question {
    return {
      id: row.id,
      projectId: row.project_id,
      section: row.section as Section,
      text: row.text,
      order: row.order_num,
      language: row.language,
      type: row.type as QuestionType,
      createdAt: new Date(row.created_at),
    };
  }
}



