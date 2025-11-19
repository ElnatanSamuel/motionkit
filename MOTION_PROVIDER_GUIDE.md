# MotionProvider & Theme System Guide

## Overview

The MotionProvider is a global configuration system that allows you to customize animation behavior across your entire app. It provides:

- **Centralized theme configuration** - Define springs, timings, and durations once
- **Consistent animations** - All components use the same motion values
- **Easy customization** - Override defaults with your brand's feel
- **Accessibility support** - Reduce motion and haptic feedback settings
- **Type-safe** - Full TypeScript support

---

## Quick Start

### 1. Wrap Your App

```tsx
import { MotionProvider } from 'testmotionkit';

export default function App() {
  return (
    <MotionProvider>
      <YourApp />
    </MotionProvider>
  );
}
```

### 2. Use Motion Hooks

```tsx
import { useMotion, useSpringConfig } from 'testmotionkit';

function MyComponent() {
  const { theme } = useMotion();
  const springConfig = useSpringConfig('bouncy');
  
  // Use in animations
  translateX.value = withSpring(100, springConfig);
}
```

---

## Theme Configuration

### Default Theme

```typescript
{
  springs: {
    gentle: { damping: 20, stiffness: 120 },
    default: { damping: 15, stiffness: 200 },
    snappy: { damping: 10, stiffness: 300 },
    bouncy: { damping: 8, stiffness: 400 },
  },
  timings: {
    fast: { duration: 200 },
    default: { duration: 300 },
    slow: { duration: 500 },
    verySlow: { duration: 800 },
  },
  durations: {
    instant: 0,
    fast: 150,
    normal: 300,
    slow: 500,
    verySlow: 800,
  },
  gestures: {
    swipeThreshold: 0.4,
    swipeVelocity: 500,
    panThreshold: 10,
    longPressDelay: 500,
  },
  accessibility: {
    reduceMotion: false,
    hapticFeedback: true,
  },
}
```

### Custom Theme

```tsx
<MotionProvider
  theme={{
    springs: {
      default: { damping: 20, stiffness: 300 }, // Snappier default
    },
    durations: {
      normal: 400, // Slower animations
    },
    gestures: {
      swipeThreshold: 0.3, // Easier swipes
    },
    accessibility: {
      reduceMotion: true, // Respect user preferences
    },
  }}
>
  <App />
</MotionProvider>
```

---

## Hooks API

### `useMotion()`

Access the full motion context.

```tsx
const { theme, updateTheme, getSpring, getTiming, getDuration } = useMotion();

// Get spring config
const spring = getSpring('bouncy');

// Get timing config
const timing = getTiming('fast');

// Get duration
const duration = getDuration('slow');

// Update theme dynamically
updateTheme({
  springs: { default: { damping: 25, stiffness: 250 } }
});
```

### `useSpringConfig(preset)`

Get a spring configuration from the theme.

```tsx
const springConfig = useSpringConfig('bouncy');
translateX.value = withSpring(100, springConfig);
```

**Presets:**
- `gentle` - Smooth, slow spring
- `default` - Balanced spring
- `snappy` - Quick, responsive spring
- `bouncy` - Energetic, playful spring

### `useTimingConfig(preset)`

Get a timing configuration from the theme.

```tsx
const timingConfig = useTimingConfig('fast');
opacity.value = withTiming(1, timingConfig);
```

**Presets:**
- `fast` - 200ms
- `default` - 300ms
- `slow` - 500ms
- `verySlow` - 800ms

### `useAnimationDuration(preset)`

Get a duration value from the theme.

```tsx
const duration = useAnimationDuration('slow');

<FadeIn duration={duration}>
  <View>...</View>
</FadeIn>
```

**Presets:**
- `instant` - 0ms
- `fast` - 150ms
- `normal` - 300ms
- `slow` - 500ms
- `verySlow` - 800ms

---

## Real-World Examples

### Example 1: Brand-Specific Motion

```tsx
// Energetic, playful brand
<MotionProvider
  theme={{
    springs: {
      default: { damping: 8, stiffness: 400 }, // Bouncy default
    },
    durations: {
      normal: 250, // Fast animations
    },
  }}
>
  <App />
</MotionProvider>
```

```tsx
// Professional, calm brand
<MotionProvider
  theme={{
    springs: {
      default: { damping: 25, stiffness: 150 }, // Smooth default
    },
    durations: {
      normal: 500, // Slower animations
    },
  }}
>
  <App />
</MotionProvider>
```

### Example 2: Accessibility-First

```tsx
import { AccessibilityInfo } from 'react-native';

function App() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  return (
    <MotionProvider
      theme={{
        accessibility: {
          reduceMotion,
          hapticFeedback: !reduceMotion,
        },
        durations: reduceMotion ? {
          instant: 0,
          fast: 0,
          normal: 0,
          slow: 0,
          verySlow: 0,
        } : undefined,
      }}
    >
      <YourApp />
    </MotionProvider>
  );
}
```

### Example 3: Dynamic Theme Switching

```tsx
function ThemeSwitcher() {
  const { updateTheme } = useMotion();

  const setPlayfulMode = () => {
    updateTheme({
      springs: {
        default: { damping: 8, stiffness: 400 },
      },
    });
  };

  const setCalmMode = () => {
    updateTheme({
      springs: {
        default: { damping: 25, stiffness: 150 },
      },
    });
  };

  return (
    <View>
      <Button title="Playful" onPress={setPlayfulMode} />
      <Button title="Calm" onPress={setCalmMode} />
    </View>
  );
}
```

### Example 4: Using Theme in Custom Hooks

```tsx
import { useSpringConfig } from 'testmotionkit';

function useCustomAnimation() {
  const springConfig = useSpringConfig('bouncy');
  const translateX = useSharedValue(0);

  const animate = () => {
    translateX.value = withSpring(100, springConfig);
  };

  return { animate, translateX };
}
```

### Example 5: HOC Pattern

```tsx
import { withMotionTheme } from 'testmotionkit';

const MyComponent = withMotionTheme(({ theme }) => {
  const springConfig = theme.springs.bouncy;
  
  return <View>...</View>;
});
```

---

## Component Integration

Components automatically use theme values when available:

```tsx
// SwipeCell uses theme.gestures.swipeThreshold
<SwipeCell
  leftActions={[...]}
  rightActions={[...]}
>
  <EmailRow />
</SwipeCell>

// PhysicsBottomSheet uses theme.springs.default
<PhysicsBottomSheet
  isOpen={isOpen}
  snapPoints={[300, 600]}
>
  <Content />
</PhysicsBottomSheet>

// FadeIn uses theme.durations.normal
<FadeIn>
  <Card />
</FadeIn>
```

---

## Best Practices

### 1. Set Theme at App Root

```tsx
// ✅ Good - Single provider at root
<MotionProvider theme={myTheme}>
  <App />
</MotionProvider>

// ❌ Bad - Multiple providers
<MotionProvider>
  <MotionProvider> // Don't nest
    <App />
  </MotionProvider>
</MotionProvider>
```

### 2. Use Presets Over Custom Values

```tsx
// ✅ Good - Use theme presets
const springConfig = useSpringConfig('bouncy');

// ❌ Bad - Hardcode values
const springConfig = { damping: 8, stiffness: 400 };
```

### 3. Respect Accessibility

```tsx
// ✅ Good - Check reduce motion
const { theme } = useMotion();
const duration = theme.accessibility.reduceMotion ? 0 : 300;

// ❌ Bad - Ignore user preferences
const duration = 300;
```

### 4. Keep Theme Simple

```tsx
// ✅ Good - Override only what you need
<MotionProvider
  theme={{
    springs: { default: { damping: 20, stiffness: 300 } }
  }}
>

// ❌ Bad - Override everything
<MotionProvider
  theme={{
    springs: { ... }, // All 4 presets
    timings: { ... },  // All 4 presets
    durations: { ... }, // All 5 presets
    // etc...
  }}
>
```

---

## TypeScript Support

Full type safety for all theme properties:

```typescript
import type { MotionTheme, SpringConfig } from 'testmotionkit';

const customTheme: Partial<MotionTheme> = {
  springs: {
    default: { damping: 20, stiffness: 300 },
  },
};

const springConfig: SpringConfig = useSpringConfig('bouncy');
```

---

## Migration Guide

### From Hardcoded Values

**Before:**
```tsx
translateX.value = withSpring(100, { damping: 15, stiffness: 200 });
```

**After:**
```tsx
const springConfig = useSpringConfig('default');
translateX.value = withSpring(100, springConfig);
```

### From Component Props

**Before:**
```tsx
<FadeIn duration={300}>
  <View />
</FadeIn>
```

**After:**
```tsx
const duration = useAnimationDuration('normal');
<FadeIn duration={duration}>
  <View />
</FadeIn>
```

---

## Performance

- ✅ **No re-renders** - Theme updates don't cause component re-renders
- ✅ **Memoized** - All getters are memoized with `useCallback`
- ✅ **Lightweight** - Context provider has minimal overhead
- ✅ **Tree-shakeable** - Unused hooks are removed in production

---

## Summary

| Feature | Description |
|---------|-------------|
| **MotionProvider** | Global theme configuration |
| **useMotion** | Access theme and utilities |
| **useSpringConfig** | Get spring presets |
| **useTimingConfig** | Get timing presets |
| **useAnimationDuration** | Get duration presets |
| **withMotionTheme** | HOC for theme access |

**Start using MotionProvider today for consistent, customizable animations! 🚀**
