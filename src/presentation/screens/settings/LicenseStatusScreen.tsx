import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedView } from '@presentation/components/themed/ThemedView';
import { ThemedText } from '@presentation/components/themed/ThemedText';
import { ThemedCard } from '@presentation/components/themed/ThemedCard';
import { ThemedButton } from '@presentation/components/themed/ThemedButton';
import { SettingsStackParamList } from '@presentation/navigation/types';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { LicenseCheckResult } from '@domain/models/License';
import { LicenseStatus } from '@domain/types/enums';
import { useTheme } from '@infrastructure/theme/ThemeProvider';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<SettingsStackParamList, 'LicenseStatus'>;

export const LicenseStatusScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [license, setLicense] = useState<LicenseCheckResult | null>(null);
  const [loading, setLoading] = useState(true);
  const licenseService = new LicenseService();

  useEffect(() => {
    loadLicense();
  }, []);

  const loadLicense = async () => {
    try {
      const result = await licenseService.checkLicense();
      setLicense(result);
    } catch (error) {
      console.error('Error loading license:', error);
      Alert.alert('Error', t('errors.loadingErrorMessage'));
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockWithQR = () => {
    navigation.navigate('QRScanner' as any); // Navigate to onboarding QR scanner
  };

  const handlePurchase = async () => {
    Alert.alert(
      t('license.purchaseTitle'),
      t('license.purchaseMessage'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('license.continuePurchase'),
          onPress: async () => {
            // TODO: Implement in-app purchase
            const result = await licenseService.unlockWithPurchase();
            if (result.success) {
              Alert.alert(t('common.success'), result.message);
              loadLicense();
            } else {
              Alert.alert('Error', result.message);
            }
          },
        },
      ]
    );
  };

  const getStatusIcon = (status: LicenseStatus) => {
    switch (status) {
      case LicenseStatus.FULL:
        return '✅';
      case LicenseStatus.TRIAL:
        return '⏱️';
      case LicenseStatus.BLOCKED:
        return '🔒';
      default:
        return '❓';
    }
  };

  const getStatusText = (status: LicenseStatus) => {
    switch (status) {
      case LicenseStatus.FULL:
        return t('license.statusFull');
      case LicenseStatus.TRIAL:
        return t('license.statusTrial');
      case LicenseStatus.BLOCKED:
        return t('license.statusBlocked');
      default:
        return t('license.statusUnknown');
    }
  };

  const getStatusDescription = (status: LicenseStatus, daysRemaining?: number) => {
    switch (status) {
      case LicenseStatus.FULL:
        return t('license.fullDescription');
      case LicenseStatus.TRIAL:
        if (daysRemaining !== undefined) {
          const daysText = daysRemaining === 1 ? t('license.day') : t('license.days');
          return t('license.trialDescription', { days: `${daysRemaining} ${daysText}` });
        }
        return t('license.trialDescriptionGeneric');
      case LicenseStatus.BLOCKED:
        return t('license.blockedDescription');
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <ThemedText style={styles.loadingText}>{t('common.loading')}</ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (!license) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.errorContainer}>
          <ThemedText size="xxl">⚠️</ThemedText>
          <ThemedText size="lg" weight="semibold" style={styles.errorText}>
            {t('errors.loadingError')}
          </ThemedText>
        </View>
      </ThemedView>
    );
  }

  const isExpiringSoon = license.status === LicenseStatus.TRIAL && 
                         license.daysRemaining !== undefined && 
                         license.daysRemaining < 3 && 
                         license.daysRemaining > 0;

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Status Card */}
        <ThemedCard style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <ThemedText size="xxl" style={styles.statusIcon}>
              {getStatusIcon(license.status)}
            </ThemedText>
            <View style={styles.statusTextContainer}>
              <ThemedText size="xl" weight="bold">
                {getStatusText(license.status)}
              </ThemedText>
              <ThemedText variant="secondary" style={styles.statusDescription}>
                {getStatusDescription(license.status, license.daysRemaining)}
              </ThemedText>
            </View>
          </View>

          {/* Trial Warning */}
          {isExpiringSoon && (
            <View style={[styles.warningBox, { backgroundColor: theme.colors.error + '15' }]}>
              <ThemedText size="lg" style={styles.warningIcon}>⚠️</ThemedText>
              <View style={styles.warningTextContainer}>
                <ThemedText size="sm" weight="semibold" style={{ color: theme.colors.error }}>
                  {t('license.expiringWarning')}
                </ThemedText>
                <ThemedText size="sm" variant="secondary">
                  {t('license.expiringMessage', { days: license.daysRemaining })}
                </ThemedText>
              </View>
            </View>
          )}

          {/* License Details */}
          <View style={styles.detailsContainer}>
            {license.expiresAt && (
              <View style={styles.detailRow}>
                <ThemedText variant="secondary">{t('license.expiresOn')}:</ThemedText>
                <ThemedText weight="semibold">
                  {new Date(license.expiresAt).toLocaleDateString()}
                </ThemedText>
              </View>
            )}
            {license.qrCode && (
              <View style={styles.detailRow}>
                <ThemedText variant="secondary">{t('license.qrCode')}:</ThemedText>
                <ThemedText weight="semibold" style={styles.qrCodeText}>
                  {license.qrCode.substring(0, 20)}...
                </ThemedText>
              </View>
            )}
          </View>
        </ThemedCard>

        {/* Features Card */}
        <ThemedCard style={styles.featuresCard}>
          <ThemedText size="lg" weight="semibold" style={styles.sectionTitle}>
            {t('license.features')}
          </ThemedText>
          
          <View style={styles.featureRow}>
            <ThemedText size="xl">
              {license.status !== LicenseStatus.BLOCKED ? '✅' : '❌'}
            </ThemedText>
            <ThemedText style={styles.featureText}>
              {t('license.featureAnswers')}
            </ThemedText>
          </View>

          <View style={styles.featureRow}>
            <ThemedText size="xl">
              {license.status === LicenseStatus.FULL ? '✅' : '⚠️'}
            </ThemedText>
            <View style={styles.featureTextContainer}>
              <ThemedText style={styles.featureText}>
                {t('license.featureProjects')}
              </ThemedText>
              {license.status === LicenseStatus.TRIAL && (
                <ThemedText size="sm" variant="secondary">
                  {t('license.projectLimit')}
                </ThemedText>
              )}
            </View>
          </View>

          <View style={styles.featureRow}>
            <ThemedText size="xl">
              {license.status !== LicenseStatus.BLOCKED ? '✅' : '❌'}
            </ThemedText>
            <ThemedText style={styles.featureText}>
              {t('license.featureExport')}
            </ThemedText>
          </View>

          <View style={styles.featureRow}>
            <ThemedText size="xl">
              {license.status !== LicenseStatus.BLOCKED ? '✅' : '❌'}
            </ThemedText>
            <ThemedText style={styles.featureText}>
              {t('license.featureMultimedia')}
            </ThemedText>
          </View>
        </ThemedCard>

        {/* Upgrade Options */}
        {license.status !== LicenseStatus.FULL && (
          <View style={styles.upgradeSection}>
            <ThemedText size="lg" weight="semibold" style={styles.sectionTitle}>
              {t('license.upgradeTitle')}
            </ThemedText>
            <ThemedText variant="secondary" style={styles.upgradeDescription}>
              {t('license.upgradeDescription')}
            </ThemedText>

            <ThemedButton
              title={t('license.scanQR')}
              onPress={handleUnlockWithQR}
              variant="primary"
              style={styles.upgradeButton}
            />

            <ThemedButton
              title={t('license.purchaseApp')}
              onPress={handlePurchase}
              variant="outline"
              style={styles.upgradeButton}
            />
          </View>
        )}
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    marginTop: 16,
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  statusCard: {
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusIcon: {
    marginRight: 12,
  },
  statusTextContainer: {
    flex: 1,
  },
  statusDescription: {
    marginTop: 4,
  },
  warningBox: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 16,
  },
  warningIcon: {
    marginRight: 8,
  },
  warningTextContainer: {
    flex: 1,
  },
  detailsContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  qrCodeText: {
    fontFamily: 'monospace',
  },
  featuresCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 12,
    flex: 1,
  },
  featureTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  upgradeSection: {
    marginTop: 8,
  },
  upgradeDescription: {
    marginBottom: 16,
    textAlign: 'center',
  },
  upgradeButton: {
    marginBottom: 12,
  },
});
