import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

export interface MorphingIconProps {
  icon1: React.ReactNode;
  icon2: React.ReactNode;
  active?: boolean;
  duration?: number;
  size?: number;
  style?: ViewStyle;
}

/**
 * MorphingIcon - Transitions between icons smoothly (e.g., menu → close)
 * 
 * Perfect for toggle buttons, menu icons, play/pause, like/unlike.
 * 
 * @example
 * ```tsx
 * <MorphingIcon
 *   icon1={<Text style={{ fontSize: 24 }}>☰</Text>}
 *   icon2={<Text style={{ fontSize: 24 }}>✕</Text>}
 *   active={isMenuOpen}
 *   duration={300}
 * />
 * ```
 */
export const MorphingIcon: React.FC<MorphingIconProps> = ({
  icon1,
  icon2,
  active = false,
  duration = 300,
  size = 24,
  style,
}) => {
  const progress = useSharedValue(active ? 1 : 0);

  React.useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration });
  }, [active, duration]);

  const icon1Style = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 0.5, 1],
      [1, 0, 0],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      progress.value,
      [0, 0.5, 1],
      [1, 0.5, 0],
      Extrapolate.CLAMP
    );

    const rotate = interpolate(
      progress.value,
      [0, 1],
      [0, 90],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [
        { scale },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const icon2Style = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 0.5, 1],
      [0, 0, 1],
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      progress.value,
      [0, 0.5, 1],
      [0, 0.5, 1],
      Extrapolate.CLAMP
    );

    const rotate = interpolate(
      progress.value,
      [0, 1],
      [-90, 0],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [
        { scale },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.container, { width: size, height: size }, style]}>
      <Animated.View style={[styles.icon, icon1Style]}>
        {icon1}
      </Animated.View>
      <Animated.View style={[styles.icon, StyleSheet.absoluteFill, icon2Style]}>
        {icon2}
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
