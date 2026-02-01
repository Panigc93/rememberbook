import { SQLiteDatabase } from 'expo-sqlite';
import { Platform } from 'react-native';
import uuid from 'react-native-uuid';
import { getDatabase } from '../database/init';
import {
  License,
  CreateLicenseDto,
  UpdateLicenseDto,
  LicenseCheckResult,
} from '@domain/models/License';
import { LicenseStatus } from '@domain/types/enums';

export class LicenseRepository {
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
   * Create a new license
   */
  async create(dto: CreateLicenseDto): Promise<License> {
    if (!this.isPlatformSupported()) {
      // Web fallback: return mock license
      const mockLicense: License = {
        id: uuid.v4() as string,
        userId: dto.userId,
        status: dto.status,
        trialStartDate: dto.trialStartDate,
        trialEndDate: dto.trialEndDate,
        purchaseDate: dto.purchaseDate,
        bookQRCode: dto.bookQRCode,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      console.warn('Web platform: Using mock license data');
      return mockLicense;
    }

    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db!.runAsync(
      `INSERT INTO licenses (id, user_id, status, trial_start_date, trial_end_date, purchase_date, book_qr_code, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        dto.userId || null,
        dto.status,
        dto.trialStartDate ? dto.trialStartDate.getTime() : null,
        dto.trialEndDate ? dto.trialEndDate.getTime() : null,
        dto.purchaseDate ? dto.purchaseDate.getTime() : null,
        dto.bookQRCode || null,
        now,
        now,
      ]
    );

    return {
      id,
      userId: dto.userId,
      status: dto.status,
      trialStartDate: dto.trialStartDate,
      trialEndDate: dto.trialEndDate,
      purchaseDate: dto.purchaseDate,
      bookQRCode: dto.bookQRCode,
      createdAt: new Date(now),
      updatedAt: new Date(now),
    };
  }

  /**
   * Find license by ID
   */
  async findById(id: string): Promise<License | null> {
    if (!this.isPlatformSupported()) {
      return null;
    }

    const row = await this.db!.getFirstAsync<any>('SELECT * FROM licenses WHERE id = ?', [
      id,
    ]);

    return row ? this.mapRowToLicense(row) : null;
  }

  /**
   * Find current license (assuming single license for now)
   */
  async findCurrent(): Promise<License | null> {
    if (!this.isPlatformSupported()) {
      // Web fallback: return mock trial license
      const now = new Date();
      const trialEnd = new Date();
      trialEnd.setDate(trialEnd.getDate() + 7);
      
      return {
        id: 'web-mock-license',
        status: LicenseStatus.TRIAL,
        trialStartDate: now,
        trialEndDate: trialEnd,
        createdAt: now,
        updatedAt: now,
      };
    }

    const row = await this.db!.getFirstAsync<any>(
      'SELECT * FROM licenses ORDER BY created_at DESC LIMIT 1'
    );

    return row ? this.mapRowToLicense(row) : null;
  }

  /**
   * Find license by user
   */
  async findByUser(userId: string): Promise<License | null> {
    if (!this.isPlatformSupported()) {
      return null;
    }

    const row = await this.db!.getFirstAsync<any>(
      'SELECT * FROM licenses WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [userId]
    );

    return row ? this.mapRowToLicense(row) : null;
  }

  /**
   * Find license by QR code
   */
  async findByQRCode(qrCode: string): Promise<License | null> {
    if (!this.isPlatformSupported()) {
      return null;
    }

    const row = await this.db!.getFirstAsync<any>(
      'SELECT * FROM licenses WHERE book_qr_code = ? LIMIT 1',
      [qrCode]
    );

    return row ? this.mapRowToLicense(row) : null;
  }

  /**
   * Update license
   */
  async update(id: string, dto: UpdateLicenseDto): Promise<License | null> {
    if (!this.isPlatformSupported()) {
      return null;
    }

    const existing = await this.findById(id);
    if (!existing) return null;

    const updates: string[] = [];
    const values: any[] = [];

    if (dto.status !== undefined) {
      updates.push('status = ?');
      values.push(dto.status);
    }
    if (dto.trialEndDate !== undefined) {
      updates.push('trial_end_date = ?');
      values.push(dto.trialEndDate ? dto.trialEndDate.getTime() : null);
    }
    if (dto.purchaseDate !== undefined) {
      updates.push('purchase_date = ?');
      values.push(dto.purchaseDate ? dto.purchaseDate.getTime() : null);
    }
    if (dto.bookQRCode !== undefined) {
      updates.push('book_qr_code = ?');
      values.push(dto.bookQRCode);
    }

    if (updates.length === 0) return existing;

    updates.push('updated_at = ?');
    values.push(Date.now());
    values.push(id);

    await this.db!.runAsync(
      `UPDATE licenses SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  /**
   * Check license status and validity
   */
  async checkLicense(): Promise<LicenseCheckResult> {
    if (!this.isPlatformSupported()) {
      // Web fallback: always return valid trial
      const now = new Date();
      const trialEnd = new Date();
      trialEnd.setDate(trialEnd.getDate() + 7);
      
      return {
        isValid: true,
        status: LicenseStatus.TRIAL,
        daysRemaining: 7,
        expiresAt: trialEnd,
      };
    }

    const license = await this.findCurrent();

    if (!license) {
      // No license found, create trial
      return {
        isValid: false,
        status: LicenseStatus.TRIAL,
      };
    }

    const now = new Date();

    // Check if it's a full license
    if (license.status === LicenseStatus.FULL) {
      return {
        isValid: true,
        status: LicenseStatus.FULL,
        qrCode: license.bookQRCode,
      };
    }

    // Check trial status
    if (license.status === LicenseStatus.TRIAL && license.trialEndDate) {
      const daysRemaining = Math.ceil(
        (license.trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysRemaining > 0) {
        return {
          isValid: true,
          status: LicenseStatus.TRIAL,
          daysRemaining,
          expiresAt: license.trialEndDate,
          qrCode: license.bookQRCode,
        };
      } else {
        // Trial expired, update status
        await this.update(license.id, { status: LicenseStatus.BLOCKED });
        return {
          isValid: false,
          status: LicenseStatus.BLOCKED,
          daysRemaining: 0,
          expiresAt: license.trialEndDate,
        };
      }
    }

    // Blocked status
    return {
      isValid: false,
      status: LicenseStatus.BLOCKED,
    };
  }

  /**
   * Unlock with QR code
   */
  async unlockWithQR(qrCode: string): Promise<License> {
    const current = await this.findCurrent();

    if (current) {
      const updated = await this.update(current.id, {
        status: LicenseStatus.FULL,
        bookQRCode: qrCode,
      });
      return updated!;
    }

    // Create new full license
    return this.create({
      status: LicenseStatus.FULL,
      bookQRCode: qrCode,
    });
  }

  /**
   * Unlock with purchase
   */
  async unlockWithPurchase(purchaseDate: Date): Promise<License> {
    const current = await this.findCurrent();

    if (current) {
      const updated = await this.update(current.id, {
        status: LicenseStatus.FULL,
        purchaseDate,
      });
      return updated!;
    }

    // Create new full license
    return this.create({
      status: LicenseStatus.FULL,
      purchaseDate,
    });
  }

  /**
   * Start trial
   */
  async startTrial(): Promise<License> {
    const trialDays = 7;
    const now = new Date();
    const trialEnd = new Date(now.getTime() + trialDays * 24 * 60 * 60 * 1000);

    return this.create({
      status: LicenseStatus.TRIAL,
      trialStartDate: now,
      trialEndDate: trialEnd,
    });
  }

  /**
   * Map database row to License model
   */
  private mapRowToLicense(row: any): License {
    return {
      id: row.id,
      userId: row.user_id,
      status: row.status as LicenseStatus,
      trialStartDate: row.trial_start_date ? new Date(row.trial_start_date) : undefined,
      trialEndDate: row.trial_end_date ? new Date(row.trial_end_date) : undefined,
      purchaseDate: row.purchase_date ? new Date(row.purchase_date) : undefined,
      bookQRCode: row.book_qr_code,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }
}



