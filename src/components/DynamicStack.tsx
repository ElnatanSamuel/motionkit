import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface DynamicStackProps<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  onSwipe?: (item: T, direction: 'left' | 'right') => void;
  onReorder?: (data: T[]) => void;
  stackOffset?: number;
  stackScale?: number;
  visibleCards?: number;
  springConfig?: { damping: number; stiffness: number };
  containerStyle?: ViewStyle;
}

/**
 * DynamicStack - Layered stack (like card decks) that auto-reorders with drag
 * 
 * Perfect for Tinder-style cards, decision making, prioritization.
 * 
 * @example
 * ```tsx
 * <DynamicStack
 *   data={cards}
 *   renderItem={(card) => <Card {...card} />}
 *   onSwipe={(card, direction) => handleSwipe(card, direction)}
 *   stackOffset={10}
 *   visibleCards={3}
 * />
 * ```
 */
export function DynamicStack<T>({
  data,
  renderItem,
  onSwipe,
  onReorder,
  stackOffset = 10,
  stackScale = 0.95,
  visibleCards = 3,
  springConfig = { damping: 20, stiffness: 300 },
  containerStyle,
}: DynamicStackProps<T>) {
  const [cards, setCards] = React.useState(data);

  React.useEffect(() => {
    setCards(data);
  }, [data]);

  const handleSwipe = (index: number, direction: 'left' | 'right') => {
    const swipedCard = cards[index];
    const newCards = cards.filter((_, i) => i !== index);
    
    setCards(newCards);
    
    if (onSwipe) {
      onSwipe(swipedCard, direction);
    }
    
    if (onReorder) {
      onReorder(newCards);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {cards.slice(0, visibleCards).reverse().map((item, reverseIndex) => {
        const index = cards.slice(0, visibleCards).length - 1 - reverseIndex;
        
        return (
          <StackCard
            key={index}
            item={item}
            index={index}
            stackOffset={stackOffset}
            stackScale={stackScale}
            springConfig={springConfig}
            onSwipe={(direction) => handleSwipe(index, direction)}
          >
            {renderItem(item, index)}
          </StackCard>
        );
      })}
    </View>
  );
}

interface StackCardProps<T> {
  item: T;
  index: number;
  stackOffset: number;
  stackScale: number;
  springConfig: { damping: number; stiffness: number };
  onSwipe: (direction: 'left' | 'right') => void;
  children: React.ReactNode;
}

function StackCard<T>({
  item,
  index,
  stackOffset,
  stackScale,
  springConfig,
  onSwipe,
  children,
}: StackCardProps<T>) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(0);

  const pan = Gesture.Pan()
    .enabled(index === 0)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      rotation.value = event.translationX / 20;
    })
    .onEnd((event) => {
      const velocity = event.velocityX;
      const shouldSwipe = Math.abs(velocity) > 500 || Math.abs(translateX.value) > SCREEN_WIDTH * 0.4;
      
      if (shouldSwipe) {
        const direction = translateX.value > 0 ? 'right' : 'left';
        const targetX = direction === 'right' ? SCREEN_WIDTH : -SCREEN_WIDTH;
        
        translateX.value = withSpring(targetX, springConfig, () => {
          runOnJS(onSwipe)(direction);
        });
      } else {
        translateX.value = withSpring(0, springConfig);
        translateY.value = withSpring(0, springConfig);
        rotation.value = withSpring(0, springConfig);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const scale = index === 0 ? 1 : Math.pow(stackScale, index);
    const offsetY = index * stackOffset;
    
    const opacity = interpolate(
      Math.abs(translateX.value),
      [0, SCREEN_WIDTH],
      [1, 0],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { translateX: index === 0 ? translateX.value : 0 },
        { translateY: index === 0 ? translateY.value : offsetY },
        { rotate: `${index === 0 ? rotation.value : 0}deg` },
        { scale },
      ],
      opacity: index === 0 ? opacity : 1,
      zIndex: -index,
    };
  });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, animatedStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.9,
    height: 400,
  },
});
