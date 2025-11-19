import { withSpring, withTiming } from 'react-native-reanimated';
import type { SpringConfig, TimingConfig } from '../types';

/**
 * Slide in animation
 */
export const slideIn = (
  distance: number,
  config?: SpringConfig | TimingConfig
) => {
  'worklet';
  if ((config as TimingConfig)?.easing) {
    return withTiming(0, config as TimingConfig);
  }
  return withSpring(0, config as SpringConfig);
};

/**
 * Slide out animation
 */
export const slideOut = (
  distance: number,
  config?: SpringConfig | TimingConfig
) => {
  'worklet';
  if ((config as TimingConfig)?.easing) {
    return withTiming(distance, config as TimingConfig);
  }
  return withSpring(distance, config as SpringConfig);
};
