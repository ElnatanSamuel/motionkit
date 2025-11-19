import { interpolateColor as reanimatedInterpolateColor } from 'react-native-reanimated';

/**
 * Interpolate between colors
 */
export const interpolateColor = (
  value: number,
  inputRange: number[],
  outputRange: string[]
) => {
  'worklet';
  return reanimatedInterpolateColor(value, inputRange, outputRange);
};
