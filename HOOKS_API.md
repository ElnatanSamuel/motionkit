# MotionKit Hooks API Reference

Complete API documentation for all MotionKit hooks.

## Core Hook Primitives

### useDrag(config?)

Handles drag gestures with velocity tracking and boundaries.

```tsx
import { useDrag } from 'motionkit';

const MyComponent = () => {
  const { gesture, animatedStyle, translateX, translateY, velocityX, velocityY, reset } = useDrag({
    boundaries: {
      left: -100,
      right: 100,
      top: -100,
      bottom: 100,
    },
    axis: 'both', // 'x' | 'y' | 'both'
    enabled: true,
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.box, animatedStyle]} />
    </GestureDetector>
  );
};
```

**Configuration:**
- `boundaries?: { left?, right?, top?, bottom? }` - Define movement boundaries
- `axis?: 'x' | 'y' | 'both'` - Constrain movement to specific axis (default: 'both')
- `enabled?: boolean` - Enable/disable the gesture (default: true)

**Returns:**
- `gesture: GestureHandler` - Pan gesture handler for GestureDetector
- `animatedStyle: AnimatedStyle` - Style object with transform translations
- `translateX: SharedValue<number>` - Current X position
- `translateY: SharedValue<number>` - Current Y position
- `velocityX: SharedValue<number>` - Current X velocity
- `velocityY: SharedValue<number>` - Current Y velocity
- `reset: () => void` - Reset to initial position with spring animation

---

### useSnap(config)

Snaps view to the nearest point after drag ends.

```tsx
import { useSnap } from 'motionkit';

const MyComponent = () => {
  const { gesture, animatedStyle, snapTo } = useSnap({
    points: [-150, 0, 150],
    axis: 'x',
    springConfig: {
      damping: 15,
      stiffness: 200,
    },
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.box, animatedStyle]} />
    </GestureDetector>
  );
};
```

**Configuration:**
- `points: number[]` - Array of snap points (required)
- `axis?: 'x' | 'y'` - Snap axis (default: 'x')
- `springConfig?: SpringConfig` - Spring animation configuration

**Returns:**
- `gesture: GestureHandler` - Pan gesture handler
- `animatedStyle: AnimatedStyle` - Style object with transform translations
- `translateX: SharedValue<number>` - Current X position
- `translateY: SharedValue<number>` - Current Y position
- `snapTo: (point: number) => void` - Programmatically snap to a specific point

---

### useFling(config?)

Adds inertia-based fling gestures with decay animation.

```tsx
import { useFling } from 'motionkit';

const MyComponent = () => {
  const { gesture, animatedStyle, reset } = useFling({
    velocity: 1.5,
    direction: 'horizontal',
    decay: 0.995,
    clamp: [-300, 300],
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.box, animatedStyle]} />
    </GestureDetector>
  );
};
```

**Configuration:**
- `velocity?: number` - Velocity multiplier (default: 1)
- `direction?: 'horizontal' | 'vertical' | 'both'` - Fling direction (default: 'both')
- `decay?: number` - Deceleration rate, closer to 1 = slower decay (default: 0.998)
- `clamp?: [number, number]` - Min and max boundaries for the animation

**Returns:**
- `gesture: GestureHandler` - Pan gesture handler
- `animatedStyle: AnimatedStyle` - Style object with transform translations
- `translateX: SharedValue<number>` - Current X position
- `translateY: SharedValue<number>` - Current Y position
- `reset: () => void` - Reset to initial position

---

### useSpring(config?)

Spring-based physics animations with customizable damping and stiffness.

```tsx
import { useSpring } from 'motionkit';

const MyComponent = () => {
  const { animatedStyle, value, animate, start, reset } = useSpring({
    from: 0,
    to: 1,
    damping: 10,
    stiffness: 100,
    mass: 1,
  });

  useEffect(() => {
    start(); // Animate from 'from' to 'to'
  }, []);

  return <Animated.View style={[styles.box, animatedStyle]} />;
};
```

**Configuration:**
- `from?: number` - Initial value (default: 0)
- `to?: number` - Target value (optional)
- `damping?: number` - Damping coefficient (default: 10)
- `stiffness?: number` - Spring stiffness (default: 100)
- `mass?: number` - Mass of the spring (default: 1)
- Additional `SpringConfig` properties

**Returns:**
- `animatedStyle: AnimatedStyle` - Style object with scale transform
- `value: SharedValue<number>` - Current animated value
- `animate: (toValue: number, config?: SpringConfig) => void` - Animate to a value
- `start: () => void` - Start animation to the 'to' value
- `reset: () => void` - Reset to the 'from' value

---

### useFadeIn(config?)

Simple opacity fade-in animation.

```tsx
import { useFadeIn } from 'motionkit';

const MyComponent = () => {
  const { animatedStyle, opacity, fadeIn, fadeOut, reset } = useFadeIn({
    duration: 500,
    delay: 200,
  });

  return <Animated.View style={[styles.box, animatedStyle]} />;
};
```

**Configuration:**
- `duration?: number` - Animation duration in ms (default: 300)
- `delay?: number` - Delay before animation starts (default: 0)
- `easing?: EasingFunction` - Easing function (optional)

**Returns:**
- `animatedStyle: AnimatedStyle` - Style object with opacity
- `opacity: SharedValue<number>` - Current opacity value
- `fadeIn: () => void` - Trigger fade in animation
- `fadeOut: () => void` - Trigger fade out animation
- `reset: () => void` - Reset opacity to 0

---

## Composing Hooks

All hooks are designed to be composable. You can combine multiple hooks in a single component:

### Example: Drag + FadeIn

```tsx
const MyComponent = () => {
  const drag = useDrag({ boundaries: { left: -100, right: 100 } });
  const fadeIn = useFadeIn({ duration: 500 });

  return (
    <GestureDetector gesture={drag.gesture}>
      <Animated.View style={[drag.animatedStyle, fadeIn.animatedStyle]}>
        <Text>Drag me!</Text>
      </Animated.View>
    </GestureDetector>
  );
};
```

### Example: Snap + Spring

```tsx
const MyComponent = () => {
  const snap = useSnap({ points: [-100, 0, 100], axis: 'x' });
  const spring = useSpring({ from: 0.8, to: 1, damping: 8 });

  useEffect(() => {
    spring.start();
  }, []);

  return (
    <GestureDetector gesture={snap.gesture}>
      <Animated.View
        style={[
          snap.animatedStyle,
          { transform: [{ scale: spring.value }] },
        ]}>
        <Text>Snap + Scale</Text>
      </Animated.View>
    </GestureDetector>
  );
};
```

### Example: Triple Composition

```tsx
const MyComponent = () => {
  const drag = useDrag({ axis: 'both' });
  const fadeIn = useFadeIn({ duration: 600 });
  const spring = useSpring({ from: 0.5, to: 1 });

  useEffect(() => {
    spring.start();
  }, []);

  return (
    <GestureDetector gesture={drag.gesture}>
      <Animated.View
        style={[
          drag.animatedStyle,
          fadeIn.animatedStyle,
          { transform: [...(drag.animatedStyle.transform || []), { scale: spring.value }] },
        ]}>
        <Text>Complex Animation</Text>
      </Animated.View>
    </GestureDetector>
  );
};
```

## Best Practices

### 1. Gesture Composition
When combining gesture-based hooks (useDrag, useSnap, useFling), use only one gesture handler per component:

```tsx
// ✅ Good - Single gesture
const snap = useSnap({ points: [0, 100, 200] });
<GestureDetector gesture={snap.gesture}>

// ❌ Avoid - Multiple gestures on same element
const drag = useDrag();
const snap = useSnap({ points: [0, 100] });
<GestureDetector gesture={Gesture.Race(drag.gesture, snap.gesture)}>
```

### 2. Style Merging
Merge animated styles in the correct order:

```tsx
// Gesture styles first, then animation styles
<Animated.View style={[
  styles.static,
  drag.animatedStyle,
  fadeIn.animatedStyle,
]} />
```

### 3. Transform Composition
When combining multiple transform-based animations:

```tsx
const drag = useDrag();
const spring = useSpring();

<Animated.View style={[
  drag.animatedStyle,
  {
    transform: [
      ...(drag.animatedStyle.transform || []),
      { scale: spring.value },
    ],
  },
]} />
```

### 4. Performance
- Use `worklet` directive for custom animations
- Avoid heavy computations in animated styles
- Leverage shared values for cross-hook communication

## TypeScript Support

All hooks are fully typed with TypeScript:

```tsx
import type {
  UseDragConfig,
  UseSnapConfig,
  UseFlingConfig,
  SpringConfig,
  UseFadeInConfig,
} from 'motionkit';

const config: UseDragConfig = {
  boundaries: { left: -100, right: 100 },
  axis: 'x',
};

const drag = useDrag(config);
```

## See Also

- [Examples](./examples/README.md) - Comprehensive examples
- [README](./README.md) - Getting started guide
- [Components](./src/components/README.md) - Pre-built components
