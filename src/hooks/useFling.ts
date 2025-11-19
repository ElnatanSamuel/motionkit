import { useSharedValue, useAnimatedStyle, withDecay } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';
import type { UseFlingConfig } from '../types';

/**
 * Hook for adding inertia fling gestures
 * @returns gesture handler and animated style object
 */
export const useFling = (config?: UseFlingConfig) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const {
    velocity = 1,
    direction = 'both',
    decay = 0.998,
    clamp,
  } = config || {};

  const gesture = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      if (direction === 'both' || direction === 'horizontal') {
        translateX.value = offsetX.value + event.translationX;
      }
      if (direction === 'both' || direction === 'vertical') {
        translateY.value = offsetY.value + event.translationY;
      }
    })
    .onEnd((event) => {
      if (direction === 'both' || direction === 'horizontal') {
        translateX.value = withDecay({
          velocity: event.velocityX * velocity,
          deceleration: decay,
          clamp: clamp,
        });
      }
      if (direction === 'both' || direction === 'vertical') {
        translateY.value = withDecay({
          velocity: event.velocityY * velocity,
          deceleration: decay,
          clamp: clamp,
        });
      }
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
    translateX.value = 0;
    translateY.value = 0;
    offsetX.value = 0;
    offsetY.value = 0;
  };

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
    reset,
  };
};
