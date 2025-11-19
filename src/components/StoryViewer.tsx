import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface Story {
  id: string;
  content: React.ReactNode;
  duration?: number;
}

export interface StoryViewerProps {
  stories: Story[];
  onComplete?: () => void;
  onStoryChange?: (index: number) => void;
  defaultDuration?: number;
  showProgress?: boolean;
  progressColor?: string;
  containerStyle?: ViewStyle;
}

/**
 * StoryViewer - Instagram/TikTok story layout with swipe navigation
 * 
 * Perfect for social media stories, onboarding, tutorials.
 * 
 * @example
 * ```tsx
 * <StoryViewer
 *   stories={[
 *     { id: '1', content: <StoryContent1 /> },
 *     { id: '2', content: <StoryContent2 /> },
 *   ]}
 *   onComplete={() => closeStories()}
 *   showProgress
 * />
 * ```
 */
export const StoryViewer: React.FC<StoryViewerProps> = ({
  stories,
  onComplete,
  onStoryChange,
  defaultDuration = 5000,
  showProgress = true,
  progressColor = '#fff',
  containerStyle,
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const progress = useSharedValue(0);
  const translateX = useSharedValue(0);
  const timerRef = React.useRef<NodeJS.Timeout>();

  const currentStory = stories[currentIndex];
  const duration = currentStory?.duration || defaultDuration;

  const startProgress = React.useCallback(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration,
      easing: Easing.linear,
    });
  }, [duration]);

  const goToNext = React.useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      if (onStoryChange) {
        onStoryChange(currentIndex + 1);
      }
    } else {
      if (onComplete) {
        onComplete();
      }
    }
  }, [currentIndex, stories.length, onComplete, onStoryChange]);

  const goToPrevious = React.useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      if (onStoryChange) {
        onStoryChange(currentIndex - 1);
      }
    }
  }, [currentIndex, onStoryChange]);

  React.useEffect(() => {
    if (!isPaused) {
      startProgress();
      
      timerRef.current = setTimeout(() => {
        goToNext();
      }, duration);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, isPaused, duration]);

  const handleTapLeft = () => {
    goToPrevious();
  };

  const handleTapRight = () => {
    goToNext();
  };

  const handleLongPress = () => {
    setIsPaused(true);
  };

  const handleLongPressEnd = () => {
    setIsPaused(false);
  };

  const swipe = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      const velocity = event.velocityX;
      const translation = event.translationX;
      
      if (Math.abs(velocity) > 500 || Math.abs(translation) > SCREEN_WIDTH * 0.3) {
        if (velocity > 0 || translation > 0) {
          // Swipe right - previous
          runOnJS(goToPrevious)();
        } else {
          // Swipe left - next
          runOnJS(goToNext)();
        }
      }
      
      translateX.value = withSpring(0, { damping: 20, stiffness: 300 });
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value * 100}%`,
    };
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Progress bars */}
      {showProgress && (
        <View style={styles.progressContainer}>
          {stories.map((story, index) => (
            <View key={story.id} style={styles.progressBarBackground}>
              {index === currentIndex ? (
                <Animated.View
                  style={[
                    styles.progressBar,
                    { backgroundColor: progressColor },
                    progressStyle,
                  ]}
                />
              ) : (
                <View
                  style={[
                    styles.progressBar,
                    {
                      backgroundColor: progressColor,
                      width: index < currentIndex ? '100%' : '0%',
                    },
                  ]}
                />
              )}
            </View>
          ))}
        </View>
      )}

      {/* Story content */}
      <GestureDetector gesture={swipe}>
        <Animated.View style={[styles.content, animatedStyle]}>
          {currentStory?.content}
        </Animated.View>
      </GestureDetector>

      {/* Tap zones */}
      <View style={styles.tapZones}>
        <TouchableOpacity
          style={styles.tapZoneLeft}
          onPress={handleTapLeft}
          onLongPress={handleLongPress}
          onPressOut={handleLongPressEnd}
          activeOpacity={1}
        />
        <TouchableOpacity
          style={styles.tapZoneRight}
          onPress={handleTapRight}
          onLongPress={handleLongPress}
          onPressOut={handleLongPressEnd}
          activeOpacity={1}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  progressContainer: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 8,
    gap: 4,
    zIndex: 10,
  },
  progressBarBackground: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 1.5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 1.5,
  },
  content: {
    flex: 1,
  },
  tapZones: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  tapZoneLeft: {
    flex: 1,
  },
  tapZoneRight: {
    flex: 1,
  },
});
