import { useSharedValue, withTiming, withSpring } from 'react-native-reanimated';
import type { AnimationConfig, SpringConfig, TimingConfig } from '../types';

/**
 * Hook for creating animated values with configuration
 */
export const useAnimation = (
  initialValue: number = 0,
  config?: AnimationConfig
) => {
  const value = useSharedValue(initialValue);

  const animate = (
    toValue: number,
    animationConfig?: SpringConfig | TimingConfig
  ) => {
    if (config?.easing || (animationConfig as TimingConfig)?.easing) {
      value.value = withTiming(toValue, animationConfig as TimingConfig);
    } else {
      value.value = withSpring(toValue, animationConfig as SpringConfig);
    }
  };

  return { value, animate };
};
