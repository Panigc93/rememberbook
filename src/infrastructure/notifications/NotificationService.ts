import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { AsyncStorageService } from '@infrastructure/storage/AsyncStorageService';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationSettings {
  enabled: boolean;
  time: string; // HH:MM format (24h)
  days: number[]; // 0-6 (Sunday-Saturday)
}

const DEFAULT_SETTINGS: NotificationSettings = {
  enabled: true,
  time: '20:00',
  days: [0, 1, 2, 3, 4, 5, 6], // All days
};

export class NotificationService {
  private static readonly SETTINGS_KEY = 'notification_settings';
  private static readonly NOTIFICATION_ID_PREFIX = 'daily_reminder_';

  /**
   * Request notification permissions
   */
  static async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'web') {
      return false;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  }

  /**
   * Get current notification settings
   */
  static async getSettings(): Promise<NotificationSettings> {
    try {
      const settings = await AsyncStorageService.get<NotificationSettings>(
        this.SETTINGS_KEY
      );
      return settings || DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return DEFAULT_SETTINGS;
    }
  }

  /**
   * Save notification settings
   */
  static async saveSettings(settings: NotificationSettings): Promise<void> {
    try {
      await AsyncStorageService.set(this.SETTINGS_KEY, settings);
    } catch (error) {
      console.error('Error saving notification settings:', error);
      throw error;
    }
  }

  /**
   * Schedule daily notifications based on settings
   */
  static async scheduleDailyNotifications(
    settings: NotificationSettings
  ): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }

    try {
      // Cancel all existing scheduled notifications
      await this.cancelAllNotifications();

      if (!settings.enabled) {
        return;
      }

      // Parse time
      const [hours, minutes] = settings.time.split(':').map(Number);

      // Schedule notification for each selected day
      for (const day of settings.days) {
        await Notifications.scheduleNotificationAsync({
          identifier: `${this.NOTIFICATION_ID_PREFIX}${day}`,
          content: {
            title: '📖 Cuéntame tu historia',
            body: '¿Tienes un momento para responder una pregunta hoy?',
            data: { type: 'daily_reminder' },
          },
          trigger: {
            hour: hours,
            minute: minutes,
            repeats: true,
          } as any, // Type issue with expo-notifications calendar trigger
        });
      }
    } catch (error) {
      console.error('Error scheduling notifications:', error);
      throw error;
    }
  }

  /**
   * Cancel all scheduled notifications
   */
  static async cancelAllNotifications(): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }

    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling notifications:', error);
    }
  }

  /**
   * Get scheduled notification count
   */
  static async getScheduledNotificationCount(): Promise<number> {
    if (Platform.OS === 'web') {
      return 0;
    }

    try {
      const notifications = await Notifications.getAllScheduledNotificationsAsync();
      return notifications.length;
    } catch (error) {
      console.error('Error getting notification count:', error);
      return 0;
    }
  }

  /**
   * Send immediate test notification
   */
  static async sendTestNotification(): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '📖 Notificación de prueba',
          body: 'Las notificaciones están funcionando correctamente',
          data: { type: 'test' },
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error('Error sending test notification:', error);
      throw error;
    }
  }

  /**
   * Get random unanswered question for daily reminder
   * TODO: Implement this with real data from QuestionRepository
   */
  static async getQuestionOfTheDay(): Promise<{
    questionId: string;
    questionText: string;
  } | null> {
    // Placeholder implementation
    // In the future, this should:
    // 1. Get all unanswered questions for the project
    // 2. Randomly select one
    // 3. Return question details
    return null;
  }
}
