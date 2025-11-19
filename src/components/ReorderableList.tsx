import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  scrollTo,
  SharedValue,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export interface ReorderableListProps<T> {
  data: T[];
  renderItem: (item: T, index: number, isDragging: boolean) => React.ReactNode;
  onReorder?: (data: T[]) => void;
  itemHeight: number;
  keyExtractor: (item: T, index: number) => string;
  springConfig?: { damping: number; stiffness: number };
  containerStyle?: ViewStyle;
  dragHandleWidth?: number;
}

/**
 * ReorderableList - Drag-and-drop list with reordering and smooth transitions
 * 
 * Perfect for todo lists, priority lists, custom ordering.
 * 
 * @example
 * ```tsx
 * <ReorderableList
 *   data={tasks}
 *   renderItem={(task, index, isDragging) => (
 *     <TaskItem task={task} isDragging={isDragging} />
 *   )}
 *   onReorder={(newData) => setTasks(newData)}
 *   itemHeight={60}
 *   keyExtractor={(task) => task.id}
 * />
 * ```
 */
export function ReorderableList<T>({
  data,
  renderItem,
  onReorder,
  itemHeight,
  keyExtractor,
  springConfig = { damping: 20, stiffness: 300 },
  containerStyle,
  dragHandleWidth = 40,
}: ReorderableListProps<T>) {
  const [items, setItems] = React.useState(data);
  const positions = useSharedValue<Record<string, number>>({});
  const draggingKey = useSharedValue<string | null>(null);

  React.useEffect(() => {
    setItems(data);
    const newPositions: Record<string, number> = {};
    data.forEach((item, index) => {
      const key = keyExtractor(item, index);
      newPositions[key] = index * itemHeight;
    });
    positions.value = newPositions;
  }, [data]);

  const handleReorder = React.useCallback((newItems: T[]) => {
    setItems(newItems);
    if (onReorder) {
      onReorder(newItems);
    }
  }, [onReorder]);

  return (
    <View style={[styles.container, containerStyle]}>
      {items.map((item, index) => {
        const key = keyExtractor(item, index);
        
        return (
          <ReorderableItem
            key={key}
            itemKey={key}
            item={item}
            index={index}
            items={items}
            positions={positions}
            draggingKey={draggingKey}
            itemHeight={itemHeight}
            springConfig={springConfig}
            renderItem={renderItem}
            onReorder={handleReorder}
            keyExtractor={keyExtractor}
          />
        );
      })}
    </View>
  );
}

interface ReorderableItemProps<T> {
  itemKey: string;
  item: T;
  index: number;
  items: T[];
  positions: SharedValue<Record<string, number>>;
  draggingKey: SharedValue<string | null>;
  itemHeight: number;
  springConfig: { damping: number; stiffness: number };
  renderItem: (item: T, index: number, isDragging: boolean) => React.ReactNode;
  onReorder: (items: T[]) => void;
  keyExtractor: (item: T, index: number) => string;
}

function ReorderableItem<T>({
  itemKey,
  item,
  index,
  items,
  positions,
  draggingKey,
  itemHeight,
  springConfig,
  renderItem,
  onReorder,
  keyExtractor,
}: ReorderableItemProps<T>) {
  const translateY = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const isDragging = useSharedValue(false);
  const scale = useSharedValue(1);

  const reorderItems = (fromIndex: number, toIndex: number) => {
    'worklet';
    const newItems = [...items];
    const [movedItem] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, movedItem);
    
    // Update positions
    const newPositions: Record<string, number> = {};
    newItems.forEach((item, idx) => {
      const key = keyExtractor(item, idx);
      newPositions[key] = idx * itemHeight;
    });
    positions.value = newPositions;
    
    runOnJS(onReorder)(newItems);
  };

  const longPress = Gesture.LongPress()
    .minDuration(300)
    .onStart(() => {
      isDragging.value = true;
      draggingKey.value = itemKey;
      offsetY.value = positions.value[itemKey] || 0;
      scale.value = withSpring(1.05, springConfig);
    });

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      if (!isDragging.value) return;
      
      const newY = offsetY.value + event.translationY;
      translateY.value = newY;
      
      // Calculate new index
      const newIndex = Math.round(newY / itemHeight);
      const clampedIndex = Math.max(0, Math.min(newIndex, items.length - 1));
      
      if (clampedIndex !== index) {
        reorderItems(index, clampedIndex);
      }
    })
    .onEnd(() => {
      isDragging.value = false;
      draggingKey.value = null;
      scale.value = withSpring(1, springConfig);
      
      // Snap to position
      const targetY = positions.value[itemKey] || 0;
      translateY.value = withSpring(targetY, springConfig);
      offsetY.value = targetY;
    });

  const composed = Gesture.Simultaneous(longPress, pan);

  const animatedStyle = useAnimatedStyle(() => {
    const baseY = positions.value[itemKey] || 0;
    const finalY = isDragging.value ? translateY.value : baseY;
    
    return {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: itemHeight,
      transform: [
        { translateY: withSpring(finalY, springConfig) },
        { scale: scale.value },
      ],
      zIndex: isDragging.value ? 1000 : 1,
      opacity: isDragging.value ? 0.9 : 1,
    };
  });

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={animatedStyle}>
        {renderItem(item, index, isDragging.value)}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
});
