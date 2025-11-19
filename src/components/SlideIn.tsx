import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

interface SlideInProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down' | 'top' | 'bottom';
  distance?: number;
  duration?: number;
  style?: ViewStyle;
}

/**
 * Component that slides in its children from a specified direction
 */
export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'left',
  distance = 100,
  style,
}) => {
  const translateX = useSharedValue(
    direction === 'left' ? -distance : direction === 'right' ? distance : 0
  );
  const translateY = useSharedValue(
    direction === 'up' || direction === 'top' ? -distance : 
    direction === 'down' || direction === 'bottom' ? distance : 0
  );

  useEffect(() => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
  }, [translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  );
};
