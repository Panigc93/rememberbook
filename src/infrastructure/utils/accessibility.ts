/**
 * Accessibility utilities for better screen reader support and touch targets
 */

import { Platform } from 'react-native';

/**
 * Minimum touch target size following WCAG 2.1 guidelines
 */
export const MIN_TOUCH_TARGET_SIZE = 44;

/**
 * Standard hit slop for small interactive elements
 */
export const STANDARD_HIT_SLOP = {
  top: 12,
  bottom: 12,
  left: 12,
  right: 12,
};

/**
 * Large hit slop for very small interactive elements
 */
export const LARGE_HIT_SLOP = {
  top: 16,
  bottom: 16,
  left: 16,
  right: 16,
};

/**
 * Get accessible props for a button
 */
export const getButtonAccessibilityProps = (label: string, hint?: string, disabled?: boolean) => ({
  accessible: true,
  accessibilityRole: 'button' as const,
  accessibilityLabel: label,
  accessibilityHint: hint || `Double tap to ${label.toLowerCase()}`,
  accessibilityState: { disabled: disabled || false },
});

/**
 * Get accessible props for a header
 */
export const getHeaderAccessibilityProps = (text: string) => ({
  accessible: true,
  accessibilityRole: 'header' as const,
  accessibilityLabel: text,
  ...(Platform.OS === 'ios' && {
    accessibilityTraits: ['header'],
  }),
});

/**
 * Get accessible props for an image
 */
export const getImageAccessibilityProps = (description: string) => ({
  accessible: true,
  accessibilityRole: 'image' as const,
  accessibilityLabel: description,
});

/**
 * Get accessible props for a link
 */
export const getLinkAccessibilityProps = (text: string, hint?: string) => ({
  accessible: true,
  accessibilityRole: 'link' as const,
  accessibilityLabel: text,
  accessibilityHint: hint || `Double tap to open ${text}`,
});

/**
 * Get accessible props for a text input
 */
export const getTextInputAccessibilityProps = (
  label: string,
  hint?: string,
  required?: boolean
) => ({
  accessible: true,
  accessibilityLabel: required ? `${label}, required` : label,
  accessibilityHint: hint,
  accessibilityRole: 'none' as const, // Let TextInput handle its own role
});

/**
 * Get accessible props for a switch/toggle
 */
export const getSwitchAccessibilityProps = (label: string, value: boolean, hint?: string) => ({
  accessible: true,
  accessibilityRole: 'switch' as const,
  accessibilityLabel: label,
  accessibilityState: { checked: value },
  accessibilityHint: hint,
});

/**
 * Get accessible props for progress indicators
 */
export const getProgressAccessibilityProps = (
  current: number,
  total: number,
  label?: string
) => ({
  accessible: true,
  accessibilityRole: 'progressbar' as const,
  accessibilityLabel: label || `Progress: ${current} of ${total}`,
  accessibilityValue: {
    min: 0,
    max: total,
    now: current,
    text: `${Math.round((current / total) * 100)}%`,
  },
});

/**
 * Announce to screen reader (for dynamic content changes)
 */
export const announceForAccessibility = (message: string) => {
  if (Platform.OS === 'ios') {
    // Use AccessibilityInfo for iOS
    const AccessibilityInfo = require('react-native').AccessibilityInfo;
    AccessibilityInfo.announceForAccessibility(message);
  } else if (Platform.OS === 'android') {
    // Use AccessibilityInfo for Android
    const AccessibilityInfo = require('react-native').AccessibilityInfo;
    AccessibilityInfo.announceForAccessibilityWithOptions(message, {
      queue: true,
    });
  }
};

/**
 * Check if screen reader is enabled
 */
export const isScreenReaderEnabled = async (): Promise<boolean> => {
  const AccessibilityInfo = require('react-native').AccessibilityInfo;
  return await AccessibilityInfo.isScreenReaderEnabled();
};
