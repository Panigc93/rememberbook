import { Theme } from '../types/enums';

export interface Settings {
  id: string;
  language: string; // Active app language
  theme: Theme;
  accentColor: string; // Hex color
  notificationsEnabled: boolean;
  notificationDays: number[]; // 0-6 (Sunday-Saturday)
  notificationTime: string; // HH:mm format
  updatedAt: Date;
}

export interface UpdateSettingsDto {
  language?: string;
  theme?: Theme;
  accentColor?: string;
  notificationsEnabled?: boolean;
  notificationDays?: number[];
  notificationTime?: string;
}

export const DEFAULT_SETTINGS: Omit<Settings, 'id' | 'updatedAt'> = {
  language: 'en-US',
  theme: Theme.SYSTEM,
  accentColor: '#4A90E2',
  notificationsEnabled: false,
  notificationDays: [1, 2, 3, 4, 5], // Monday to Friday
  notificationTime: '09:00',
};
