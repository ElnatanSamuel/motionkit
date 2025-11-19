import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface SwipeBackNavigatorProps {
  children: React.ReactNode;
  onSwipeBack?: () => void;
  enabled?: boolean;
  threshold?: number;
  edgeWidth?: number;
  springConfig?: { damping: number; stiffness: number };
  containerStyle?: ViewStyle;
}

/**
 * SwipeBackNavigator - Swipe to go back (like iOS navigation)
 * 
 * Perfect for navigation stacks, modal dismissal, back gestures.
 * 
 * @example
 * ```tsx
 * <SwipeBackNavigator
 *   onSwipeBack={() => navigation.goBack()}
 *   threshold={0.3}
 *   edgeWidth={50}
 * >
 *   <ScreenContent />
 * </SwipeBackNavigator>
 * ```
 */
export const SwipeBackNavigator: React.FC<SwipeBackNavigatorProps> = ({
  children,
  onSwipeBack,
  enabled = true,
  threshold = 0.3,
  edgeWidth = 50,
  springConfig = { damping: 20, stiffness: 300 },
  containerStyle,
}) => {
  const translateX = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const [isSwipeStarted, setIsSwipeStarted] = React.useState(false);

  const handleSwipeBack = () => {
    if (onSwipeBack) {
      onSwipeBack();
    }
  };

  const pan = Gesture.Pan()
    .enabled(enabled)
    .onStart((event) => {
      // Only start if swipe begins from left edge
      if (event.x < edgeWidth) {
        offsetX.value = 0;
        runOnJS(setIsSwipeStarted)(true);
      }
    })
    .onUpdate((event) => {
      if (!isSwipeStarted && event.x >= edgeWidth) return;
      
      const newValue = offsetX.value + event.translationX;
      
      // Only allow swiping right
      if (newValue >= 0) {
        translateX.value = newValue;
      }
    })
    .onEnd((event) => {
      const velocity = event.velocityX;
      const shouldGoBack = 
        velocity > 500 || 
        translateX.value > SCREEN_WIDTH * threshold;
      
      if (shouldGoBack) {
        translateX.value = withSpring(SCREEN_WIDTH, springConfig, () => {
          runOnJS(handleSwipeBack)();
        });
      } else {
        translateX.value = withSpring(0, springConfig);
      }
      
      runOnJS(setIsSwipeStarted)(false);
      offsetX.value = 0;
    });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const shadowAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SCREEN_WIDTH],
      [0, 0.3],
      Extrapolate.CLAMP
    );

    return {
      opacity,
    };
  });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.container, containerStyle]}>
        {/* Shadow overlay */}
        <Animated.View
          style={[styles.shadow, shadowAnimatedStyle]}
          pointerEvents="none"
        />
        
        {/* Content */}
        <Animated.View style={[styles.content, contentAnimatedStyle]}>
          {children}
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
  },
  shadow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    zIndex: -1,
  },
});
