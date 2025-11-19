import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';
import type { UseDragConfig } from '../types';

/**
 * Hook for handling drag gestures with velocity and boundaries
 * @returns gesture handler and animated style object
 */
export const useDrag = (config?: UseDragConfig) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const velocityX = useSharedValue(0);
  const velocityY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const {
    boundaries,
    axis = 'both',
    enabled = true,
  } = config || {};

  const clampValue = (value: number, min?: number, max?: number) => {
    'worklet';
    if (min !== undefined && value < min) return min;
    if (max !== undefined && value > max) return max;
    return value;
  };

  const gesture = Gesture.Pan()
    .enabled(enabled)
    .onStart(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      if (axis === 'both' || axis === 'x') {
        const newX = offsetX.value + event.translationX;
        translateX.value = clampValue(
          newX,
          boundaries?.left,
          boundaries?.right
        );
        velocityX.value = event.velocityX;
      }
      if (axis === 'both' || axis === 'y') {
        const newY = offsetY.value + event.translationY;
        translateY.value = clampValue(
          newY,
          boundaries?.top,
          boundaries?.bottom
        );
        velocityY.value = event.velocityY;
      }
    })
    .onEnd(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  const reset = () => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
    offsetX.value = 0;
    offsetY.value = 0;
  };

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
    velocityX,
    velocityY,
    reset,
  };
};
