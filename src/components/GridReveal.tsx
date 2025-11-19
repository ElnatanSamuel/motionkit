import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface GridRevealProps {
  data: any[];
  renderItem: (item: any, index: number) => React.ReactNode;
  columns?: number;
  spacing?: number;
  onItemPress?: (item: any, index: number) => void;
  staggerDelay?: number;
  animationType?: 'fade' | 'scale' | 'slide';
  containerStyle?: ViewStyle;
}

/**
 * GridReveal - Animated grid transition (gallery → full view)
 * 
 * Perfect for photo galleries, product grids, portfolio layouts.
 * 
 * @example
 * ```tsx
 * <GridReveal
 *   data={photos}
 *   renderItem={(photo) => <Image source={photo.uri} />}
 *   columns={3}
 *   staggerDelay={50}
 *   animationType="scale"
 *   onItemPress={(photo) => openLightbox(photo)}
 * />
 * ```
 */
export const GridReveal: React.FC<GridRevealProps> = ({
  data,
  renderItem,
  columns = 3,
  spacing = 8,
  onItemPress,
  staggerDelay = 50,
  animationType = 'scale',
  containerStyle,
}) => {
  const itemWidth = (SCREEN_WIDTH - spacing * (columns + 1)) / columns;

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.grid}>
        {data.map((item, index) => (
          <GridItem
            key={index}
            item={item}
            index={index}
            itemWidth={itemWidth}
            spacing={spacing}
            staggerDelay={staggerDelay}
            animationType={animationType}
            onPress={() => onItemPress?.(item, index)}
          >
            {renderItem(item, index)}
          </GridItem>
        ))}
      </View>
    </View>
  );
};

interface GridItemProps {
  item: any;
  index: number;
  itemWidth: number;
  spacing: number;
  staggerDelay: number;
  animationType: 'fade' | 'scale' | 'slide';
  onPress?: () => void;
  children: React.ReactNode;
}

const GridItem: React.FC<GridItemProps> = ({
  item,
  index,
  itemWidth,
  spacing,
  staggerDelay,
  animationType,
  onPress,
  children,
}) => {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);
  const translateY = useSharedValue(20);

  React.useEffect(() => {
    const delay = index * staggerDelay;

    if (animationType === 'fade') {
      opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
    } else if (animationType === 'scale') {
      opacity.value = withDelay(delay, withTiming(1, { duration: 300 }));
      scale.value = withDelay(delay, withSpring(1, { damping: 15, stiffness: 200 }));
    } else if (animationType === 'slide') {
      opacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
      translateY.value = withDelay(delay, withSpring(0, { damping: 20, stiffness: 300 }));
    }
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => {
    const baseStyle = { opacity: opacity.value };

    if (animationType === 'scale') {
      return {
        ...baseStyle,
        transform: [{ scale: scale.value }],
      };
    } else if (animationType === 'slide') {
      return {
        ...baseStyle,
        transform: [{ translateY: translateY.value }],
      };
    }

    return baseStyle;
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        styles.gridItem,
        {
          width: itemWidth,
          height: itemWidth,
          margin: spacing / 2,
        },
      ]}
    >
      <Animated.View style={[styles.itemContent, animatedStyle]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 4,
  },
  gridItem: {
    overflow: 'hidden',
  },
  itemContent: {
    flex: 1,
  },
});
