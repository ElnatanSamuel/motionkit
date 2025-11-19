import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDecay,
  withSpring,
  runOnJS,
  clamp,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface MomentumSliderProps {
  min?: number;
  max?: number;
  initialValue?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  width?: number;
  height?: number;
  trackColor?: string;
  thumbColor?: string;
  activeTrackColor?: string;
  showValue?: boolean;
  containerStyle?: ViewStyle;
}

/**
 * MomentumSlider - Slider that decelerates naturally based on flick speed
 * 
 * Perfect for volume controls, brightness, scrubbing, adjustments.
 * 
 * @example
 * ```tsx
 * <MomentumSlider
 *   min={0}
 *   max={100}
 *   initialValue={50}
 *   onValueChange={(value) => setVolume(value)}
 *   showValue
 * />
 * ```
 */
export const MomentumSlider: React.FC<MomentumSliderProps> = ({
  min = 0,
  max = 100,
  initialValue = 50,
  step = 1,
  onValueChange,
  width = 300,
  height = 40,
  trackColor = '#E0E0E0',
  thumbColor = '#6366f1',
  activeTrackColor = '#6366f1',
  showValue = false,
  containerStyle,
}) => {
  const thumbSize = height;
  const trackWidth = width - thumbSize;
  
  const position = useSharedValue(
    ((initialValue - min) / (max - min)) * trackWidth
  );

  const getValue = (pos: number) => {
    'worklet';
    const ratio = pos / trackWidth;
    const rawValue = min + ratio * (max - min);
    return Math.round(rawValue / step) * step;
  };

  const handleValueChange = (value: number) => {
    if (onValueChange) {
      onValueChange(value);
    }
  };

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      const newPosition = clamp(position.value + event.translationX, 0, trackWidth);
      position.value = newPosition;
      
      const value = getValue(newPosition);
      runOnJS(handleValueChange)(value);
    })
    .onEnd((event) => {
      // Apply momentum with decay
      position.value = withDecay({
        velocity: event.velocityX,
        clamp: [0, trackWidth],
        deceleration: 0.998,
      });
    });

  const thumbAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: position.value }],
    };
  });

  const activeTrackAnimatedStyle = useAnimatedStyle(() => {
    return {
      width: position.value + thumbSize / 2,
    };
  });

  const currentValue = getValue(position.value);

  return (
    <View style={[styles.container, { width, height }, containerStyle]}>
      {/* Track */}
      <View style={[styles.track, { backgroundColor: trackColor, height: 4 }]}>
        <Animated.View
          style={[
            styles.activeTrack,
            { backgroundColor: activeTrackColor, height: 4 },
            activeTrackAnimatedStyle,
          ]}
        />
      </View>

      {/* Thumb */}
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: thumbColor,
            },
            thumbAnimatedStyle,
          ]}
        >
          {showValue && (
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>{currentValue}</Text>
            </View>
          )}
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    borderRadius: 2,
    position: 'absolute',
    left: 0,
    right: 0,
  },
  activeTrack: {
    borderRadius: 2,
    position: 'absolute',
    left: 0,
  },
  thumb: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  valueContainer: {
    position: 'absolute',
    top: -30,
    backgroundColor: '#000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  valueText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
