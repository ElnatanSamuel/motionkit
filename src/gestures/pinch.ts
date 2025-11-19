import { Gesture } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';

interface PinchGestureConfig {
  scale: SharedValue<number>;
  onEnd?: () => void;
}

/**
 * Create a pinch gesture handler
 */
export const createPinchGesture = (config: PinchGestureConfig) => {
  return Gesture.Pinch()
    .onUpdate((event) => {
      config.scale.value = event.scale;
    })
    .onEnd(() => {
      if (config.onEnd) {
        config.onEnd();
      }
    });
};
