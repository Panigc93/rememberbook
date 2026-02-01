import { SQLiteDatabase } from 'expo-sqlite';
import { Platform } from 'react-native';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import { Project, CreateProjectDto, UpdateProjectDto } from '@domain/models/Project';

// Mock data for web platform
let webMockProjects: Project[] = [];

export class ProjectRepository {
  private db: SQLiteDatabase | null;

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Check if platform supports database
   */
  private isPlatformSupported(): boolean {
    return Platform.OS !== 'web' && this.db !== null;
  }

  /**
   * Create a new project
   */
  async create(dto: CreateProjectDto): Promise<Project> {
    const id = uuid.v4() as string;
    const now = Date.now();

    const project: Project = {
      id,
      name: dto.name,
      type: dto.type,
      language: dto.language,
      userId: dto.userId,
      createdAt: new Date(now),
      updatedAt: new Date(now),
    };

    if (!this.isPlatformSupported()) {
      // Web fallback: store in memory
      webMockProjects.push(project);
      console.warn('Web platform: Using in-memory project storage');
      return project;
    }

    await this.db!.runAsync(
      `INSERT INTO projects (id, name, type, language, user_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, dto.name, dto.type, dto.language, dto.userId || null, now, now]
    );

    return project;
  }

  /**
   * Find project by ID
   */
  async findById(id: string): Promise<Project | null> {
    if (!this.isPlatformSupported()) {
      return webMockProjects.find(p => p.id === id) || null;
    }

    const row = await this.db!.getFirstAsync<any>(
      'SELECT * FROM projects WHERE id = ?',
      [id]
    );

    return row ? this.mapRowToProject(row) : null;
  }

  /**
   * Find all projects
   */
  async findAll(userId?: string): Promise<Project[]> {
    if (!this.isPlatformSupported()) {
      return [...webMockProjects].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    const query = userId
      ? 'SELECT * FROM projects WHERE user_id = ? OR user_id IS NULL ORDER BY created_at DESC'
      : 'SELECT * FROM projects ORDER BY created_at DESC';

    const rows = await this.db!.getAllAsync<any>(query, userId ? [userId] : []);

    return rows.map(this.mapRowToProject);
  }

  /**
   * Update project
   */
  async update(id: string, dto: UpdateProjectDto): Promise<Project | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    if (!this.isPlatformSupported()) {
      // Web fallback: update in memory
      const index = webMockProjects.findIndex(p => p.id === id);
      if (index !== -1) {
        webMockProjects[index] = {
          ...webMockProjects[index],
          ...(dto.name && { name: dto.name }),
          ...(dto.type && { type: dto.type }),
          ...(dto.language && { language: dto.language }),
          updatedAt: new Date(),
        };
        return webMockProjects[index];
      }
      return null;
    }

    const updates: string[] = [];
    const values: any[] = [];

    if (dto.name !== undefined) {
      updates.push('name = ?');
      values.push(dto.name);
    }
    if (dto.type !== undefined) {
      updates.push('type = ?');
      values.push(dto.type);
    }
    if (dto.language !== undefined) {
      updates.push('language = ?');
      values.push(dto.language);
    }

    if (updates.length === 0) return existing;

    updates.push('updated_at = ?');
    values.push(Date.now());
    values.push(id);

    await this.db!.runAsync(
      `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  /**
   * Delete project
   */
  async delete(id: string): Promise<boolean> {
    if (!this.isPlatformSupported()) {
      // Web fallback: remove from memory
      const initialLength = webMockProjects.length;
      webMockProjects = webMockProjects.filter(p => p.id !== id);
      return webMockProjects.length < initialLength;
    }

    const result = await this.db!.runAsync('DELETE FROM projects WHERE id = ?', [id]);
    return result.changes > 0;
  }

  /**
   * Count projects
   */
  async count(userId?: string): Promise<number> {
    if (!this.isPlatformSupported()) {
      return webMockProjects.length;
    }

    const query = userId
      ? 'SELECT COUNT(*) as count FROM projects WHERE user_id = ? OR user_id IS NULL'
      : 'SELECT COUNT(*) as count FROM projects';

    const result = await this.db!.getFirstAsync<{ count: number }>(
      query,
      userId ? [userId] : []
    );

    return result?.count || 0;
  }

  /**
   * Map database row to Project model
   */
  private mapRowToProject(row: any): Project {
    return {
      id: row.id,
      name: row.name,
      type: row.type,
      language: row.language,
      userId: row.user_id,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }
}



