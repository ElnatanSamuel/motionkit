import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

export interface LikeButtonProps {
  liked?: boolean;
  onPress?: (liked: boolean) => void;
  size?: number;
  likedColor?: string;
  unlikedColor?: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
  hapticFeedback?: boolean;
}

/**
 * LikeButton - Bursting heart animation on tap/press
 * 
 * Perfect for social apps, content engagement, favorites.
 * 
 * @example
 * ```tsx
 * <LikeButton
 *   liked={isLiked}
 *   onPress={(liked) => setIsLiked(liked)}
 *   size={32}
 *   likedColor="#FF2D55"
 * />
 * ```
 */
export const LikeButton: React.FC<LikeButtonProps> = ({
  liked = false,
  onPress,
  size = 32,
  likedColor = '#FF2D55',
  unlikedColor = '#8E8E93',
  icon,
  style,
  hapticFeedback = true,
}) => {
  const [isLiked, setIsLiked] = React.useState(liked);
  const scale = useSharedValue(1);
  const burstScale = useSharedValue(0);
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    setIsLiked(liked);
  }, [liked]);

  const handlePress = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);

    if (newLikedState) {
      // Like animation - burst effect
      scale.value = withSequence(
        withSpring(1.3, { damping: 8, stiffness: 400 }),
        withSpring(1, { damping: 10, stiffness: 300 })
      );
      
      burstScale.value = withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(0, { duration: 200 })
      );
      
      rotation.value = withSequence(
        withSpring(15, { damping: 10, stiffness: 300 }),
        withSpring(-15, { damping: 10, stiffness: 300 }),
        withSpring(0, { damping: 10, stiffness: 300 })
      );
    } else {
      // Unlike animation - simple scale down
      scale.value = withSequence(
        withSpring(0.8, { damping: 10, stiffness: 300 }),
        withSpring(1, { damping: 10, stiffness: 300 })
      );
    }

    if (onPress) {
      onPress(newLikedState);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  const burstStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      burstScale.value,
      [0, 0.5, 1],
      [0, 1, 0],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale: burstScale.value * 2 }],
      opacity,
    };
  });

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[styles.container, style]}
    >
      {/* Burst effect */}
      <Animated.View
        style={[
          styles.burst,
          {
            width: size * 2,
            height: size * 2,
            borderRadius: size,
            borderColor: likedColor,
          },
          burstStyle,
        ]}
      />

      {/* Heart icon */}
      <Animated.View style={animatedStyle}>
        {icon || (
          <Animated.Text
            style={[
              styles.heart,
              {
                fontSize: size,
                color: isLiked ? likedColor : unlikedColor,
              },
            ]}
          >
            {isLiked ? '❤️' : '🤍'}
          </Animated.Text>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  heart: {
    fontWeight: 'bold',
  },
  burst: {
    position: 'absolute',
    borderWidth: 2,
  },
});
