# 🎨 Complete MotionKit Demo - All 29 Components

## How to Use All Components in Your App

### 1. Import All Components

```tsx
import {
  // Basic Animations
  FadeIn, SlideIn, ScaleIn,
  
  // Core Interaction
  SwipeCell, CardDeck, PhysicsBottomSheet, PullToRefresh,
  Carousel, Collapsible, ZoomPanView,
  
  // Feedback & Reaction
  LikeButton, HoldToConfirmButton, ShakeEffect,
  ReactionPicker, ConfettiTrigger,
  
  // Navigation & UI
  ParallaxHeader, SnapTabs, ContextMenu, SideDrawer,
  SwipeBackNavigator, ReorderableList,
  
  // Showcase / Gallery
  Skeleton, StoryViewer, Lightbox, GridReveal,
  
  // Smart / Advanced
  DynamicStack, MomentumSlider,
  
  // Decorative / Delight
  FloatingActionButton, PressRipple, MorphingIcon,
  MagneticButton, AnimatedBackground,
  
  // Context
  MotionProvider, useMotion,
} from 'testmotionkit';
```

---

## Complete Demo App Structure

```tsx
import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import * as MotionKit from 'testmotionkit';

export default function CompleteDemo() {
  return (
    <MotionKit.MotionProvider>
      <MotionKit.AnimatedBackground type="gradient" colors={['#667eea', '#764ba2']}>
        <MotionKit.SideDrawer isOpen={menuOpen} onClose={closeMenu}>
          <NavigationMenu />
        </MotionKit.SideDrawer>
        
        <MainContent />
      </MotionKit.AnimatedBackground>
    </MotionKit.MotionProvider>
  );
}
```

---

## Component Usage Examples

### **1. FadeIn** - Basic fade animation
```tsx
<FadeIn duration={500} delay={100}>
  <Text>This text fades in</Text>
</FadeIn>
```

### **2. SlideIn** - Slide from direction
```tsx
<SlideIn direction="left" duration={400}>
  <Card />
</SlideIn>
```

### **3. ScaleIn** - Scale up animation
```tsx
<ScaleIn duration={300}>
  <Button />
</ScaleIn>
```

### **4. SwipeCell** - Gmail-style swipe actions
```tsx
<SwipeCell
  leftActions={[{ text: 'Archive', backgroundColor: '#34C759', onPress: archive }]}
  rightActions={[{ text: 'Delete', backgroundColor: '#FF3B30', onPress: del }]}
>
  <EmailRow email={email} />
</SwipeCell>
```

### **5. CardDeck** - Tinder-style cards
```tsx
<CardDeck
  data={profiles}
  renderCard={(profile) => <ProfileCard {...profile} />}
  onSwipeLeft={(p) => pass(p)}
  onSwipeRight={(p) => like(p)}
/>
```

### **6. PhysicsBottomSheet** - iOS bottom drawer
```tsx
<PhysicsBottomSheet
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  snapPoints={[300, 600, 900]}
>
  <SheetContent />
</PhysicsBottomSheet>
```

### **7. PullToRefresh** - Pull-down refresh
```tsx
<PullToRefresh
  onRefresh={async () => await fetchData()}
  refreshing={isRefreshing}
>
  <ScrollView>
    {data.map(item => <Item key={item.id} {...item} />)}
  </ScrollView>
</PullToRefresh>
```

### **8. Carousel** - Horizontal scroller
```tsx
<Carousel
  data={products}
  renderItem={(product) => <ProductCard {...product} />}
  itemWidth={300}
  snapToInterval
  autoPlay
  showIndicators
/>
```

### **9. Collapsible** - Expandable content
```tsx
<Collapsible collapsed={!isExpanded}>
  <AdvancedSettings />
</Collapsible>
```

### **10. ZoomPanView** - Pinch to zoom
```tsx
<ZoomPanView maxZoom={5} doubleTapZoom={2}>
  <Image source={photo} style={styles.image} />
</ZoomPanView>
```

### **11. LikeButton** - Bursting heart
```tsx
<LikeButton
  liked={isLiked}
  onPress={(liked) => setIsLiked(liked)}
  likedColor="#FF2D55"
/>
```

### **12. HoldToConfirmButton** - Progress ring
```tsx
<HoldToConfirmButton
  onConfirm={() => deleteAccount()}
  duration={2000}
  label="Hold to Delete"
  color="#FF3B30"
/>
```

### **13. ShakeEffect** - Error feedback
```tsx
<ShakeEffect trigger={hasError} intensity={10}>
  <TextInput placeholder="Email" />
</ShakeEffect>
```

### **14. ReactionPicker** - Emoji reactions
```tsx
<ReactionPicker
  reactions={[
    { emoji: '❤️', label: 'Love', value: 'love' },
    { emoji: '😂', label: 'Haha', value: 'haha' },
  ]}
  onReact={(reaction) => addReaction(reaction)}
  trigger={<LikeButton />}
/>
```

### **15. ConfettiTrigger** - Celebration confetti
```tsx
<ConfettiTrigger
  active={showConfetti}
  count={50}
  colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
/>
```

### **16. ParallaxHeader** - Collapsible header
```tsx
<ParallaxHeader
  headerContent={<ProfileCover user={user} />}
  headerHeight={250}
  minHeaderHeight={60}
>
  <UserPosts />
</ParallaxHeader>
```

### **17. SnapTabs** - Gesture tabs
```tsx
<SnapTabs
  tabs={[
    { key: 'all', title: 'All' },
    { key: 'photos', title: 'Photos', icon: '📷' },
  ]}
  onTabChange={(index, tab) => setActiveTab(tab.key)}
/>
```

### **18. ContextMenu** - Long-press menu
```tsx
<ContextMenu
  items={[
    { label: 'Edit', icon: '✏️', onPress: edit },
    { label: 'Delete', icon: '🗑️', onPress: del, destructive: true },
  ]}
>
  <Image source={photo} />
</ContextMenu>
```

### **19. SideDrawer** - Side menu
```tsx
<SideDrawer
  isOpen={isMenuOpen}
  onClose={() => setIsMenuOpen(false)}
  side="left"
  width={280}
>
  <NavigationMenu />
</SideDrawer>
```

### **20. SwipeBackNavigator** - iOS back gesture
```tsx
<SwipeBackNavigator
  onSwipeBack={() => navigation.goBack()}
  threshold={0.3}
>
  <ScreenContent />
</SwipeBackNavigator>
```

### **21. ReorderableList** - Drag to reorder
```tsx
<ReorderableList
  data={tasks}
  renderItem={(task, i, isDragging) => <TaskItem {...task} />}
  onReorder={(newData) => setTasks(newData)}
  itemHeight={60}
  keyExtractor={(task) => task.id}
/>
```

### **22. Skeleton** - Loading placeholder
```tsx
<Skeleton width="100%" height={60} borderRadius={8} />
<Skeleton width="80%" height={20} style={{ marginTop: 8 }} />
```

### **23. StoryViewer** - Instagram stories
```tsx
<StoryViewer
  stories={[
    { id: '1', content: <StoryContent1 /> },
    { id: '2', content: <StoryContent2 /> },
  ]}
  onComplete={() => closeStories()}
  showProgress
/>
```

### **24. Lightbox** - Image viewer
```tsx
<Lightbox
  isOpen={isLightboxOpen}
  onClose={() => setIsLightboxOpen(false)}
  source={{ uri: imageUrl }}
  maxZoom={5}
/>
```

### **25. GridReveal** - Animated grid
```tsx
<GridReveal
  data={photos}
  renderItem={(photo) => <Image source={photo.uri} />}
  columns={3}
  animationType="scale"
  onItemPress={(photo) => openLightbox(photo)}
/>
```

### **26. DynamicStack** - Card stack
```tsx
<DynamicStack
  data={cards}
  renderItem={(card) => <Card {...card} />}
  onSwipe={(card, direction) => handleSwipe(card, direction)}
  stackOffset={10}
/>
```

### **27. MomentumSlider** - Natural slider
```tsx
<MomentumSlider
  min={0}
  max={100}
  initialValue={50}
  onValueChange={(value) => setVolume(value)}
  showValue
/>
```

### **28. FloatingActionButton** - FAB
```tsx
<FloatingActionButton
  onPress={() => createNew()}
  icon={<Text style={{ fontSize: 24 }}>+</Text>}
  position="bottom-right"
  showTrail
/>
```

### **29. PressRipple** - Ripple effect
```tsx
<PressRipple onPress={handlePress} rippleColor="#6366f1">
  <View style={styles.button}>
    <Text>Press Me</Text>
  </View>
</PressRipple>
```

### **30. MorphingIcon** - Icon transition
```tsx
<MorphingIcon
  icon1={<Text>☰</Text>}
  icon2={<Text>✕</Text>}
  active={isMenuOpen}
/>
```

### **31. MagneticButton** - Magnetic effect
```tsx
<MagneticButton
  onPress={handleAction}
  magneticRadius={100}
  magneticStrength={0.3}
>
  <Button />
</MagneticButton>
```

### **32. AnimatedBackground** - Animated BG
```tsx
<AnimatedBackground
  type="gradient"
  colors={['#667eea', '#764ba2', '#f093fb']}
  speed={5000}
>
  <Content />
</AnimatedBackground>
```

---

## Full App Example

See the complete implementation in:
- `my-app/app/motionkit.tsx` - Basic demos
- `my-app/app/real-world.tsx` - Real-world examples
- `COMPLETE_LIBRARY_SUMMARY.md` - Full documentation

**All 29 components are production-ready and fully documented! 🎉**
