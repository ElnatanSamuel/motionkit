import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity, Modal } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface ContextMenuItem {
  label: string;
  icon?: string;
  onPress: () => void;
  destructive?: boolean;
}

export interface ContextMenuProps {
  children: React.ReactNode;
  items: ContextMenuItem[];
  longPressDuration?: number;
  menuStyle?: ViewStyle;
  itemStyle?: ViewStyle;
  labelStyle?: TextStyle;
  springConfig?: { damping: number; stiffness: number };
}

/**
 * ContextMenu - Press + hold opens a springy context menu
 * 
 * Perfect for contextual actions, quick options, shortcuts.
 * 
 * @example
 * ```tsx
 * <ContextMenu
 *   items={[
 *     { label: 'Edit', icon: '✏️', onPress: () => edit() },
 *     { label: 'Share', icon: '📤', onPress: () => share() },
 *     { label: 'Delete', icon: '🗑️', onPress: () => del(), destructive: true },
 *   ]}
 * >
 *   <Image source={photo} />
 * </ContextMenu>
 * ```
 */
export const ContextMenu: React.FC<ContextMenuProps> = ({
  children,
  items,
  longPressDuration = 500,
  menuStyle,
  itemStyle,
  labelStyle,
  springConfig = { damping: 15, stiffness: 300 },
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  const showMenu = React.useCallback((x: number, y: number) => {
    setPosition({ x, y });
    setIsVisible(true);
    scale.value = withSpring(1, springConfig);
    opacity.value = withTiming(1, { duration: 200 });
  }, [springConfig]);

  const hideMenu = React.useCallback(() => {
    scale.value = withSpring(0, springConfig);
    opacity.value = withTiming(0, { duration: 150 });
    setTimeout(() => setIsVisible(false), 150);
  }, [springConfig]);

  const handleItemPress = (onPress: () => void) => {
    hideMenu();
    setTimeout(() => onPress(), 200);
  };

  const longPress = Gesture.LongPress()
    .minDuration(longPressDuration)
    .onStart((event) => {
      runOnJS(showMenu)(event.x, event.y);
    });

  const menuAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <>
      <GestureDetector gesture={longPress}>
        <View>{children}</View>
      </GestureDetector>

      <Modal
        visible={isVisible}
        transparent
        animationType="none"
        onRequestClose={hideMenu}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={hideMenu}
        >
          <Animated.View
            style={[
              styles.menu,
              {
                top: position.y,
                left: position.x,
              },
              menuStyle,
              menuAnimatedStyle,
            ]}
          >
            {items.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.menuItem, itemStyle]}
                onPress={() => handleItemPress(item.onPress)}
              >
                {item.icon && (
                  <Text style={styles.icon}>{item.icon}</Text>
                )}
                <Text
                  style={[
                    styles.label,
                    item.destructive && styles.destructive,
                    labelStyle,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  menu: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  icon: {
    fontSize: 20,
    marginRight: 12,
  },
  label: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  destructive: {
    color: '#FF3B30',
  },
});
