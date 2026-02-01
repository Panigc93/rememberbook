/**
 * Animation utilities and constants for consistent animations across the app
 */

import { Easing } from 'react-native-reanimated';

/**
 * Standard animation durations (in milliseconds)
 */
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 800,
};

/**
 * Spring animation configurations
 */
export const SPRING_CONFIG = {
  GENTLE: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
  SNAPPY: {
    damping: 20,
    stiffness: 200,
    mass: 0.5,
  },
  BOUNCY: {
    damping: 10,
    stiffness: 100,
    mass: 1,
  },
};

/**
 * Common easing functions
 */
export const EASING = {
  LINEAR: Easing.linear,
  EASE_IN: Easing.in(Easing.ease),
  EASE_OUT: Easing.out(Easing.ease),
  EASE_IN_OUT: Easing.inOut(Easing.ease),
  EASE_IN_CUBIC: Easing.in(Easing.cubic),
  EASE_OUT_CUBIC: Easing.out(Easing.cubic),
  EASE_IN_OUT_CUBIC: Easing.inOut(Easing.cubic),
};

/**
 * Fade animation config
 */
export const getFadeConfig = (duration: number = ANIMATION_DURATION.NORMAL) => ({
  duration,
  easing: EASING.EASE_IN_OUT,
});

/**
 * Slide animation config
 */
export const getSlideConfig = (duration: number = ANIMATION_DURATION.NORMAL) => ({
  duration,
  easing: EASING.EASE_OUT_CUBIC,
});

/**
 * Scale animation config
 */
export const getScaleConfig = (duration: number = ANIMATION_DURATION.NORMAL) => ({
  duration,
  easing: EASING.EASE_IN_OUT_CUBIC,
});
