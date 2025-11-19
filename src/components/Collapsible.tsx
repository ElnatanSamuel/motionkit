import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useDerivedValue,
  measure,
  useAnimatedRef,
  runOnUI,
} from 'react-native-reanimated';
import type { CollapsibleProps } from '../types';

/**
 * Collapsible - Expandable/collapsible content
 * 
 * @example
 * ```tsx
 * <Collapsible collapsed={isCollapsed}>
 *   <Text>This content can be collapsed</Text>
 * </Collapsible>
 * ```
 */
export const Collapsible: React.FC<CollapsibleProps> = ({
  children,
  collapsed = false,
  duration = 300,
  style,
}) => {
  const height = useSharedValue(0);
  const animatedRef = useAnimatedRef<Animated.View>();

  useEffect(() => {
    if (collapsed) {
      height.value = withTiming(0, { duration });
    } else {
      // Measure the content height
      runOnUI(() => {
        'worklet';
        const measurement = measure(animatedRef);
        if (measurement) {
          height.value = withTiming(measurement.height, { duration });
        }
      })();
    }
  }, [collapsed, duration]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: height.value,
      overflow: 'hidden',
    };
  });

  return (
    <Animated.View ref={animatedRef} style={[animatedStyle, style]}>
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
