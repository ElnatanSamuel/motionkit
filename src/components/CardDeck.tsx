import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type { CardDeckProps } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const ROTATION_ANGLE = 60;

/**
 * CardDeck - Tinder-style swipeable card stack
 * 
 * @example
 * ```tsx
 * <CardDeck
 *   data={cards}
 *   renderCard={(item) => <Card {...item} />}
 *   onSwipeLeft={(item) => console.log('Rejected', item)}
 *   onSwipeRight={(item) => console.log('Liked', item)}
 * />
 * ```
 */
export const CardDeck: React.FC<CardDeckProps> = ({
  data,
  renderCard,
  onSwipeLeft,
  onSwipeRight,
  onSwipeTop,
  swipeThreshold = SWIPE_THRESHOLD,
  rotationMultiplier = 0.1,
  scaleMultiplier = 0.05,
  stackSize = 3,
  cardStyle,
  containerStyle,
  enterAnimation = { type: 'spring' },
  exitAnimation = { type: 'spring' },
  dragBoundaries,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const handleSwipeLeft = useCallback((item: any, index: number) => {
    if (onSwipeLeft) {
      onSwipeLeft(item, index);
    }
  }, [onSwipeLeft]);

  const handleSwipeRight = useCallback((item: any, index: number) => {
    if (onSwipeRight) {
      onSwipeRight(item, index);
    }
  }, [onSwipeRight]);

  const handleSwipeTop = useCallback((item: any, index: number) => {
    if (onSwipeTop) {
      onSwipeTop(item, index);
    }
  }, [onSwipeTop]);

  const moveToNextCard = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const gesture = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      let newX = offsetX.value + event.translationX;
      let newY = offsetY.value + event.translationY;
      
      // Apply drag boundaries if specified
      if (dragBoundaries) {
        if (dragBoundaries.maxX !== undefined) {
          newX = Math.max(-dragBoundaries.maxX, Math.min(dragBoundaries.maxX, newX));
        }
        if (dragBoundaries.maxY !== undefined) {
          newY = Math.max(-dragBoundaries.maxY, Math.min(dragBoundaries.maxY, newY));
        }
      }
      
      translateX.value = newX;
      translateY.value = newY;
    })
    .onEnd((event) => {
      const item = data[currentIndex];
      
      // Check for swipe top (super like)
      if (translateY.value < -swipeThreshold && onSwipeTop) {
        translateY.value = withTiming(-SCREEN_HEIGHT, { duration: 300 });
        runOnJS(handleSwipeTop)(item, currentIndex);
        runOnJS(moveToNextCard)();
        return;
      }
      
      // Check for swipe right (like)
      if (translateX.value > swipeThreshold) {
        translateX.value = withSpring(SCREEN_WIDTH + 100, exitAnimation.springConfig);
        runOnJS(handleSwipeRight)(item, currentIndex);
        runOnJS(moveToNextCard)();
        return;
      }
      
      // Check for swipe left (reject)
      if (translateX.value < -swipeThreshold) {
        translateX.value = withSpring(-SCREEN_WIDTH - 100, exitAnimation.springConfig);
        runOnJS(handleSwipeLeft)(item, currentIndex);
        runOnJS(moveToNextCard)();
        return;
      }
      
      // Snap back to center
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      offsetX.value = 0;
      offsetY.value = 0;
    });

  const renderCardAtIndex = (index: number) => {
    if (index >= data.length) return null;

    const isTopCard = index === currentIndex;
    const stackPosition = index - currentIndex;

    if (stackPosition >= stackSize) return null;

    const cardAnimatedStyle = useAnimatedStyle(() => {
      if (!isTopCard) {
        // Stack cards behind
        const scale = 1 - stackPosition * scaleMultiplier;
        const translateYOffset = stackPosition * 10;
        
        return {
          transform: [
            { scale },
            { translateY: translateYOffset },
          ],
          zIndex: -stackPosition,
          opacity: stackPosition < stackSize ? 1 : 0,
        };
      }

      // Top card animations
      const rotation = interpolate(
        translateX.value,
        [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
        [-ROTATION_ANGLE, 0, ROTATION_ANGLE]
      );

      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
          { rotate: `${rotation * rotationMultiplier}deg` },
        ],
        zIndex: 1000,
      };
    });

    return (
      <Animated.View
        key={`card-${index}`}
        style={[
          styles.card,
          cardStyle,
          cardAnimatedStyle,
          !isTopCard && styles.stackedCard,
        ]}
      >
        {renderCard(data[index], index)}
      </Animated.View>
    );
  };

  if (currentIndex >= data.length) {
    return (
      <View style={[styles.container, containerStyle]}>
        <View style={styles.emptyState}>
          {/* Empty state - can be customized */}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Render stacked cards in reverse order */}
      {Array.from({ length: stackSize }, (_, i) => currentIndex + stackSize - 1 - i)
        .filter(index => index >= currentIndex && index < data.length)
        .map(index => renderCardAtIndex(index))}
      
      {/* Top card with gesture */}
      <GestureDetector gesture={gesture}>
        {renderCardAtIndex(currentIndex)}
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_HEIGHT * 0.7,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  stackedCard: {
    pointerEvents: 'none',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
