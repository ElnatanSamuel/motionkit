import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

interface ScaleInProps {
  children: React.ReactNode;
  initialScale?: number;
  duration?: number;
  style?: ViewStyle;
}

/**
 * Component that scales in its children
 */
export const ScaleIn: React.FC<ScaleInProps> = ({
  children,
  initialScale = 0,
  style,
}) => {
  const scale = useSharedValue(initialScale);

  useEffect(() => {
    scale.value = withSpring(1);
  }, [scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  );
};
