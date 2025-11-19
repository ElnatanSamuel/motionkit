import React from 'react';
import { Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface HoldToConfirmButtonProps {
  onConfirm: () => void;
  duration?: number;
  label?: string;
  confirmLabel?: string;
  size?: number;
  color?: string;
  confirmColor?: string;
  ringWidth?: number;
  style?: ViewStyle;
  labelStyle?: TextStyle;
  hapticFeedback?: boolean;
}

/**
 * HoldToConfirmButton - Progress-based confirmation ring when long-pressed
 * 
 * Perfect for destructive actions, confirmations, critical operations.
 * 
 * @example
 * ```tsx
 * <HoldToConfirmButton
 *   onConfirm={() => deleteAccount()}
 *   duration={2000}
 *   label="Hold to Delete"
 *   confirmLabel="Deleting..."
 *   color="#FF3B30"
 * />
 * ```
 */
export const HoldToConfirmButton: React.FC<HoldToConfirmButtonProps> = ({
  onConfirm,
  duration = 2000,
  label = 'Hold to Confirm',
  confirmLabel = 'Confirmed!',
  size = 120,
  color = '#FF3B30',
  confirmColor = '#34C759',
  ringWidth = 6,
  style,
  labelStyle,
  hapticFeedback = true,
}) => {
  const progress = useSharedValue(0);
  const scale = useSharedValue(1);
  const [isConfirmed, setIsConfirmed] = React.useState(false);
  const [currentLabel, setCurrentLabel] = React.useState(label);

  const handleConfirm = React.useCallback(() => {
    setIsConfirmed(true);
    setCurrentLabel(confirmLabel);
    onConfirm();
    
    // Reset after animation
    setTimeout(() => {
      setIsConfirmed(false);
      setCurrentLabel(label);
      progress.value = 0;
      scale.value = 1;
    }, 1000);
  }, [onConfirm, confirmLabel, label]);

  const longPress = Gesture.LongPress()
    .minDuration(duration)
    .onStart(() => {
      progress.value = withTiming(1, {
        duration,
        easing: Easing.linear,
      });
      scale.value = withTiming(0.95, { duration: 100 });
    })
    .onEnd(() => {
      if (progress.value >= 0.99) {
        runOnJS(handleConfirm)();
      } else {
        progress.value = withTiming(0, { duration: 200 });
        scale.value = withTiming(1, { duration: 200 });
      }
    })
    .onFinalize(() => {
      if (progress.value < 0.99) {
        progress.value = withTiming(0, { duration: 200 });
        scale.value = withTiming(1, { duration: 200 });
      }
    });

  const animatedRingStyle = useAnimatedStyle(() => {
    const strokeDashoffset = 2 * Math.PI * (size / 2 - ringWidth / 2) * (1 - progress.value);
    
    return {
      transform: [{ rotate: '-90deg' }],
      strokeDashoffset,
    };
  });

  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const circumference = 2 * Math.PI * (size / 2 - ringWidth / 2);

  return (
    <GestureDetector gesture={longPress}>
      <Animated.View style={[styles.container, { width: size, height: size }, style, animatedContainerStyle]}>
        {/* Background circle */}
        <Animated.View
          style={[
            styles.background,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: isConfirmed ? confirmColor : color,
              opacity: 0.1,
            },
          ]}
        />

        {/* Progress ring using SVG-like approach with border */}
        <Animated.View
          style={[
            styles.ring,
            {
              width: size - ringWidth,
              height: size - ringWidth,
              borderRadius: (size - ringWidth) / 2,
              borderWidth: ringWidth,
              borderColor: 'transparent',
            },
          ]}
        >
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              {
                borderRadius: size / 2,
                borderWidth: ringWidth,
                borderColor: isConfirmed ? confirmColor : color,
              },
              animatedRingStyle,
            ]}
          />
        </Animated.View>

        {/* Label */}
        <Text style={[styles.label, { color: isConfirmed ? confirmColor : color }, labelStyle]}>
          {currentLabel}
        </Text>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  background: {
    position: 'absolute',
  },
  ring: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
