import React from 'react';
import { View, Text, StyleSheet, Dimensions, ViewStyle, TextStyle, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const SCREEN_WIDTH = Dimensions.get('window').width;

export interface Tab {
  key: string;
  title: string;
  icon?: string;
}

export interface SnapTabsProps {
  tabs: Tab[];
  onTabChange?: (index: number, tab: Tab) => void;
  initialTab?: number;
  tabWidth?: number;
  springConfig?: { damping: number; stiffness: number };
  activeColor?: string;
  inactiveColor?: string;
  indicatorColor?: string;
  containerStyle?: ViewStyle;
  tabStyle?: ViewStyle;
  labelStyle?: TextStyle;
  showIndicator?: boolean;
}

/**
 * SnapTabs - Gesture-scrollable tab navigation with spring snapping
 * 
 * Perfect for category filters, navigation tabs, segmented controls.
 * 
 * @example
 * ```tsx
 * <SnapTabs
 *   tabs={[
 *     { key: 'all', title: 'All' },
 *     { key: 'photos', title: 'Photos', icon: '📷' },
 *     { key: 'videos', title: 'Videos', icon: '🎥' },
 *   ]}
 *   onTabChange={(index, tab) => setActiveTab(tab.key)}
 *   showIndicator
 * />
 * ```
 */
export const SnapTabs: React.FC<SnapTabsProps> = ({
  tabs,
  onTabChange,
  initialTab = 0,
  tabWidth = SCREEN_WIDTH / Math.min(tabs.length, 4),
  springConfig = { damping: 20, stiffness: 300 },
  activeColor = '#6366f1',
  inactiveColor = '#8E8E93',
  indicatorColor = '#6366f1',
  containerStyle,
  tabStyle,
  labelStyle,
  showIndicator = true,
}) => {
  const translateX = useSharedValue(-initialTab * tabWidth);
  const offsetX = useSharedValue(-initialTab * tabWidth);
  const currentIndex = useSharedValue(initialTab);

  const maxTranslate = -(tabs.length - 1) * tabWidth;

  const handleTabChange = React.useCallback((index: number) => {
    if (onTabChange) {
      onTabChange(index, tabs[index]);
    }
  }, [onTabChange, tabs]);

  const snapToIndex = (index: number) => {
    'worklet';
    const clampedIndex = Math.max(0, Math.min(index, tabs.length - 1));
    const targetX = -clampedIndex * tabWidth;
    
    translateX.value = withSpring(targetX, springConfig);
    offsetX.value = targetX;
    currentIndex.value = clampedIndex;
  };

  const handleTabPress = (index: number) => {
    snapToIndex(index);
    handleTabChange(index);
  };

  const pan = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
    })
    .onUpdate((event) => {
      const newValue = offsetX.value + event.translationX;
      
      // Clamp with resistance at edges
      if (newValue > 0) {
        translateX.value = newValue * 0.3;
      } else if (newValue < maxTranslate) {
        translateX.value = maxTranslate + (newValue - maxTranslate) * 0.3;
      } else {
        translateX.value = newValue;
      }
    })
    .onEnd((event) => {
      const velocity = event.velocityX;
      const currentPosition = translateX.value;
      
      let targetIndex = Math.round(-currentPosition / tabWidth);
      
      // Adjust based on velocity
      if (Math.abs(velocity) > 500) {
        if (velocity > 0) {
          targetIndex = Math.floor(-currentPosition / tabWidth);
        } else {
          targetIndex = Math.ceil(-currentPosition / tabWidth);
        }
      }
      
      snapToIndex(targetIndex);
      handleTabChange(targetIndex);
    });

  const animatedTabsStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: -translateX.value }],
    };
  });

  return (
    <View style={[styles.container, containerStyle]}>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.tabsContainer, animatedTabsStyle]}>
          {tabs.map((tab, index) => {
            const animatedLabelStyle = useAnimatedStyle(() => {
              const inputRange = [
                (index - 1) * tabWidth,
                index * tabWidth,
                (index + 1) * tabWidth,
              ];
              
              const scale = interpolate(
                -translateX.value,
                inputRange,
                [0.9, 1, 0.9],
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

            const isActive = Math.round(-translateX.value / tabWidth) === index;

            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => handleTabPress(index)}
                style={[styles.tab, { width: tabWidth }, tabStyle]}
                activeOpacity={0.7}
              >
                <Animated.View style={animatedLabelStyle}>
                  {tab.icon && (
                    <Text style={styles.icon}>{tab.icon}</Text>
                  )}
                  <Text
                    style={[
                      styles.label,
                      labelStyle,
                      { color: isActive ? activeColor : inactiveColor },
                    ]}
                  >
                    {tab.title}
                  </Text>
                </Animated.View>
              </TouchableOpacity>
            );
          })}
        </Animated.View>
      </GestureDetector>

      {showIndicator && (
        <Animated.View
          style={[
            styles.indicator,
            {
              width: tabWidth * 0.6,
              backgroundColor: indicatorColor,
            },
            indicatorStyle,
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    overflow: 'hidden',
    position: 'relative',
  },
  tabsContainer: {
    flexDirection: 'row',
    height: '100%',
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  icon: {
    fontSize: 20,
    marginBottom: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 3,
    borderRadius: 1.5,
  },
});
