# MotionKit Components API Reference

Complete API documentation for all MotionKit prebuilt components.

## Prebuilt Components

### SwipeCell

Gmail-style swipe to reveal actions component.

```tsx
import { SwipeCell } from 'motionkit';

<SwipeCell
  leftActions={[
    {
      text: 'Archive',
      backgroundColor: '#4CAF50',
      onPress: () => console.log('Archived'),
      width: 80,
    }
  ]}
  rightActions={[
    {
      text: 'Delete',
      backgroundColor: '#F44336',
      onPress: () => console.log('Deleted'),
    }
  ]}
  threshold={0.3}
  springConfig={{ damping: 20, stiffness: 200 }}
  onSwipeLeft={() => console.log('Swiped left')}
  onSwipeRight={() => console.log('Swiped right')}
>
  <View><Text>Swipe me</Text></View>
</SwipeCell>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Content to display |
| `leftActions` | `SwipeAction[]` | `[]` | Actions revealed on right swipe |
| `rightActions` | `SwipeAction[]` | `[]` | Actions revealed on left swipe |
| `threshold` | `number` | `0.4` | Swipe threshold (0-1) |
| `springConfig` | `SpringConfig` | `{damping: 20, stiffness: 200}` | Spring animation config |
| `enabled` | `boolean` | `true` | Enable/disable swipe |
| `onSwipeLeft` | `() => void` | - | Callback when swiped left past threshold |
| `onSwipeRight` | `() => void` | - | Callback when swiped right past threshold |
| `style` | `ViewStyle` | - | Container style |

**SwipeAction Type:**
```typescript
interface SwipeAction {
  text: string;
  backgroundColor: string;
  color?: string;
  icon?: ReactNode;
  onPress: () => void;
  width?: number;
}
```

---

### CardDeck

Tinder-style swipeable card stack.

```tsx
import { CardDeck } from 'motionkit';

<CardDeck
  data={cards}
  renderCard={(item, index) => (
    <View>
      <Image source={{ uri: item.image }} />
      <Text>{item.name}</Text>
    </View>
  )}
  onSwipeLeft={(item, index) => console.log('Rejected', item)}
  onSwipeRight={(item, index) => console.log('Liked', item)}
  onSwipeTop={(item, index) => console.log('Super liked', item)}
  swipeThreshold={100}
  stackSize={3}
/>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `any[]` | required | Array of card data |
| `renderCard` | `(item, index) => ReactNode` | required | Render function for each card |
| `onSwipeLeft` | `(item, index) => void` | - | Callback when card swiped left |
| `onSwipeRight` | `(item, index) => void` | - | Callback when card swiped right |
| `onSwipeTop` | `(item, index) => void` | - | Callback when card swiped up |
| `swipeThreshold` | `number` | `SCREEN_WIDTH * 0.3` | Distance to trigger swipe |
| `rotationMultiplier` | `number` | `0.1` | Rotation intensity |
| `scaleMultiplier` | `number` | `0.05` | Scale effect for stacked cards |
| `stackSize` | `number` | `3` | Number of visible stacked cards |
| `cardStyle` | `ViewStyle` | - | Style for each card |
| `containerStyle` | `ViewStyle` | - | Container style |
| `enterAnimation` | `AnimationPreset` | `{type: 'spring'}` | Card enter animation |
| `exitAnimation` | `AnimationPreset` | `{type: 'spring'}` | Card exit animation |

**Gestures:**
- **Swipe Left**: Reject/pass
- **Swipe Right**: Like/accept
- **Swipe Up**: Super like/favorite

---

### PhysicsBottomSheet

Bottom sheet with drag, snap, and spring physics.

```tsx
import { PhysicsBottomSheet } from 'motionkit';

<PhysicsBottomSheet
  snapPoints={[150, 400, 600]}
  initialSnap={1}
  springConfig={{ damping: 20, stiffness: 300 }}
  enableBackdrop
  backdropOpacity={0.5}
  enablePanDownToClose
  onClose={() => console.log('Closed')}
  onChange={(index) => console.log('Snapped to', index)}
>
  <View>
    <Text>Sheet content</Text>
  </View>
</PhysicsBottomSheet>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Sheet content |
| `snapPoints` | `number[]` | required | Array of snap positions (in px from bottom) |
| `initialSnap` | `number` | `0` | Initial snap point index |
| `springConfig` | `SpringConfig` | `{damping: 20, stiffness: 300}` | Spring animation config |
| `backdropOpacity` | `number` | `0.5` | Backdrop opacity (0-1) |
| `enableBackdrop` | `boolean` | `true` | Show backdrop |
| `onClose` | `() => void` | - | Callback when sheet closes |
| `onChange` | `(index) => void` | - | Callback when snap point changes |
| `style` | `ViewStyle` | - | Sheet style |
| `handleStyle` | `ViewStyle` | - | Handle style |
| `backdropStyle` | `ViewStyle` | - | Backdrop style |
| `enablePanDownToClose` | `boolean` | `true` | Allow closing by dragging down |
| `enterAnimation` | `AnimationPreset` | `{type: 'spring'}` | Enter animation |
| `exitAnimation` | `AnimationPreset` | `{type: 'spring'}` | Exit animation |

**Features:**
- Drag handle for resizing
- Snap to predefined points
- Spring physics animations
- Backdrop with tap to close
- Pan down to dismiss

---

## Animation Presets

All components support animation presets for enter/exit animations:

```typescript
interface AnimationPreset {
  type?: 'spring' | 'timing';
  duration?: number;
  springConfig?: SpringConfig;
  timingConfig?: TimingConfig;
}
```

**Example:**
```tsx
<CardDeck
  enterAnimation={{
    type: 'spring',
    springConfig: { damping: 15, stiffness: 200 }
  }}
  exitAnimation={{
    type: 'timing',
    timingConfig: { duration: 300 }
  }}
/>
```

## Common Patterns

### SwipeCell in a List

```tsx
<FlatList
  data={items}
  renderItem={({ item }) => (
    <SwipeCell
      leftActions={[...]}
      rightActions={[...]}
    >
      <ListItem {...item} />
    </SwipeCell>
  )}
/>
```

### CardDeck with Custom Cards

```tsx
const renderCard = (item) => (
  <View style={styles.card}>
    <Image source={{ uri: item.image }} />
    <Text>{item.title}</Text>
    <Text>{item.description}</Text>
  </View>
);

<CardDeck
  data={cards}
  renderCard={renderCard}
  onSwipeRight={(item) => addToFavorites(item)}
/>
```

### Bottom Sheet with Snap Points

```tsx
const snapPoints = [
  100,  // Peek
  400,  // Half
  SCREEN_HEIGHT * 0.9  // Full
];

<PhysicsBottomSheet
  snapPoints={snapPoints}
  initialSnap={0}
  onChange={(index) => {
    if (index === 0) console.log('Peeking');
    if (index === 1) console.log('Half open');
    if (index === 2) console.log('Fully open');
  }}
/>
```

## TypeScript Support

All components are fully typed:

```tsx
import type {
  SwipeCellProps,
  SwipeAction,
  CardDeckProps,
  PhysicsBottomSheetProps,
  AnimationPreset,
} from 'motionkit';
```

## Best Practices

### SwipeCell
- Keep action count minimal (1-2 per side)
- Use clear, concise action labels
- Provide visual feedback with colors
- Set appropriate threshold based on UX

### CardDeck
- Optimize card rendering for performance
- Use `stackSize` to limit rendered cards
- Provide clear visual feedback for swipe direction
- Handle empty state gracefully

### PhysicsBottomSheet
- Choose snap points that make sense for content
- Use backdrop for modal-like behavior
- Enable pan-down-to-close for better UX
- Test on different screen sizes

## See Also

- [Hooks API Reference](./HOOKS_API.md)
- [Examples](./examples/README.md)
- [README](./README.md)
