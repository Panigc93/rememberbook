import { LicenseStatus } from '../types/enums';

export interface License {
  id: string;
  userId?: string;
  status: LicenseStatus;
  trialStartDate?: Date;
  trialEndDate?: Date;
  purchaseDate?: Date;
  bookQRCode?: string; // If unlocked via book
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateLicenseDto {
  userId?: string;
  status: LicenseStatus;
  trialStartDate?: Date;
  trialEndDate?: Date;
  purchaseDate?: Date;
  bookQRCode?: string;
}

export interface UpdateLicenseDto {
  status?: LicenseStatus;
  trialEndDate?: Date;
  purchaseDate?: Date;
  bookQRCode?: string;
}

export interface LicenseCheckResult {
  isValid: boolean;
  status: LicenseStatus;
  daysRemaining?: number;
  expiresAt?: Date;
  qrCode?: string; // Book QR code if unlocked via book
}
