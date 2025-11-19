const fs = require('fs');
const path = require('path');

const demos = [
  { name: 'Carousel', component: 'Carousel', emoji: '🎠', description: 'Horizontal scrolling carousel with indicators' },
  { name: 'Collapsible', component: 'Collapsible', emoji: '📂', description: 'Expandable/collapsible content section' },
  { name: 'ZoomPan', component: 'ZoomPanView', emoji: '🔎', description: 'Pinch to zoom and pan images' },
  { name: 'LikeButton', component: 'LikeButton', emoji: '❤️', description: 'Animated heart like button' },
  { name: 'HoldToConfirm', component: 'HoldToConfirmButton', emoji: '⏱️', description: 'Hold button to confirm action' },
  { name: 'Shake', component: 'ShakeEffect', emoji: '📳', description: 'Shake animation for errors/alerts' },
  { name: 'ReactionPicker', component: 'ReactionPicker', emoji: '😊', description: 'Long-press to show reaction picker' },
  { name: 'Confetti', component: 'ConfettiTrigger', emoji: '🎉', description: 'Celebration confetti animation' },
  { name: 'Parallax', component: 'ParallaxHeader', emoji: '📜', description: 'Collapsing parallax header' },
  { name: 'SnapTabs', component: 'SnapTabs', emoji: '📑', description: 'Snapping tab navigation' },
  { name: 'ContextMenu', component: 'ContextMenu', emoji: '⋯', description: 'Long-press context menu' },
  { name: 'SideDrawer', component: 'SideDrawer', emoji: '📱', description: 'Slide-out side navigation drawer' },
  { name: 'SwipeBack', component: 'SwipeBackNavigator', emoji: '👈', description: 'Swipe from edge to go back' },
  { name: 'Reorderable', component: 'ReorderableList', emoji: '↕️', description: 'Drag and drop to reorder list items' },
  { name: 'Skeleton', component: 'Skeleton', emoji: '⏳', description: 'Loading skeleton placeholder' },
  { name: 'StoryViewer', component: 'StoryViewer', emoji: '📖', description: 'Instagram-style story viewer' },
  { name: 'Lightbox', component: 'Lightbox', emoji: '🖼️', description: 'Full-screen image lightbox' },
  { name: 'GridReveal', component: 'GridReveal', emoji: '▦', description: 'Animated grid reveal animation' },
  { name: 'DynamicStack', component: 'DynamicStack', emoji: '📚', description: 'Swipeable card stack with physics' },
  { name: 'Slider', component: 'MomentumSlider', emoji: '🎚️', description: 'Slider with momentum physics' },
  { name: 'FAB', component: 'FloatingActionButton', emoji: '➕', description: 'Floating action button' },
  { name: 'Ripple', component: 'PressRipple', emoji: '💧', description: 'Material Design ripple effect' },
  { name: 'MorphIcon', component: 'MorphingIcon', emoji: '🔄', description: 'Morphing icon animations' },
  { name: 'Magnetic', component: 'MagneticButton', emoji: '🧲', description: 'Magnetic button with hover effect' },
  { name: 'AnimatedBg', component: 'AnimatedBackground', emoji: '🌈', description: 'Animated gradient background' },
  { name: 'MotionProvider', component: 'MotionProvider', emoji: '⚙️', description: 'Global motion configuration provider' },
];

const demoDir = path.join(__dirname, 'my-app', 'app', 'demos');

// Create demos directory if it doesn't exist
if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
}

demos.forEach(demo => {
  const fileName = `${demo.name}Demo.tsx`;
  const filePath = path.join(demoDir, fileName);
  
  const content = `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ${demo.component} } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function ${demo.name}Demo({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>${demo.emoji} ${demo.component}</Text>
      <Text style={styles.description}>${demo.description}</Text>

      <View style={styles.demoArea}>
        <Text style={styles.placeholder}>Interactive demo for ${demo.component}</Text>
        <Text style={styles.placeholderSub}>Implementation coming soon</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 24 },
  demoArea: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 32 },
  placeholder: { fontSize: 18, color: '#333', textAlign: 'center', marginBottom: 8 },
  placeholderSub: { fontSize: 14, color: '#999', textAlign: 'center' },
});
`;

  fs.writeFileSync(filePath, content);
  console.log(`✅ Created: ${fileName}`);
});

console.log(`\n🎉 All ${demos.length} demo files created successfully!`);
console.log(`📁 Location: ${demoDir}`);
