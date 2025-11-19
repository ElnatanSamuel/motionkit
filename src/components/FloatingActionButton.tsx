import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

export interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: React.ReactNode;
  size?: number;
  color?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  offset?: number;
  style?: ViewStyle;
  showTrail?: boolean;
  trailColor?: string;
}

/**
 * FloatingActionButton - Springy FAB with subtle motion trails
 * 
 * Perfect for primary actions, create buttons, quick actions.
 * 
 * @example
 * ```tsx
 * <FloatingActionButton
 *   onPress={() => createNew()}
 *   icon={<Text style={{ fontSize: 24 }}>+</Text>}
 *   color="#6366f1"
 *   position="bottom-right"
 *   showTrail
 * />
 * ```
 */
export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onPress,
  icon,
  size = 56,
  color = '#6366f1',
  position = 'bottom-right',
  offset = 16,
  style,
  showTrail = true,
  trailColor,
}) => {
  const scale = useSharedValue(1);
  const trailScale = useSharedValue(0);
  const rotation = useSharedValue(0);

  const handlePress = () => {
    // Button animation
    scale.value = withSequence(
      withSpring(0.85, { damping: 10, stiffness: 400 }),
      withSpring(1, { damping: 8, stiffness: 300 })
    );

    // Trail animation
    if (showTrail) {
      trailScale.value = withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(0, { duration: 200 })
      );
    }

    // Subtle rotation
    rotation.value = withSequence(
      withSpring(15, { damping: 10, stiffness: 300 }),
      withSpring(0, { damping: 10, stiffness: 300 })
    );

    onPress();
  };

  const positionStyle = React.useMemo(() => {
    switch (position) {
      case 'bottom-right':
        return { bottom: offset, right: offset };
      case 'bottom-left':
        return { bottom: offset, left: offset };
      case 'top-right':
        return { top: offset, right: offset };
      case 'top-left':
        return { top: offset, left: offset };
      default:
        return { bottom: offset, right: offset };
    }
  }, [position, offset]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const trailStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      trailScale.value,
      [0, 0.5, 1],
      [0, 0.6, 0],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale: 1 + trailScale.value * 0.3 }],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.container, positionStyle, style]}>
      {/* Trail effect */}
      {showTrail && (
        <Animated.View
          style={[
            styles.trail,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: trailColor || color,
            },
            trailStyle,
          ]}
        />
      )}

      {/* Main button */}
      <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
        <Animated.View
          style={[
            styles.button,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: color,
            },
            animatedStyle,
          ]}
        >
          {icon || (
            <Animated.Text style={styles.defaultIcon}>+</Animated.Text>
          )}
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 999,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  trail: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  defaultIcon: {
    fontSize: 32,
    fontWeight: '300',
    color: '#fff',
  },
});
