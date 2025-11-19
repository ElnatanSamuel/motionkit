import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface AnimatedBackgroundProps {
  type?: 'gradient' | 'parallax' | 'pulse';
  colors?: string[];
  speed?: number;
  intensity?: number;
  children?: React.ReactNode;
  containerStyle?: ViewStyle;
}

/**
 * AnimatedBackground - Parallax or gradient-based background motion
 * 
 * Perfect for hero sections, login screens, ambient effects.
 * 
 * @example
 * ```tsx
 * <AnimatedBackground
 *   type="gradient"
 *   colors={['#667eea', '#764ba2', '#f093fb']}
 *   speed={3000}
 * >
 *   <LoginForm />
 * </AnimatedBackground>
 * ```
 */
export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  type = 'gradient',
  colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'],
  speed = 5000,
  intensity = 1,
  children,
  containerStyle,
}) => {
  if (type === 'gradient') {
    return (
      <GradientBackground
        colors={colors}
        speed={speed}
        containerStyle={containerStyle}
      >
        {children}
      </GradientBackground>
    );
  } else if (type === 'parallax') {
    return (
      <ParallaxBackground
        colors={colors}
        speed={speed}
        intensity={intensity}
        containerStyle={containerStyle}
      >
        {children}
      </ParallaxBackground>
    );
  } else if (type === 'pulse') {
    return (
      <PulseBackground
        colors={colors}
        speed={speed}
        containerStyle={containerStyle}
      >
        {children}
      </PulseBackground>
    );
  }

  return <View style={containerStyle}>{children}</View>;
};

// Gradient Background
const GradientBackground: React.FC<{
  colors: string[];
  speed: number;
  containerStyle?: ViewStyle;
  children?: React.ReactNode;
}> = ({ colors, speed, containerStyle, children }) => {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: speed, easing: Easing.linear }),
      -1,
      false
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => {
    const colorIndex = Math.floor(progress.value * (colors.length - 1));
    const nextColorIndex = (colorIndex + 1) % colors.length;
    
    return {
      backgroundColor: colors[colorIndex],
    };
  });

  return (
    <Animated.View style={[styles.container, containerStyle, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

// Parallax Background
const ParallaxBackground: React.FC<{
  colors: string[];
  speed: number;
  intensity: number;
  containerStyle?: ViewStyle;
  children?: React.ReactNode;
}> = ({ colors, speed, intensity, containerStyle, children }) => {
  const translateY = useSharedValue(0);

  React.useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(20 * intensity, { duration: speed, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: speed, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [speed, intensity]);

  const layer1Style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value * 0.5 }],
  }));

  const layer2Style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const layer3Style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value * 1.5 }],
  }));

  return (
    <View style={[styles.container, containerStyle]}>
      <Animated.View
        style={[
          styles.parallaxLayer,
          { backgroundColor: colors[0], opacity: 0.3 },
          layer1Style,
        ]}
      />
      <Animated.View
        style={[
          styles.parallaxLayer,
          { backgroundColor: colors[1] || colors[0], opacity: 0.3 },
          layer2Style,
        ]}
      />
      <Animated.View
        style={[
          styles.parallaxLayer,
          { backgroundColor: colors[2] || colors[0], opacity: 0.3 },
          layer3Style,
        ]}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

// Pulse Background
const PulseBackground: React.FC<{
  colors: string[];
  speed: number;
  containerStyle?: ViewStyle;
  children?: React.ReactNode;
}> = ({ colors, speed, containerStyle, children }) => {
  const scale = useSharedValue(1);

  React.useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: speed / 2, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: speed / 2, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={[styles.container, containerStyle, { backgroundColor: colors[0] }]}>
      <Animated.View
        style={[
          styles.pulseCircle,
          { backgroundColor: colors[1] || colors[0] },
          animatedStyle,
        ]}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  parallaxLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  pulseCircle: {
    position: 'absolute',
    width: SCREEN_WIDTH * 2,
    height: SCREEN_WIDTH * 2,
    borderRadius: SCREEN_WIDTH,
    top: -SCREEN_WIDTH,
    left: -SCREEN_WIDTH / 2,
    opacity: 0.5,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});
