import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import type { SpringConfig } from '../types';

interface UseSpringConfig extends SpringConfig {
  from?: number;
  to?: number;
}

/**
 * Hook for spring-based physics animations
 * @returns animated style object and control functions
 */
export const useSpring = (config?: UseSpringConfig) => {
  const {
    from = 0,
    to,
    damping = 10,
    stiffness = 100,
    mass = 1,
    ...springConfig
  } = config || {};

  const value = useSharedValue(from);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: value.value }],
    };
  });

  const animate = (toValue: number, customConfig?: SpringConfig) => {
    value.value = withSpring(toValue, {
      damping,
      stiffness,
      mass,
      ...springConfig,
      ...customConfig,
    });
  };

  const start = () => {
    if (to !== undefined) {
      animate(to);
    }
  };

  const reset = () => {
    value.value = from;
  };

  return {
    animatedStyle,
    value,
    animate,
    start,
    reset,
  };
};
