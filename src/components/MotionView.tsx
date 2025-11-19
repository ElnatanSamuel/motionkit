import React from 'react';
import Animated from 'react-native-reanimated';
import type { MotionProps } from '../types';

/**
 * Base motion component that wraps Animated.View
 */
export const MotionView: React.FC<MotionProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <Animated.View style={style} {...props}>
      {children}
    </Animated.View>
  );
};
