import React, { useCallback } from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const SCREEN_WIDTH = Dimensions.get('window').width;

export interface CarouselProps {
  data: any[];
  renderItem: (item: any, index: number) => React.ReactNode;
  itemWidth?: number;
  itemHeight?: number;
  spacing?: number;
  snapToInterval?: boolean;
  loop?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  onIndexChange?: (index: number) => void;
  springConfig?: { damping: number; stiffness: number };
  containerStyle?: ViewStyle;
  showIndicators?: boolean;
  indicatorStyle?: ViewStyle;
}

/**
 * Carousel - Horizontal gesture-based scroller with momentum and snap points
 *
 * Perfect for image galleries, product showcases, onboarding flows.
 *
 * @example
 * ```tsx
 * <Carousel
 *   data={products}
 *   renderItem={(product) => <ProductCard {...product} />}
 *   itemWidth={300}
 *   snapToInterval
 *   showIndicators
 * />
 * ```
 */
export const Carousel: React.FC<CarouselProps> = ({
  data,
  renderItem,
  itemWidth = SCREEN_WIDTH * 0.8,
  itemHeight = 400,
  spacing = 16,
  snapToInterval = true,
  loop = false,
  autoPlay = false,
  autoPlayInterval = 3000,
  onIndexChange,
  springConfig = { damping: 20, stiffness: 200 },
  containerStyle,
  showIndicators = true,
  indicatorStyle,
}) => {
  const translateX = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const currentIndex = useSharedValue(0);
  const autoPlayTimer = React.useRef<NodeJS.Timeout>();

  const totalWidth = itemWidth + spacing;
  const maxTranslate = -(data.length - 1) * totalWidth;

  const handleIndexChange = useCallback(
    (index: number) => {
      if (onIndexChange) {
        onIndexChange(index);
      }
    },
    [onIndexChange]
  );

  const snapToIndex = (index: number) => {
    'worklet';
    const clampedIndex = Math.max(0, Math.min(index, data.length - 1));
    const targetX = -clampedIndex * totalWidth;

    translateX.value = withSpring(targetX, springConfig);
    offsetX.value = targetX;
    currentIndex.value = clampedIndex;

    runOnJS(handleIndexChange)(clampedIndex);
  };

  const gesture = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
    })
    .onUpdate(event => {
      const newValue = offsetX.value + event.translationX;

      if (loop) {
        translateX.value = newValue;
      } else {
        // Clamp with resistance at edges
        if (newValue > 0) {
          translateX.value = newValue * 0.3; // Resistance at start
        } else if (newValue < maxTranslate) {
          translateX.value = maxTranslate + (newValue - maxTranslate) * 0.3; // Resistance at end
        } else {
          translateX.value = newValue;
        }
      }
    })
    .onEnd(event => {
      const velocity = event.velocityX;
      const currentPosition = translateX.value;

      if (snapToInterval) {
        // Calculate which index to snap to
        let targetIndex = Math.round(-currentPosition / totalWidth);

        // Adjust based on velocity
        if (Math.abs(velocity) > 500) {
          if (velocity > 0) {
            targetIndex = Math.floor(-currentPosition / totalWidth);
          } else {
            targetIndex = Math.ceil(-currentPosition / totalWidth);
          }
        }

        snapToIndex(targetIndex);
      } else {
        // Free scroll with momentum
        const decay = 0.998;
        const targetX = currentPosition + velocity * 0.5;
        const clampedX = Math.max(maxTranslate, Math.min(0, targetX));

        translateX.value = withSpring(clampedX, springConfig);
        offsetX.value = clampedX;
      }
    });

  // Auto-play functionality
  React.useEffect(() => {
    if (autoPlay && data.length > 1) {
      autoPlayTimer.current = setInterval(() => {
        const nextIndex = (currentIndex.value + 1) % data.length;
        snapToIndex(nextIndex);
      }, autoPlayInterval);

      return () => {
        if (autoPlayTimer.current) {
          clearInterval(autoPlayTimer.current);
        }
      };
    }
  }, [autoPlay, autoPlayInterval, data.length]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  // Calculate padding to center first item
  // const horizontalPadding = (SCREEN_WIDTH - itemWidth) / 2;

  return (
    <View style={[styles.container, containerStyle]}>
      <GestureDetector gesture={gesture}>
        <Animated.View
          style={[
            styles.carousel,
            // {
            //   paddingLeft: horizontalPadding,
            //   paddingRight: horizontalPadding,
            // },
            animatedStyle,
          ]}>
          {data.map((item, index) => {
            const animatedItemStyle = useAnimatedStyle(() => {
              const inputRange = [
                (index - 1) * totalWidth,
                index * totalWidth,
                (index + 1) * totalWidth,
              ];

              const scale = interpolate(
                -translateX.value,
                inputRange,
                [0.85, 1, 0.85],
                Extrapolate.CLAMP
              );

              const opacity = interpolate(
                -translateX.value,
                inputRange,
                [0.5, 1, 0.5],
                Extrapolate.CLAMP
              );

              return {
                transform: [{ scale }],
                opacity,
              };
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.item,
                  {
                    width: itemWidth,
                    height: itemHeight,
                    marginRight: spacing,
                  },
                  animatedItemStyle,
                ]}>
                {renderItem(item, index)}
              </Animated.View>
            );
          })}
        </Animated.View>
      </GestureDetector>

      {showIndicators && (
        <View style={styles.indicators}>
          {data.map((_, index) => {
            const animatedIndicatorStyle = useAnimatedStyle(() => {
              const isActive =
                Math.round(-translateX.value / totalWidth) === index;
              return {
                width: withTiming(isActive ? 24 : 8, { duration: 200 }),
                opacity: withTiming(isActive ? 1 : 0.4, { duration: 200 }),
              };
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.indicator,
                  indicatorStyle,
                  animatedIndicatorStyle,
                ]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  carousel: {
    flexDirection: 'row',
  },
  item: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6366f1',
  },
});
