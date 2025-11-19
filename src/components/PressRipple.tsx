import React from 'react';
import { TouchableWithoutFeedback, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

export interface PressRippleProps {
  children: React.ReactNode;
  onPress?: () => void;
  rippleColor?: string;
  rippleOpacity?: number;
  rippleDuration?: number;
  style?: ViewStyle;
  disabled?: boolean;
}

/**
 * PressRipple - Dynamic ripple feedback effect for buttons
 * 
 * Perfect for buttons, cards, list items, interactive elements.
 * 
 * @example
 * ```tsx
 * <PressRipple
 *   onPress={() => handleAction()}
 *   rippleColor="#6366f1"
 *   rippleOpacity={0.3}
 * >
 *   <View style={styles.button}>
 *     <Text>Press Me</Text>
 *   </View>
 * </PressRipple>
 * ```
 */
export const PressRipple: React.FC<PressRippleProps> = ({
  children,
  onPress,
  rippleColor = '#000',
  rippleOpacity = 0.2,
  rippleDuration = 600,
  style,
  disabled = false,
}) => {
  const rippleScale = useSharedValue(0);
  const rippleAlpha = useSharedValue(0);
  const rippleX = useSharedValue(0);
  const rippleY = useSharedValue(0);

  const handlePress = (event: any) => {
    if (disabled) return;

    // Get touch position
    const { locationX, locationY } = event.nativeEvent;
    rippleX.value = locationX;
    rippleY.value = locationY;

    // Animate ripple
    rippleScale.value = 0;
    rippleAlpha.value = rippleOpacity;

    rippleScale.value = withTiming(2, {
      duration: rippleDuration,
      easing: Easing.out(Easing.ease),
    });

    rippleAlpha.value = withSequence(
      withTiming(rippleOpacity, { duration: 0 }),
      withTiming(0, {
        duration: rippleDuration,
        easing: Easing.out(Easing.ease),
      })
    );

    if (onPress) {
      onPress();
    }
  };

  const rippleStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: rippleX.value },
        { translateY: rippleY.value },
        { scale: rippleScale.value },
      ],
      opacity: rippleAlpha.value,
    };
  });

  return (
    <TouchableWithoutFeedback onPress={handlePress} disabled={disabled}>
      <Animated.View style={[styles.container, style]}>
        {children}
        <Animated.View
          style={[
            styles.ripple,
            {
              backgroundColor: rippleColor,
            },
            rippleStyle,
          ]}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
  ripple: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    marginLeft: -100,
    marginTop: -100,
  },
});
