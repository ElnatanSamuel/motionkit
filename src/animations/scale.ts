import { withSpring, withTiming } from 'react-native-reanimated';
import type { SpringConfig, TimingConfig } from '../types';

/**
 * Scale in animation
 */
export const scaleIn = (config?: SpringConfig | TimingConfig) => {
  'worklet';
  if ((config as TimingConfig)?.easing) {
    return withTiming(1, config as TimingConfig);
  }
  return withSpring(1, config as SpringConfig);
};

/**
 * Scale out animation
 */
export const scaleOut = (config?: SpringConfig | TimingConfig) => {
  'worklet';
  if ((config as TimingConfig)?.easing) {
    return withTiming(0, config as TimingConfig);
  }
  return withSpring(0, config as SpringConfig);
};
