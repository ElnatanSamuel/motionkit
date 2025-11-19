import React from 'react';
import { View, StyleSheet, ViewStyle, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface ZoomPanViewProps {
  children: React.ReactNode;
  minZoom?: number;
  maxZoom?: number;
  initialZoom?: number;
  doubleTapZoom?: number;
  springConfig?: { damping: number; stiffness: number };
  containerStyle?: ViewStyle;
  onZoomChange?: (zoom: number) => void;
}

/**
 * ZoomPanView - Pinch-to-zoom and pan (for images or maps)
 * 
 * Perfect for image viewers, maps, diagrams, PDFs.
 * 
 * @example
 * ```tsx
 * <ZoomPanView
 *   minZoom={1}
 *   maxZoom={5}
 *   doubleTapZoom={2}
 * >
 *   <Image source={photo} style={styles.image} />
 * </ZoomPanView>
 * ```
 */
export const ZoomPanView: React.FC<ZoomPanViewProps> = ({
  children,
  minZoom = 1,
  maxZoom = 5,
  initialZoom = 1,
  doubleTapZoom = 2,
  springConfig = { damping: 15, stiffness: 200 },
  containerStyle,
  onZoomChange,
}) => {
  const scale = useSharedValue(initialZoom);
  const savedScale = useSharedValue(initialZoom);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);
  const focalX = useSharedValue(0);
  const focalY = useSharedValue(0);

  const pinch = Gesture.Pinch()
    .onStart((event) => {
      focalX.value = event.focalX;
      focalY.value = event.focalY;
    })
    .onUpdate((event) => {
      const newScale = savedScale.value * event.scale;
      scale.value = Math.min(Math.max(newScale, minZoom), maxZoom);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      
      // Reset if zoomed out too much
      if (scale.value < minZoom + 0.1) {
        scale.value = withSpring(minZoom, springConfig);
        translateX.value = withSpring(0, springConfig);
        translateY.value = withSpring(0, springConfig);
        savedScale.value = minZoom;
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      }
    });

  const pan = Gesture.Pan()
    .enabled(scale.value > minZoom)
    .onUpdate((event) => {
      translateX.value = savedTranslateX.value + event.translationX;
      translateY.value = savedTranslateY.value + event.translationY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd((event) => {
      if (scale.value > minZoom) {
        // Zoom out
        scale.value = withSpring(minZoom, springConfig);
        translateX.value = withSpring(0, springConfig);
        translateY.value = withSpring(0, springConfig);
        savedScale.value = minZoom;
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      } else {
        // Zoom in to tap location
        const targetScale = doubleTapZoom;
        scale.value = withSpring(targetScale, springConfig);
        
        // Calculate translation to center on tap point
        const centerX = SCREEN_WIDTH / 2;
        const centerY = SCREEN_HEIGHT / 2;
        const offsetX = (centerX - event.x) * (targetScale - 1);
        const offsetY = (centerY - event.y) * (targetScale - 1);
        
        translateX.value = withSpring(offsetX, springConfig);
        translateY.value = withSpring(offsetY, springConfig);
        
        savedScale.value = targetScale;
        savedTranslateX.value = offsetX;
        savedTranslateY.value = offsetY;
      }
    });

  const composed = Gesture.Simultaneous(
    Gesture.Race(doubleTap, pinch),
    pan
  );

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  return (
    <View style={[styles.container, containerStyle]}>
      <GestureDetector gesture={composed}>
        <Animated.View style={[styles.content, animatedStyle]}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
});
