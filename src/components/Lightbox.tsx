import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Image, ImageSourcePropType } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  source: ImageSourcePropType;
  minZoom?: number;
  maxZoom?: number;
  doubleTapZoom?: number;
  springConfig?: { damping: number; stiffness: number };
}

/**
 * Lightbox - Pinch-to-zoom image preview with background fade
 * 
 * Perfect for image galleries, photo viewers, product images.
 * 
 * @example
 * ```tsx
 * <Lightbox
 *   isOpen={isLightboxOpen}
 *   onClose={() => setIsLightboxOpen(false)}
 *   source={{ uri: imageUrl }}
 *   maxZoom={5}
 * />
 * ```
 */
export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  onClose,
  source,
  minZoom = 1,
  maxZoom = 5,
  doubleTapZoom = 2,
  springConfig = { damping: 15, stiffness: 200 },
}) => {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (isOpen) {
      backdropOpacity.value = withTiming(1, { duration: 200 });
    } else {
      backdropOpacity.value = withTiming(0, { duration: 200 });
      // Reset zoom
      scale.value = 1;
      savedScale.value = 1;
      translateX.value = 0;
      translateY.value = 0;
      savedTranslateX.value = 0;
      savedTranslateY.value = 0;
    }
  }, [isOpen]);

  const pinch = Gesture.Pinch()
    .onUpdate((event) => {
      const newScale = savedScale.value * event.scale;
      scale.value = Math.min(Math.max(newScale, minZoom), maxZoom);
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      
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
    .onEnd(() => {
      if (scale.value > minZoom) {
        scale.value = withSpring(minZoom, springConfig);
        translateX.value = withSpring(0, springConfig);
        translateY.value = withSpring(0, springConfig);
        savedScale.value = minZoom;
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      } else {
        scale.value = withSpring(doubleTapZoom, springConfig);
        savedScale.value = doubleTapZoom;
      }
    });

  const composed = Gesture.Simultaneous(
    Gesture.Race(doubleTap, pinch),
    pan
  );

  const imageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: backdropOpacity.value,
    };
  });

  if (!isOpen) {
    return null;
  }

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Backdrop */}
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={onClose}
        >
          <Animated.View
            style={[styles.backdrop, backdropAnimatedStyle]}
          />
        </TouchableOpacity>

        {/* Image */}
        <GestureDetector gesture={composed}>
          <Animated.View style={styles.imageContainer}>
            <Animated.Image
              source={source}
              style={[styles.image, imageAnimatedStyle]}
              resizeMode="contain"
            />
          </Animated.View>
        </GestureDetector>

        {/* Close button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Animated.Text style={styles.closeText}>✕</Animated.Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
  },
});
