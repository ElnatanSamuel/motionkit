import { withTiming, withRepeat } from 'react-native-reanimated';
import type { TimingConfig } from '../types';

/**
 * Rotate animation
 */
export const rotate = (
  degrees: number = 360,
  config?: TimingConfig & { repeat?: boolean }
) => {
  'worklet';
  const animation = withTiming(degrees, config);
  
  if (config?.repeat) {
    return withRepeat(animation, -1);
  }
  
  return animation;
};
