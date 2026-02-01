import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { NotificationService, NotificationSettings } from '@infrastructure/notifications';

type Props = NativeStackScreenProps<SettingsStackParamList, 'NotificationSettings'>;

const DAYS_OF_WEEK = [
  { key: 0, label: 'Domingo' },
  { key: 1, label: 'Lunes' },
  { key: 2, label: 'Martes' },
  { key: 3, label: 'Miércoles' },
  { key: 4, label: 'Jueves' },
  { key: 5, label: 'Viernes' },
  { key: 6, label: 'Sábado' },
];

const TIME_OPTIONS = [
  '08:00',
  '09:00',
  '10:00',
  '12:00',
  '14:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

export const NotificationSettingsScreen: React.FC<Props> = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [settings, setSettings] = useState<NotificationSettings>({
    enabled: false,
    time: '20:00',
    days: [0, 1, 2, 3, 4, 5, 6],
  });
  const [loading, setLoading] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    loadSettings();
    checkPermission();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await NotificationService.getSettings();
      setSettings(savedSettings);
    } catch (error) {
      console.error('Error loading notification settings:', error);
    }
  };

  const checkPermission = async () => {
    const granted = await NotificationService.requestPermissions();
    setHasPermission(granted);
  };

  const handleToggleEnabled = async (value: boolean) => {
    if (value && !hasPermission) {
      Alert.alert(
        t('notifications.permissionRequired'),
        t('notifications.permissionMessage'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          {
            text: t('notifications.enablePermission'),
            onPress: async () => {
              const granted = await NotificationService.requestPermissions();
              if (granted) {
                setHasPermission(true);
                updateSettings({ ...settings, enabled: true });
              } else {
                Alert.alert(t('notifications.error'), t('notifications.permissionDenied'));
              }
            },
          },
        ]
      );
      return;
    }

    updateSettings({ ...settings, enabled: value });
  };

  const handleSelectTime = (time: string) => {
    updateSettings({ ...settings, time });
  };

  const handleToggleDay = (day: number) => {
    const newDays = settings.days.includes(day)
      ? settings.days.filter((d) => d !== day)
      : [...settings.days, day].sort();

    if (newDays.length === 0) {
      Alert.alert(t('notifications.error'), t('notifications.selectAtLeastOneDay'));
      return;
    }

    updateSettings({ ...settings, days: newDays });
  };

  const updateSettings = async (newSettings: NotificationSettings) => {
    try {
      setSettings(newSettings);
      await NotificationService.saveSettings(newSettings);
      await NotificationService.scheduleDailyNotifications(newSettings);
    } catch (error) {
      console.error('Error updating notification settings:', error);
      Alert.alert(t('notifications.error'), t('notifications.updateFailed'));
    }
  };

  const handleTestNotification = async () => {
    if (!hasPermission) {
      Alert.alert(t('notifications.error'), t('notifications.permissionRequired'));
      return;
    }

    setLoading(true);
    try {
      await NotificationService.sendTestNotification();
      Alert.alert(t('notifications.success'), t('notifications.testSent'));
    } catch (error) {
      console.error('Error sending test notification:', error);
      Alert.alert(t('notifications.error'), t('notifications.testFailed'));
    } finally {
      setLoading(false);
    }
  };

  if (Platform.OS === 'web') {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.webMessage}>
          <ThemedText size="xl">🔔</ThemedText>
          <ThemedText size="lg" weight="semibold" style={styles.webTitle}>
            {t('notifications.notAvailableWeb')}
          </ThemedText>
          <ThemedText variant="secondary" style={styles.webDescription}>
            {t('notifications.webMessage')}
          </ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Enable notifications */}
        <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <ThemedText size="md" weight="semibold">
                {t('notifications.enableReminders')}
              </ThemedText>
              <ThemedText size="sm" variant="secondary" style={styles.description}>
                {t('notifications.enableDescription')}
              </ThemedText>
            </View>
            <Switch
              value={settings.enabled}
              onValueChange={handleToggleEnabled}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.card}
            />
          </View>
        </View>

        {settings.enabled && (
          <>
            {/* Time selection */}
            <View style={styles.sectionContainer}>
              <ThemedText size="sm" weight="semibold" style={styles.sectionTitle}>
                {t('notifications.notificationTime')}
              </ThemedText>
              <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
                <View style={styles.timeGrid}>
                  {TIME_OPTIONS.map((time) => (
                    <TouchableOpacity
                      key={time}
                      style={[
                        styles.timeButton,
                        {
                          backgroundColor:
                            settings.time === time
                              ? theme.colors.primary
                              : theme.colors.background,
                          borderColor: theme.colors.border,
                        },
                      ]}
                      onPress={() => handleSelectTime(time)}
                    >
                      <ThemedText
                        size="md"
                        weight={settings.time === time ? 'semibold' : 'regular'}
                        style={{
                          color: settings.time === time ? '#FFFFFF' : theme.colors.text,
                        }}
                      >
                        {time}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Days selection */}
            <View style={styles.sectionContainer}>
              <ThemedText size="sm" weight="semibold" style={styles.sectionTitle}>
                {t('notifications.notificationDays')}
              </ThemedText>
              <View style={[styles.section, { backgroundColor: theme.colors.card }]}>
                {DAYS_OF_WEEK.map((day, index) => (
                  <TouchableOpacity
                    key={day.key}
                    style={[
                      styles.dayRow,
                      index < DAYS_OF_WEEK.length - 1 && {
                        borderBottomWidth: 1,
                        borderBottomColor: theme.colors.border,
                      },
                    ]}
                    onPress={() => handleToggleDay(day.key)}
                  >
                    <ThemedText size="md">{day.label}</ThemedText>
                    <View
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: settings.days.includes(day.key)
                            ? theme.colors.primary
                            : theme.colors.background,
                          borderColor: theme.colors.border,
                        },
                      ]}
                    >
                      {settings.days.includes(day.key) && (
                        <ThemedText size="md" style={{ color: '#FFFFFF' }}>
                          ✓
                        </ThemedText>
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Test notification */}
            <View style={styles.sectionContainer}>
              <ThemedButton
                title={t('notifications.sendTest')}
                onPress={handleTestNotification}
                loading={loading}
                disabled={loading}
                variant="secondary"
              />
            </View>
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    borderRadius: 12,
    padding: 16,
  },
  sectionContainer: {
    marginTop: 24,
  },
  sectionTitle: {
    marginBottom: 8,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowContent: {
    flex: 1,
    marginRight: 16,
  },
  description: {
    marginTop: 4,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 80,
    alignItems: 'center',
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webMessage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  webTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  webDescription: {
    textAlign: 'center',
  },
});
