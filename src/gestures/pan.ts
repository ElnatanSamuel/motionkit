import { Gesture } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';

interface PanGestureConfig {
  translateX: SharedValue<number>;
  translateY: SharedValue<number>;
  onEnd?: () => void;
}

/**
 * Create a pan gesture handler
 */
export const createPanGesture = (config: PanGestureConfig) => {
  return Gesture.Pan()
    .onUpdate((event) => {
      config.translateX.value = event.translationX;
      config.translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (config.onEnd) {
        config.onEnd();
      }
    });
};
