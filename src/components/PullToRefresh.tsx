import React, { useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import type { PullToRefreshProps } from '../types';

const REFRESH_THRESHOLD = 80;

/**
 * PullToRefresh - Pull down to refresh pattern
 * 
 * @example
 * ```tsx
 * <PullToRefresh onRefresh={async () => { await fetchData(); }}>
 *   <ScrollView>
 *     {items.map(item => <Item key={item.id} {...item} />)}
 *   </ScrollView>
 * </PullToRefresh>
 * ```
 */
export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  children,
  onRefresh,
  refreshing = false,
  tintColor = '#6366f1',
  threshold = REFRESH_THRESHOLD,
}) => {
  const translateY = useSharedValue(0);
  const isRefreshing = useSharedValue(false);

  const handleRefresh = useCallback(async () => {
    if (onRefresh && !isRefreshing.value) {
      isRefreshing.value = true;
      await onRefresh();
      isRefreshing.value = false;
      translateY.value = withSpring(0);
    }
  }, [onRefresh]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      if (event.contentOffset.y < 0 && !isRefreshing.value) {
        translateY.value = Math.abs(event.contentOffset.y);
      }
    },
    onEndDrag: (event) => {
      if (translateY.value > threshold && !isRefreshing.value) {
        runOnJS(handleRefresh)();
      } else {
        translateY.value = withSpring(0);
      }
    },
  });

  const refreshContainerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [0, threshold],
      [0, 1],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY: translateY.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.refreshContainer, refreshContainerStyle]}>
        <ActivityIndicator color={tintColor} />
      </Animated.View>
      <Animated.ScrollView 
        onScroll={scrollHandler} 
        scrollEventThrottle={16}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  refreshContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});
