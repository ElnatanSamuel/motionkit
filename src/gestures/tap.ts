import { Gesture } from 'react-native-gesture-handler';

interface TapGestureConfig {
  numberOfTaps?: number;
  onTap?: () => void;
}

/**
 * Create a tap gesture handler
 */
export const createTapGesture = (config: TapGestureConfig) => {
  return Gesture.Tap()
    .numberOfTaps(config.numberOfTaps || 1)
    .onEnd(() => {
      if (config.onTap) {
        config.onTap();
      }
    });
};
