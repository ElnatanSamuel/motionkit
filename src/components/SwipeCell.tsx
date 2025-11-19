import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type { SwipeCellProps, SwipeAction } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DEFAULT_THRESHOLD = 0.4;

/**
 * SwipeCell - Gmail-style swipe to reveal actions
 * 
 * @example
 * ```tsx
 * <SwipeCell
 *   leftActions={[{ text: 'Archive', backgroundColor: '#4CAF50', onPress: () => {} }]}
 *   rightActions={[{ text: 'Delete', backgroundColor: '#F44336', onPress: () => {} }]}
 * >
 *   <View><Text>Swipe me</Text></View>
 * </SwipeCell>
 * ```
 */
export const SwipeCell: React.FC<SwipeCellProps> = ({
  children,
  leftActions = [],
  rightActions = [],
  threshold = DEFAULT_THRESHOLD,
  springConfig = { damping: 20, stiffness: 200 },
  enabled = true,
  onSwipeLeft,
  onSwipeRight,
  style,
}) => {
  const translateX = useSharedValue(0);
  const offsetX = useSharedValue(0);

  const leftActionsWidth = leftActions.reduce((sum, action) => sum + (action.width || 80), 0);
  const rightActionsWidth = rightActions.reduce((sum, action) => sum + (action.width || 80), 0);

  const handleSwipeLeft = useCallback(() => {
    if (onSwipeLeft) {
      onSwipeLeft();
    }
  }, [onSwipeLeft]);

  const handleSwipeRight = useCallback(() => {
    if (onSwipeRight) {
      onSwipeRight();
    }
  }, [onSwipeRight]);

  const gesture = Gesture.Pan()
    .enabled(enabled)
    .onStart(() => {
      offsetX.value = translateX.value;
    })
    .onUpdate((event) => {
      const newValue = offsetX.value + event.translationX;
      
      // Limit swipe distance based on available actions
      if (newValue > 0 && leftActions.length > 0) {
        translateX.value = Math.min(newValue, leftActionsWidth);
      } else if (newValue < 0 && rightActions.length > 0) {
        translateX.value = Math.max(newValue, -rightActionsWidth);
      } else if ((newValue > 0 && leftActions.length === 0) || (newValue < 0 && rightActions.length === 0)) {
        translateX.value = 0;
      }
    })
    .onEnd((event) => {
      // Check if swiped past half of the actions width OR past screen threshold
      const swipeThreshold = SCREEN_WIDTH * threshold;
      
      if (translateX.value > 0 && leftActions.length > 0) {
        // Swiping right - check if past half the actions width or threshold
        if (translateX.value > leftActionsWidth / 2 || translateX.value > swipeThreshold) {
          translateX.value = withSpring(leftActionsWidth, springConfig);
          if (onSwipeRight) {
            runOnJS(handleSwipeRight)();
          }
        } else {
          translateX.value = withSpring(0, springConfig);
        }
      } else if (translateX.value < 0 && rightActions.length > 0) {
        // Swiping left - check if past half the actions width or threshold
        if (Math.abs(translateX.value) > rightActionsWidth / 2 || Math.abs(translateX.value) > swipeThreshold) {
          translateX.value = withSpring(-rightActionsWidth, springConfig);
          if (onSwipeLeft) {
            runOnJS(handleSwipeLeft)();
          }
        } else {
          translateX.value = withSpring(0, springConfig);
        }
      } else {
        // No actions or invalid swipe - snap back
        translateX.value = withSpring(0, springConfig);
      }
      
      offsetX.value = translateX.value;
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const renderActions = (actions: SwipeAction[], side: 'left' | 'right') => {
    if (actions.length === 0) return null;

    return (
      <View style={[styles.actionsContainer, side === 'left' ? styles.leftActions : styles.rightActions]}>
        {actions.map((action, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.action,
              { backgroundColor: action.backgroundColor, width: action.width || 80 },
            ]}
            onPress={() => {
              action.onPress();
              translateX.value = withSpring(0, springConfig);
              offsetX.value = 0;
            }}
          >
            {action.icon}
            <Text style={[styles.actionText, { color: action.color || '#fff' }]}>
              {action.text}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {renderActions(leftActions, 'left')}
      {renderActions(rightActions, 'right')}
      
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.content, animatedStyle]}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    backgroundColor: '#fff',
  },
  actionsContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  leftActions: {
    left: 0,
  },
  rightActions: {
    right: 0,
  },
  action: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
});
