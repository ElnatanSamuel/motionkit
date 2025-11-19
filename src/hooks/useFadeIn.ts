import { useEffect } from 'react';
import { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import type { UseFadeInConfig } from '../types';

/**
 * Hook for simple opacity fade-in animation
 * @returns animated style object
 */
export const useFadeIn = (config?: UseFadeInConfig) => {
  const opacity = useSharedValue(0);

  const {
    duration = 300,
    delay = 0,
    easing,
  } = config || {};

  useEffect(() => {
    const timingConfig: any = { duration };
    if (easing) {
      timingConfig.easing = easing;
    }
    const animation = withTiming(1, timingConfig);
    
    if (delay > 0) {
      opacity.value = withDelay(delay, animation);
    } else {
      opacity.value = animation;
    }
  }, [opacity, duration, delay, easing]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const fadeIn = () => {
    opacity.value = withTiming(1, { duration, easing });
  };

  const fadeOut = () => {
    opacity.value = withTiming(0, { duration, easing });
  };

  const reset = () => {
    opacity.value = 0;
  };

  return {
    animatedStyle,
    opacity,
    fadeIn,
    fadeOut,
    reset,
  };
};
