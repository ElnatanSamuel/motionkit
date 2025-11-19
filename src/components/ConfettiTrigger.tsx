import React from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Confetti {
  id: number;
  x: number;
  y: number;
  rotation: number;
  color: string;
  size: number;
  velocityX: number;
  velocityY: number;
}

export interface ConfettiTriggerProps {
  active?: boolean;
  count?: number;
  colors?: string[];
  duration?: number;
  origin?: { x: number; y: number };
  spread?: number;
  containerStyle?: ViewStyle;
}

/**
 * ConfettiTrigger - Physics-based confetti that reacts to success events
 * 
 * Perfect for celebrations, achievements, success states.
 * 
 * @example
 * ```tsx
 * <ConfettiTrigger
 *   active={showConfetti}
 *   count={50}
 *   colors={['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']}
 *   duration={3000}
 * />
 * ```
 */
export const ConfettiTrigger: React.FC<ConfettiTriggerProps> = ({
  active = false,
  count = 50,
  colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'],
  duration = 3000,
  origin = { x: SCREEN_WIDTH / 2, y: SCREEN_HEIGHT / 2 },
  spread = 360,
  containerStyle,
}) => {
  const [confetti, setConfetti] = React.useState<Confetti[]>([]);

  React.useEffect(() => {
    if (active) {
      const newConfetti: Confetti[] = [];
      
      for (let i = 0; i < count; i++) {
        const angle = (Math.random() * spread - spread / 2) * (Math.PI / 180);
        const velocity = 200 + Math.random() * 300;
        
        newConfetti.push({
          id: i,
          x: origin.x,
          y: origin.y,
          rotation: Math.random() * 360,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 8 + Math.random() * 8,
          velocityX: Math.cos(angle) * velocity,
          velocityY: Math.sin(angle) * velocity - 200, // Initial upward boost
        });
      }
      
      setConfetti(newConfetti);
      
      // Clear confetti after animation
      setTimeout(() => setConfetti([]), duration);
    }
  }, [active, count]);

  return (
    <View style={[styles.container, containerStyle]} pointerEvents="none">
      {confetti.map((piece) => (
        <ConfettiPiece
          key={piece.id}
          piece={piece}
          duration={duration}
        />
      ))}
    </View>
  );
};

interface ConfettiPieceProps {
  piece: Confetti;
  duration: number;
}

const ConfettiPiece: React.FC<ConfettiPieceProps> = ({ piece, duration }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(piece.rotation);
  const opacity = useSharedValue(1);

  React.useEffect(() => {
    // Horizontal movement
    translateX.value = withTiming(piece.velocityX * (duration / 1000), {
      duration,
      easing: Easing.out(Easing.quad),
    });

    // Vertical movement with gravity
    translateY.value = withTiming(
      piece.velocityY * (duration / 1000) + (500 * Math.pow(duration / 1000, 2)),
      {
        duration,
        easing: Easing.in(Easing.quad),
      }
    );

    // Rotation
    rotation.value = withTiming(piece.rotation + 720 + Math.random() * 360, {
      duration,
      easing: Easing.linear,
    });

    // Fade out
    opacity.value = withDelay(
      duration * 0.7,
      withTiming(0, { duration: duration * 0.3 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation.value}deg` },
      ],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        styles.confettiPiece,
        {
          left: piece.x,
          top: piece.y,
          width: piece.size,
          height: piece.size,
          backgroundColor: piece.color,
        },
        animatedStyle,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  confettiPiece: {
    position: 'absolute',
    borderRadius: 2,
  },
});
