import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle, Modal, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'left' | 'right';
  width?: number;
  springConfig?: { damping: number; stiffness: number };
  backdropOpacity?: number;
  swipeToClose?: boolean;
  containerStyle?: ViewStyle;
}

/**
 * SideDrawer - Fully interactive drawer with friction + velocity control
 * 
 * Perfect for navigation menus, filters, settings panels.
 * 
 * @example
 * ```tsx
 * <SideDrawer
 *   isOpen={isMenuOpen}
 *   onClose={() => setIsMenuOpen(false)}
 *   side="left"
 *   width={280}
 *   swipeToClose
 * >
 *   <NavigationMenu />
 * </SideDrawer>
 * ```
 */
export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  children,
  side = 'left',
  width = 280,
  springConfig = { damping: 20, stiffness: 300 },
  backdropOpacity = 0.5,
  swipeToClose = true,
  containerStyle,
}) => {
  const translateX = useSharedValue(side === 'left' ? -width : width);
  const backdropAlpha = useSharedValue(0);

  React.useEffect(() => {
    if (isOpen) {
      translateX.value = withSpring(0, springConfig);
      backdropAlpha.value = withTiming(backdropOpacity, { duration: 200 });
    } else {
      translateX.value = withSpring(side === 'left' ? -width : width, springConfig);
      backdropAlpha.value = withTiming(0, { duration: 200 });
    }
  }, [isOpen, side, width]);

  const handleClose = () => {
    onClose();
  };

  const pan = Gesture.Pan()
    .enabled(swipeToClose && isOpen)
    .onUpdate((event) => {
      const newTranslateX = event.translationX;
      
      if (side === 'left') {
        // Only allow dragging left (closing)
        if (newTranslateX < 0) {
          translateX.value = newTranslateX;
          backdropAlpha.value = backdropOpacity * (1 + newTranslateX / width);
        }
      } else {
        // Only allow dragging right (closing)
        if (newTranslateX > 0) {
          translateX.value = newTranslateX;
          backdropAlpha.value = backdropOpacity * (1 - newTranslateX / width);
        }
      }
    })
    .onEnd((event) => {
      const velocity = side === 'left' ? event.velocityX : -event.velocityX;
      const shouldClose = velocity < -500 || Math.abs(translateX.value) > width * 0.5;
      
      if (shouldClose) {
        runOnJS(handleClose)();
      } else {
        translateX.value = withSpring(0, springConfig);
        backdropAlpha.value = withTiming(backdropOpacity, { duration: 200 });
      }
    });

  const drawerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: backdropAlpha.value,
    };
  });

  if (!isOpen && backdropAlpha.value === 0) {
    return null;
  }

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        {/* Backdrop */}
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={handleClose}
        >
          <Animated.View
            style={[
              styles.backdrop,
              backdropAnimatedStyle,
            ]}
          />
        </TouchableOpacity>

        {/* Drawer */}
        <GestureDetector gesture={pan}>
          <Animated.View
            style={[
              styles.drawer,
              {
                width,
                [side]: 0,
              },
              containerStyle,
              drawerAnimatedStyle,
            ]}
          >
            {children}
          </Animated.View>
        </GestureDetector>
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
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
