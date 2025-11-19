import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Modal } from 'react-native';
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
import type { PhysicsBottomSheetProps } from '../types';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const HANDLE_HEIGHT = 20;

/**
 * PhysicsBottomSheet - Bottom sheet with drag, snap, and spring physics
 * 
 * @example
 * ```tsx
 * <PhysicsBottomSheet
 *   snapPoints={[100, 300, 600]}
 *   initialSnap={1}
 *   enableBackdrop
 * >
 *   <View><Text>Sheet content</Text></View>
 * </PhysicsBottomSheet>
 * ```
 */
export const PhysicsBottomSheet: React.FC<PhysicsBottomSheetProps> = ({
  children,
  isOpen,
  snapPoints,
  initialSnap = 0,
  springConfig = { damping: 20, stiffness: 300 },
  backdropOpacity = 0.5,
  enableBackdrop = true,
  onClose,
  onChange,
  style,
  handleStyle,
  backdropStyle,
  enablePanDownToClose = true,
  enterAnimation = { type: 'spring' },
  exitAnimation = { type: 'spring' },
  disableSpring = false,
  hideHandle = false,
  closeIcon,
  closeIconPosition = 'top-right',
  closeIconStyle,
  onCloseIconPress,
}) => {
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const offsetY = useSharedValue(0);
  const currentSnapIndex = useSharedValue(initialSnap);

  // Convert snap points to positions from bottom
  const snapPositions = snapPoints.map(point => SCREEN_HEIGHT - point);

  useEffect(() => {
    if (isOpen) {
      // Animate in
      const initialPosition = snapPositions[initialSnap];
      if (enterAnimation.type === 'spring') {
        translateY.value = withSpring(initialPosition, enterAnimation.springConfig || springConfig);
      } else {
        translateY.value = withTiming(initialPosition, enterAnimation.timingConfig);
      }
    } else {
      // Animate out
      translateY.value = withSpring(SCREEN_HEIGHT, springConfig);
    }
  }, [isOpen]);

  const findNearestSnapPoint = (value: number) => {
    'worklet';
    let nearest = snapPositions[0];
    let nearestIndex = 0;
    let minDistance = Math.abs(value - nearest);

    for (let i = 1; i < snapPositions.length; i++) {
      const distance = Math.abs(value - snapPositions[i]);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = snapPositions[i];
        nearestIndex = i;
      }
    }

    return { position: nearest, index: nearestIndex };
  };

  const handleChange = useCallback((index: number) => {
    if (onChange) {
      onChange(index);
    }
  }, [onChange]);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  const gesture = Gesture.Pan()
    .onStart(() => {
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      const newValue = offsetY.value + event.translationY;
      
      // Allow dragging down to close smoothly, but prevent dragging above highest snap point
      if (enablePanDownToClose) {
        translateY.value = Math.max(newValue, snapPositions[snapPositions.length - 1]);
      } else {
        // Clamp between lowest and highest snap points
        translateY.value = Math.max(
          Math.min(newValue, snapPositions[0]),
          snapPositions[snapPositions.length - 1]
        );
      }
    })
    .onEnd((event) => {
      // Check if should close (dragged down past lowest snap point with velocity)
      const shouldClose = enablePanDownToClose && (
        translateY.value > snapPositions[0] + 100 || 
        (translateY.value > snapPositions[0] && event.velocityY > 500)
      );
      
      if (shouldClose) {
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: 300 });
        runOnJS(handleClose)();
        return;
      }
      
      const { position, index } = findNearestSnapPoint(translateY.value);
      
      // Snap to nearest point
      if (disableSpring) {
        translateY.value = withTiming(position, { duration: 250 });
      } else {
        translateY.value = withSpring(position, springConfig);
      }
      currentSnapIndex.value = index;
      offsetY.value = position;
      
      runOnJS(handleChange)(index);
    });

  const sheetAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [snapPositions[snapPositions.length - 1], SCREEN_HEIGHT],
      [backdropOpacity, 0],
      Extrapolate.CLAMP
    );

    return {
      opacity,
    };
  });

  const handleBackdropPress = () => {
    if (exitAnimation.type === 'spring') {
      translateY.value = withSpring(SCREEN_HEIGHT, exitAnimation.springConfig || springConfig);
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, exitAnimation.timingConfig);
    }
    if (onClose) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <Modal transparent visible={isOpen} animationType="none">
      <View style={styles.modalContainer}>
        {/* Backdrop */}
        {enableBackdrop && (
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={handleBackdropPress}
          >
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                styles.backdrop,
                backdropStyle,
                backdropAnimatedStyle,
              ]}
            />
          </TouchableOpacity>
        )}

        {/* Bottom Sheet */}
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.sheet, style, sheetAnimatedStyle]}>
            {/* Handle */}
            {!hideHandle && (
              <View style={[styles.handleContainer, handleStyle]}>
                <View style={styles.handle} />
              </View>
            )}

            {/* Close Icon */}
            {closeIcon && (
              <TouchableOpacity
                style={[
                  styles.closeIconContainer,
                  closeIconPosition === 'top-left' ? styles.closeIconLeft : styles.closeIconRight,
                  closeIconStyle,
                ]}
                onPress={onCloseIconPress || handleBackdropPress}
              >
                {closeIcon}
              </TouchableOpacity>
            )}

            {/* Content */}
            <View style={styles.content}>
              {children}
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  backdrop: {
    backgroundColor: '#000',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: SCREEN_HEIGHT,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  handleContainer: {
    height: HANDLE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
  },
  closeIconContainer: {
    position: 'absolute',
    top: 16,
    zIndex: 10,
    padding: 8,
  },
  closeIconLeft: {
    left: 16,
  },
  closeIconRight: {
    right: 16,
  },
  content: {
    flex: 1,
  },
});
