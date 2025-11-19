import React from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

export interface ShakeEffectProps {
  children: React.ReactNode;
  trigger?: boolean;
  intensity?: number;
  duration?: number;
  style?: ViewStyle;
}

/**
 * ShakeEffect - Wrap any component to add shake-on-error feedback
 * 
 * Perfect for form validation, error states, attention grabbing.
 * 
 * @example
 * ```tsx
 * <ShakeEffect trigger={hasError} intensity={10}>
 *   <TextInput placeholder="Email" />
 * </ShakeEffect>
 * ```
 */
export const ShakeEffect: React.FC<ShakeEffectProps> = ({
  children,
  trigger = false,
  intensity = 10,
  duration = 50,
  style,
}) => {
  const translateX = useSharedValue(0);
  const prevTrigger = React.useRef(trigger);

  React.useEffect(() => {
    if (trigger && !prevTrigger.current) {
      // Shake animation
      translateX.value = withSequence(
        withTiming(intensity, { duration }),
        withTiming(-intensity, { duration }),
        withTiming(intensity * 0.8, { duration }),
        withTiming(-intensity * 0.8, { duration }),
        withTiming(intensity * 0.5, { duration }),
        withTiming(-intensity * 0.5, { duration }),
        withSpring(0, { damping: 10, stiffness: 300 })
      );
    }
    prevTrigger.current = trigger;
  }, [trigger, intensity, duration]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <Animated.View style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
};
