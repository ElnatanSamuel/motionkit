import { useSharedValue } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';

/**
 * Hook for creating gesture handlers
 */
export const useGesture = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      translateX.value = 0;
      translateY.value = 0;
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = event.scale;
    })
    .onEnd(() => {
      scale.value = 1;
    });

  return {
    translateX,
    translateY,
    scale,
    panGesture,
    pinchGesture,
  };
};
