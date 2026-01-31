import { SQLiteDatabase } from 'expo-sqlite';
import { getDatabase } from '../database/init';
import { Settings, UpdateSettingsDto, DEFAULT_SETTINGS } from '@domain/models/Settings';

export class SettingsRepository {
  private db: SQLiteDatabase;
  private readonly SETTINGS_ID = 'app_settings';

  constructor() {
    this.db = getDatabase();
  }

  /**
   * Initialize default settings
   */
  async initialize(): Promise<Settings> {
    const existing = await this.get();
    if (existing) return existing;

    const now = Date.now();

    await this.db.runAsync(
      `INSERT INTO settings (id, language, theme, accent_color, notifications_enabled, notification_days, notification_time, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        this.SETTINGS_ID,
        DEFAULT_SETTINGS.language,
        DEFAULT_SETTINGS.theme,
        DEFAULT_SETTINGS.accentColor,
        DEFAULT_SETTINGS.notificationsEnabled ? 1 : 0,
        JSON.stringify(DEFAULT_SETTINGS.notificationDays),
        DEFAULT_SETTINGS.notificationTime,
        now,
      ]
    );

    return {
      id: this.SETTINGS_ID,
      ...DEFAULT_SETTINGS,
      updatedAt: new Date(now),
    };
  }

  /**
   * Get settings (or create defaults if not exists)
   */
  async get(): Promise<Settings> {
    const row = await this.db.getFirstAsync<any>(
      'SELECT * FROM settings WHERE id = ?',
      [this.SETTINGS_ID]
    );

    if (!row) {
      return this.initialize();
    }

    return this.mapRowToSettings(row);
  }

  /**
   * Update settings
   */
  async update(dto: UpdateSettingsDto): Promise<Settings> {
    const updates: string[] = [];
    const values: any[] = [];

    if (dto.language !== undefined) {
      updates.push('language = ?');
      values.push(dto.language);
    }
    if (dto.theme !== undefined) {
      updates.push('theme = ?');
      values.push(dto.theme);
    }
    if (dto.accentColor !== undefined) {
      updates.push('accent_color = ?');
      values.push(dto.accentColor);
    }
    if (dto.notificationsEnabled !== undefined) {
      updates.push('notifications_enabled = ?');
      values.push(dto.notificationsEnabled ? 1 : 0);
    }
    if (dto.notificationDays !== undefined) {
      updates.push('notification_days = ?');
      values.push(JSON.stringify(dto.notificationDays));
    }
    if (dto.notificationTime !== undefined) {
      updates.push('notification_time = ?');
      values.push(dto.notificationTime);
    }

    if (updates.length > 0) {
      updates.push('updated_at = ?');
      values.push(Date.now());
      values.push(this.SETTINGS_ID);

      await this.db.runAsync(
        `UPDATE settings SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
    }

    return this.get();
  }

  /**
   * Map database row to Settings model
   */
  private mapRowToSettings(row: any): Settings {
    return {
      id: row.id,
      language: row.language,
      theme: row.theme,
      accentColor: row.accent_color,
      notificationsEnabled: row.notifications_enabled === 1,
      notificationDays: JSON.parse(row.notification_days),
      notificationTime: row.notification_time,
      updatedAt: new Date(row.updated_at),
    };
  }
}



