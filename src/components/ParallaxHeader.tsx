import React from 'react';
import { View, StyleSheet, ScrollView, ViewStyle, ScrollViewProps } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export interface ParallaxHeaderProps extends ScrollViewProps {
  headerContent: React.ReactNode;
  headerHeight?: number;
  minHeaderHeight?: number;
  parallaxMultiplier?: number;
  fadeHeader?: boolean;
  stickyHeader?: boolean;
  children: React.ReactNode;
  containerStyle?: ViewStyle;
  headerStyle?: ViewStyle;
}

/**
 * ParallaxHeader - Collapsible header that responds to scroll gestures
 * 
 * Perfect for profile screens, article headers, product details.
 * 
 * @example
 * ```tsx
 * <ParallaxHeader
 *   headerContent={<Image source={cover} />}
 *   headerHeight={300}
 *   minHeaderHeight={80}
 *   parallaxMultiplier={0.5}
 * >
 *   <View>
 *     <Text>Content here...</Text>
 *   </View>
 * </ParallaxHeader>
 * ```
 */
export const ParallaxHeader: React.FC<ParallaxHeaderProps> = ({
  headerContent,
  headerHeight = 300,
  minHeaderHeight = 80,
  parallaxMultiplier = 0.5,
  fadeHeader = true,
  stickyHeader = false,
  children,
  containerStyle,
  headerStyle,
  ...scrollViewProps
}) => {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const height = interpolate(
      scrollY.value,
      [0, headerHeight - minHeaderHeight],
      [headerHeight, minHeaderHeight],
      Extrapolate.CLAMP
    );

    const translateY = stickyHeader
      ? 0
      : interpolate(
          scrollY.value,
          [0, headerHeight - minHeaderHeight],
          [0, -(headerHeight - minHeaderHeight) * parallaxMultiplier],
          Extrapolate.CLAMP
        );

    const opacity = fadeHeader
      ? interpolate(
          scrollY.value,
          [0, headerHeight - minHeaderHeight],
          [1, 0],
          Extrapolate.CLAMP
        )
      : 1;

    return {
      height,
      transform: [{ translateY }],
      opacity,
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    const paddingTop = stickyHeader
      ? minHeaderHeight
      : interpolate(
          scrollY.value,
          [0, headerHeight - minHeaderHeight],
          [headerHeight, minHeaderHeight],
          Extrapolate.CLAMP
        );

    return {
      paddingTop,
    };
  });

  return (
    <View style={[styles.container, containerStyle]}>
      <Animated.View style={[styles.header, headerStyle, headerAnimatedStyle]}>
        {headerContent}
      </Animated.View>

      <AnimatedScrollView
        {...scrollViewProps}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        <Animated.View style={contentAnimatedStyle}>
          {children}
        </Animated.View>
      </AnimatedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
  },
});
