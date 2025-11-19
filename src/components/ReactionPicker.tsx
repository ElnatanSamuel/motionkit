import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

export interface Reaction {
  emoji: string;
  label: string;
  value: string;
}

export interface ReactionPickerProps {
  reactions?: Reaction[];
  onReact?: (reaction: Reaction) => void;
  trigger: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  spacing?: number;
  size?: number;
  containerStyle?: ViewStyle;
}

const DEFAULT_REACTIONS: Reaction[] = [
  { emoji: '❤️', label: 'Love', value: 'love' },
  { emoji: '😂', label: 'Haha', value: 'haha' },
  { emoji: '😮', label: 'Wow', value: 'wow' },
  { emoji: '😢', label: 'Sad', value: 'sad' },
  { emoji: '😡', label: 'Angry', value: 'angry' },
];

/**
 * ReactionPicker - Emoji picker with animated reaction bubbles
 * 
 * Perfect for social media reactions, feedback, quick responses.
 * 
 * @example
 * ```tsx
 * <ReactionPicker
 *   reactions={[
 *     { emoji: '❤️', label: 'Love', value: 'love' },
 *     { emoji: '😂', label: 'Haha', value: 'haha' },
 *   ]}
 *   onReact={(reaction) => addReaction(reaction)}
 *   trigger={<LikeButton />}
 *   direction="up"
 * />
 * ```
 */
export const ReactionPicker: React.FC<ReactionPickerProps> = ({
  reactions = DEFAULT_REACTIONS,
  onReact,
  trigger,
  direction = 'up',
  spacing = 8,
  size = 40,
  containerStyle,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleReaction = (reaction: Reaction) => {
    setIsOpen(false);
    if (onReact) {
      onReact(reaction);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
        {trigger}
      </TouchableOpacity>

      {isOpen && (
        <View style={[styles.reactionsContainer, getDirectionStyle(direction)]}>
          {reactions.map((reaction, index) => (
            <ReactionBubble
              key={reaction.value}
              reaction={reaction}
              index={index}
              onPress={() => handleReaction(reaction)}
              size={size}
              spacing={spacing}
              direction={direction}
            />
          ))}
        </View>
      )}
    </View>
  );
};

interface ReactionBubbleProps {
  reaction: Reaction;
  index: number;
  onPress: () => void;
  size: number;
  spacing: number;
  direction: 'up' | 'down' | 'left' | 'right';
}

const ReactionBubble: React.FC<ReactionBubbleProps> = ({
  reaction,
  index,
  onPress,
  size,
  spacing,
  direction,
}) => {
  const scale = useSharedValue(0);
  const translateY = useSharedValue(direction === 'up' ? 20 : direction === 'down' ? -20 : 0);
  const translateX = useSharedValue(direction === 'left' ? 20 : direction === 'right' ? -20 : 0);

  React.useEffect(() => {
    scale.value = withDelay(
      index * 50,
      withSpring(1, { damping: 12, stiffness: 300 })
    );
    translateY.value = withDelay(
      index * 50,
      withSpring(0, { damping: 15, stiffness: 200 })
    );
    translateX.value = withDelay(
      index * 50,
      withSpring(0, { damping: 15, stiffness: 200 })
    );
  }, []);

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(1.3, { damping: 10, stiffness: 400 }),
      withSpring(0, { damping: 10, stiffness: 300 })
    );
    setTimeout(onPress, 200);
  };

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
    <TouchableOpacity onPress={handlePress}>
      <Animated.View
        style={[
          styles.reactionBubble,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
          animatedStyle,
        ]}
      >
        <Text style={{ fontSize: size * 0.6 }}>{reaction.emoji}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const getDirectionStyle = (direction: 'up' | 'down' | 'left' | 'right'): ViewStyle => {
  switch (direction) {
    case 'up':
      return { bottom: '100%', flexDirection: 'row', marginBottom: 8 };
    case 'down':
      return { top: '100%', flexDirection: 'row', marginTop: 8 };
    case 'left':
      return { right: '100%', flexDirection: 'column', marginRight: 8 };
    case 'right':
      return { left: '100%', flexDirection: 'column', marginLeft: 8 };
  }
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  reactionsContainer: {
    position: 'absolute',
    gap: 8,
    zIndex: 1000,
  },
  reactionBubble: {
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
