# PowerShell script to generate all 29 component demo files

$demos = @(
    @{Name="ScaleIn"; Emoji="🔍"; Component="ScaleIn"; Description="Scales in content with spring animation"},
    @{Name="SwipeCell"; Emoji="👆"; Component="SwipeCell"; Description="Swipeable cell with left/right actions"},
    @{Name="CardDeck"; Emoji="🃏"; Component="CardDeck"; Description="Tinder-style swipeable card stack"},
    @{Name="BottomSheet"; Emoji="📋"; Component="PhysicsBottomSheet"; Description="Physics-based bottom sheet with snap points"},
    @{Name="PullToRefresh"; Emoji="🔄"; Component="PullToRefresh"; Description="Pull down to refresh content"},
    @{Name="Carousel"; Emoji="🎠"; Component="Carousel"; Description="Horizontal scrolling carousel with indicators"},
    @{Name="Collapsible"; Emoji="📂"; Component="Collapsible"; Description="Expandable/collapsible content section"},
    @{Name="ZoomPan"; Emoji="🔎"; Component="ZoomPanView"; Description="Pinch to zoom and pan images"},
    @{Name="LikeButton"; Emoji="❤️"; Component="LikeButton"; Description="Animated heart like button"},
    @{Name="HoldToConfirm"; Emoji="⏱️"; Component="HoldToConfirmButton"; Description="Hold button to confirm action"},
    @{Name="Shake"; Emoji="📳"; Component="ShakeEffect"; Description="Shake animation for errors/alerts"},
    @{Name="ReactionPicker"; Emoji="😊"; Component="ReactionPicker"; Description="Long-press to show reaction picker"},
    @{Name="Confetti"; Emoji="🎉"; Component="ConfettiTrigger"; Description="Celebration confetti animation"},
    @{Name="Parallax"; Emoji="📜"; Component="ParallaxHeader"; Description="Collapsing parallax header"},
    @{Name="SnapTabs"; Emoji="📑"; Component="SnapTabs"; Description="Snapping tab navigation"},
    @{Name="ContextMenu"; Emoji="⋯"; Component="ContextMenu"; Description="Long-press context menu"},
    @{Name="SideDrawer"; Emoji="📱"; Component="SideDrawer"; Description="Slide-out side navigation drawer"},
    @{Name="SwipeBack"; Emoji="👈"; Component="SwipeBackNavigator"; Description="Swipe from edge to go back"},
    @{Name="Reorderable"; Emoji="↕️"; Component="ReorderableList"; Description="Drag and drop to reorder list items"},
    @{Name="Skeleton"; Emoji="⏳"; Component="Skeleton"; Description="Loading skeleton placeholder"},
    @{Name="StoryViewer"; Emoji="📖"; Component="StoryViewer"; Description="Instagram-style story viewer"},
    @{Name="Lightbox"; Emoji="🖼️"; Component="Lightbox"; Description="Full-screen image lightbox"},
    @{Name="GridReveal"; Emoji="▦"; Component="GridReveal"; Description="Animated grid reveal animation"},
    @{Name="DynamicStack"; Emoji="📚"; Component="DynamicStack"; Description="Swipeable card stack with physics"},
    @{Name="Slider"; Emoji="🎚️"; Component="MomentumSlider"; Description="Slider with momentum physics"},
    @{Name="FAB"; Emoji="➕"; Component="FloatingActionButton"; Description="Floating action button"},
    @{Name="Ripple"; Emoji="💧"; Component="PressRipple"; Description="Material Design ripple effect"},
    @{Name="MorphIcon"; Emoji="🔄"; Component="MorphingIcon"; Description="Morphing icon animations"},
    @{Name="Magnetic"; Emoji="🧲"; Component="MagneticButton"; Description="Magnetic button with hover effect"},
    @{Name="AnimatedBg"; Emoji="🌈"; Component="AnimatedBackground"; Description="Animated gradient background"},
    @{Name="MotionProvider"; Emoji="⚙️"; Component="MotionProvider"; Description="Global motion configuration provider"}
)

$demoDir = "c:\PROJECTS\SEPTEMBER\motionkit\my-app\app\demos"

foreach ($demo in $demos) {
    $fileName = "$($demo.Name)Demo.tsx"
    $filePath = Join-Path $demoDir $fileName
    
    $content = @"
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { $($demo.Component) } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function $($demo.Name)Demo({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>$($demo.Emoji) $($demo.Component)</Text>
      <Text style={styles.description}>$($demo.Description)</Text>

      <View style={styles.demoArea}>
        <Text style={styles.placeholder}>Demo implementation for $($demo.Component)</Text>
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
  placeholder: { fontSize: 16, color: '#999', textAlign: 'center' },
});
"@

    Set-Content -Path $filePath -Value $content
    Write-Host "Created: $fileName" -ForegroundColor Green
}

Write-Host "`nAll demo files created successfully!" -ForegroundColor Cyan
"@
