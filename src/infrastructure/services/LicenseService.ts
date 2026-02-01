import { LicenseRepository } from '@data/repositories';
import { LicenseStatus } from '@domain/types/enums';
import { LicenseCheckResult } from '@domain/models/License';

// Valid QR codes for testing
const VALID_BOOK_CODES = [
  'TELLMYHISTORY-2026-BOOK-001',
  'TELLMYHISTORY-2026-BOOK-002',
  'TELLMYHISTORY-2026-BOOK-003',
  'TELLMYHISTORY-2026-BOOK-004',
  'TELLMYHISTORY-2026-BOOK-005',
];

export class LicenseService {
  private licenseRepo: LicenseRepository;

  constructor() {
    this.licenseRepo = new LicenseRepository();
  }

  /**
   * Check current license status
   */
  async checkLicense(): Promise<LicenseCheckResult> {
    return await this.licenseRepo.checkLicense();
  }

  /**
   * Validate QR code and unlock full access if valid
   */
  async unlockWithQR(qrCode: string): Promise<{ success: boolean; message: string }> {
    // Validate QR format - must start with TELLMYHISTORY
    if (!qrCode.startsWith('TELLMYHISTORY-')) {
      return {
        success: false,
        message: 'Formato de código QR inválido. Debe comenzar con TELLMYHISTORY-',
      };
    }

    // Check if QR is in valid list
    if (!VALID_BOOK_CODES.includes(qrCode)) {
      return {
        success: false,
        message: 'Código QR no reconocido. Verifica que estés escaneando el código del libro oficial "Cuéntame Tu Historia".',
      };
    }

    try {
      // Check if QR was already used
      const existingLicense = await this.licenseRepo.findByQRCode(qrCode);
      if (existingLicense) {
        return {
          success: false,
          message: 'Este código QR ya fue utilizado. Cada código solo puede usarse una vez.',
        };
      }

      await this.licenseRepo.unlockWithQR(qrCode);
      return {
        success: true,
        message: '¡Libro desbloqueado! Ahora tienes acceso completo y sin límites a todas las funciones.',
      };
    } catch (error) {
      console.error('Error unlocking with QR:', error);
      return {
        success: false,
        message: 'Error al desbloquear. Intenta de nuevo o contacta soporte.',
      };
    }
  }

  /**
   * Start 7-day free trial
   */
  async startTrial(): Promise<{ success: boolean; message: string }> {
    try {
      await this.licenseRepo.startTrial();
      return {
        success: true,
        message: 'Prueba gratuita activada por 7 días. ¡Disfruta todas las funciones!',
      };
    } catch (error) {
      console.error('Error starting trial:', error);
      return {
        success: false,
        message: 'Error al iniciar prueba. Intenta de nuevo.',
      };
    }
  }

  /**
   * Unlock with purchase (placeholder for in-app purchase)
   */
  async unlockWithPurchase(_receiptData?: string): Promise<{ success: boolean; message: string }> {
    try {
      // TODO: Validate purchase receipt with app store
      // For now, just unlock immediately
      await this.licenseRepo.unlockWithPurchase(new Date());
      return {
        success: true,
        message: 'Compra exitosa. ¡Acceso completo desbloqueado!',
      };
    } catch (error) {
      console.error('Error unlocking with purchase:', error);
      return {
        success: false,
        message: 'Error al procesar compra. Intenta de nuevo.',
      };
    }
  }

  /**
   * Check if license allows creating projects (trial = 1 project limit)
   */
  async canCreateProject(currentProjectCount: number): Promise<boolean> {
    const license = await this.checkLicense();

    if (license.status === LicenseStatus.FULL) {
      return true; // Unlimited projects
    }

    if (license.status === LicenseStatus.TRIAL) {
      return currentProjectCount < 1; // Max 1 project in trial
    }

    return false; // Blocked = no new projects
  }

  /**
   * Check if license allows editing/creating content
   */
  async canEdit(): Promise<boolean> {
    const license = await this.checkLicense();
    return license.status !== LicenseStatus.BLOCKED;
  }

  /**
   * Get days remaining in trial (if applicable)
   */
  async getTrialDaysRemaining(): Promise<number | null> {
    const license = await this.checkLicense();
    if (license.status !== LicenseStatus.TRIAL) {
      return null;
    }
    return license.daysRemaining ?? null;
  }

  /**
   * Check if trial is about to expire (< 3 days)
   */
  async isTrialExpiringSoon(): Promise<boolean> {
    const daysRemaining = await this.getTrialDaysRemaining();
    return daysRemaining !== null && daysRemaining < 3 && daysRemaining > 0;
  }
}

