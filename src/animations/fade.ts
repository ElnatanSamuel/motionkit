import { withTiming } from 'react-native-reanimated';
import type { TimingConfig } from '../types';

/**
 * Fade in animation
 */
export const fadeIn = (config?: TimingConfig) => {
  'worklet';
  return withTiming(1, config);
};

/**
 * Fade out animation
 */
export const fadeOut = (config?: TimingConfig) => {
  'worklet';
  return withTiming(0, config);
};
