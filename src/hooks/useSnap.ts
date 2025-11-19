import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';
import type { UseSnapConfig } from '../types';

/**
 * Hook for snapping view to nearest point after drag
 * @returns gesture handler and animated style object
 */
export const useSnap = (config: UseSnapConfig) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const {
    points,
    axis = 'x',
    springConfig = { damping: 15, stiffness: 150 },
  } = config;

  const findNearestPoint = (value: number, snapPoints: number[]) => {
    'worklet';
    let nearest = snapPoints[0];
    let minDistance = Math.abs(value - nearest);

    for (let i = 1; i < snapPoints.length; i++) {
      const distance = Math.abs(value - snapPoints[i]);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = snapPoints[i];
      }
    }

    return nearest;
  };

  const gesture = Gesture.Pan()
    .onStart(() => {
      if (axis === 'x') {
        offsetX.value = translateX.value;
      } else {
        offsetY.value = translateY.value;
      }
    })
    .onUpdate((event) => {
      if (axis === 'x') {
        translateX.value = offsetX.value + event.translationX;
      } else {
        translateY.value = offsetY.value + event.translationY;
      }
    })
    .onEnd(() => {
      const currentValue = axis === 'x' ? translateX.value : translateY.value;
      const nearestPoint = findNearestPoint(currentValue, points);

      if (axis === 'x') {
        translateX.value = withSpring(nearestPoint, springConfig);
        offsetX.value = nearestPoint;
      } else {
        translateY.value = withSpring(nearestPoint, springConfig);
        offsetY.value = nearestPoint;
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

  const snapTo = (point: number) => {
    if (axis === 'x') {
      translateX.value = withSpring(point, springConfig);
      offsetX.value = point;
    } else {
      translateY.value = withSpring(point, springConfig);
      offsetY.value = point;
    }
  };

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
    snapTo,
  };
};
