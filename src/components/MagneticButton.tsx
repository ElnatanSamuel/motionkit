import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface MagneticButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  magneticRadius?: number;
  magneticStrength?: number;
  springConfig?: { damping: number; stiffness: number };
  style?: ViewStyle;
  disabled?: boolean;
}

/**
 * MagneticButton - Follows cursor/press with magnetic pull
 * 
 * Perfect for interactive buttons, playful UIs, attention-grabbing CTAs.
 * 
 * @example
 * ```tsx
 * <MagneticButton
 *   onPress={() => handleAction()}
 *   magneticRadius={100}
 *   magneticStrength={0.3}
 * >
 *   <View style={styles.button}>
 *     <Text>Magnetic Button</Text>
 *   </View>
 * </MagneticButton>
 * ```
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onPress,
  magneticRadius = 80,
  magneticStrength = 0.4,
  springConfig = { damping: 15, stiffness: 300 },
  style,
  disabled = false,
}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const buttonRef = React.useRef<View>(null);
  const [buttonLayout, setButtonLayout] = React.useState({ x: 0, y: 0, width: 0, height: 0 });

  const handleLayout = (event: any) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setButtonLayout({ x, y, width, height });
  };

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      if (disabled) return;

      const centerX = buttonLayout.width / 2;
      const centerY = buttonLayout.height / 2;
      
      const deltaX = event.x - centerX;
      const deltaY = event.y - centerY;
      
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      if (distance < magneticRadius) {
        const strength = interpolate(
          distance,
          [0, magneticRadius],
          [magneticStrength, 0],
          Extrapolate.CLAMP
        );
        
        translateX.value = deltaX * strength;
        translateY.value = deltaY * strength;
        scale.value = 1 + strength * 0.1;
      } else {
        translateX.value = withSpring(0, springConfig);
        translateY.value = withSpring(0, springConfig);
        scale.value = withSpring(1, springConfig);
      }
    })
    .onEnd(() => {
      translateX.value = withSpring(0, springConfig);
      translateY.value = withSpring(0, springConfig);
      scale.value = withSpring(1, springConfig);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  const handlePress = () => {
    if (!disabled && onPress) {
      // Press animation
      scale.value = withSpring(0.95, { damping: 10, stiffness: 400 });
      setTimeout(() => {
        scale.value = withSpring(1, springConfig);
      }, 100);
      
      onPress();
    }
  };

  return (
    <GestureDetector gesture={pan}>
      <Animated.View onLayout={handleLayout} style={[styles.container, style, animatedStyle]}>
        <TouchableOpacity onPress={handlePress} disabled={disabled} activeOpacity={0.9}>
          {children}
        </TouchableOpacity>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
});
