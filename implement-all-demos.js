const fs = require('fs');
const path = require('path');

const demos = {
  ZoomPan: `import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ZoomPanView } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function ZoomPanDemo({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>🔎 ZoomPanView</Text>
      <Text style={styles.description}>Pinch to zoom and pan images</Text>
      <Text style={styles.instruction}>Pinch to zoom • Double tap • Drag to pan</Text>
      <ZoomPanView maxZoom={5} doubleTapZoom={2}>
        <View style={styles.zoomBox}>
          <Text style={styles.zoomText}>🖼️</Text>
          <Text style={styles.zoomSubtext}>Zoom & Pan Me!</Text>
        </View>
      </ZoomPanView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 16 },
  instruction: { fontSize: 14, color: '#999', marginBottom: 24, textAlign: 'center' },
  zoomBox: { width: 300, height: 300, backgroundColor: '#4ECDC4', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  zoomText: { fontSize: 64 },
  zoomSubtext: { fontSize: 18, color: '#fff', marginTop: 12 },
});`,

  LikeButton: `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LikeButton } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function LikeButtonDemo({ onBack }: Props) {
  const [liked, setLiked] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>❤️ LikeButton</Text>
      <Text style={styles.description}>Animated heart like button</Text>
      <Text style={styles.instruction}>Tap the heart</Text>
      <View style={styles.centerContent}>
        <LikeButton liked={liked} onPress={setLiked} size={100} />
        <Text style={styles.statusText}>{liked ? 'Liked! ❤️' : 'Not liked'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 16 },
  instruction: { fontSize: 14, color: '#999', marginBottom: 40, textAlign: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  statusText: { fontSize: 20, marginTop: 32, fontWeight: '600' },
});`,

  HoldToConfirm: `import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { HoldToConfirmButton } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function HoldToConfirmDemo({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>⏱️ HoldToConfirm</Text>
      <Text style={styles.description}>Hold button to confirm action</Text>
      <Text style={styles.instruction}>Press and hold the button</Text>
      <View style={styles.centerContent}>
        <HoldToConfirmButton
          onConfirm={() => Alert.alert('Success!', 'Action confirmed')}
          duration={2000}
          label="Hold to Delete"
          confirmLabel="Deleting..."
          color="#FF3B30"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 16 },
  instruction: { fontSize: 14, color: '#999', marginBottom: 40, textAlign: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});`,

  Shake: `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ShakeEffect } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function ShakeDemo({ onBack }: Props) {
  const [trigger, setTrigger] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>📳 ShakeEffect</Text>
      <Text style={styles.description}>Shake animation for errors/alerts</Text>
      <TouchableOpacity style={styles.triggerButton} onPress={() => { setTrigger(true); setTimeout(() => setTrigger(false), 500); }}>
        <Text style={styles.triggerButtonText}>Trigger Shake</Text>
      </TouchableOpacity>
      <ShakeEffect trigger={trigger} intensity={15}>
        <View style={styles.demoBox}>
          <Text style={styles.demoBoxText}>I shake when triggered! 📳</Text>
        </View>
      </ShakeEffect>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 24 },
  triggerButton: { backgroundColor: '#6366f1', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 32 },
  triggerButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  demoBox: { backgroundColor: '#fff', padding: 32, borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  demoBoxText: { fontSize: 20, fontWeight: '600' },
});`,

  ReactionPicker: `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ReactionPicker } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function ReactionPickerDemo({ onBack }: Props) {
  const [selected, setSelected] = useState('');
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>😊 ReactionPicker</Text>
      <Text style={styles.description}>Long-press to show reaction picker</Text>
      <Text style={styles.instruction}>Long press the button below</Text>
      <View style={styles.centerContent}>
        <ReactionPicker
          reactions={[
            { emoji: '❤️', label: 'Love', value: 'love' },
            { emoji: '😂', label: 'Haha', value: 'haha' },
            { emoji: '😮', label: 'Wow', value: 'wow' },
            { emoji: '😢', label: 'Sad', value: 'sad' },
            { emoji: '😡', label: 'Angry', value: 'angry' },
          ]}
          onReact={(reaction: any) => setSelected(reaction.emoji)}
          trigger={
            <View style={styles.reactionTrigger}>
              <Text style={styles.reactionText}>{selected || '😊'}</Text>
            </View>
          }
        />
        {selected && <Text style={styles.statusText}>Selected: {selected}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 16 },
  instruction: { fontSize: 14, color: '#999', marginBottom: 40, textAlign: 'center' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  reactionTrigger: { width: 100, height: 100, backgroundColor: '#fff', borderRadius: 50, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  reactionText: { fontSize: 48 },
  statusText: { fontSize: 18, marginTop: 24 },
});`,

  Confetti: `import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ConfettiTrigger } from 'testmotionkit';

interface Props {
  onBack: () => void;
}

export default function ConfettiDemo({ onBack }: Props) {
  const [active, setActive] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>🎉 ConfettiTrigger</Text>
      <Text style={styles.description}>Celebration confetti animation</Text>
      <View style={styles.centerContent}>
        <TouchableOpacity style={styles.celebrateButton} onPress={() => { setActive(true); setTimeout(() => setActive(false), 3000); }}>
          <Text style={styles.celebrateButtonText}>🎉 Celebrate!</Text>
        </TouchableOpacity>
      </View>
      <ConfettiTrigger active={active} count={150} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  backButton: { backgroundColor: '#6366f1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 20 },
  backButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#666', marginBottom: 24 },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  celebrateButton: { backgroundColor: '#FFD700', paddingHorizontal: 48, paddingVertical: 24, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  celebrateButtonText: { fontSize: 32, fontWeight: 'bold' },
});`,
};

const demoDir = path.join(__dirname, 'my-app', 'app', 'demos');

Object.entries(demos).forEach(([name, content]) => {
  const fileName = `${name}Demo.tsx`;
  const filePath = path.join(demoDir, fileName);
  fs.writeFileSync(filePath, content);
  console.log(`✅ Implemented: ${fileName}`);
});

console.log(`\n🎉 Implemented ${Object.keys(demos).length} demos!`);
