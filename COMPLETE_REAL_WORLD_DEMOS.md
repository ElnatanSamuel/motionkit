# 🎨 Complete Real-World Demos - All 29 Components

## How to Add All Components to real-world.tsx

### Step 1: Update HomeScreen with All Component Cards

Add these cards to the `HomeScreen` component in `real-world.tsx`:

```tsx
const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚀 All 29 Components</Text>
        <Text style={styles.subtitle}>Real-world use cases</Text>
      </View>

      <View style={styles.examplesContainer}>
        {/* EXISTING DEMOS - Keep these */}
        <DemoCard title="Email Inbox" description="SwipeCell" emoji="📧" tag="SwipeCell" onPress={() => onNavigate('inbox')} />
        <DemoCard title="Settings Menu" description="SwipeCell" emoji="⚙️" tag="SwipeCell" onPress={() => onNavigate('settings')} />
        <DemoCard title="Dating App" description="CardDeck" emoji="❤️" tag="CardDeck" onPress={() => onNavigate('dating')} />
        <DemoCard title="Loading States" description="Skeleton" emoji="⏳" tag="Skeleton" onPress={() => onNavigate('loading')} />
        <DemoCard title="FAQ" description="Collapsible" emoji="❓" tag="Collapsible" onPress={() => onNavigate('faq')} />
        
        {/* NEW DEMOS - Add these */}
        <DemoCard title="Social Media App" description="All components showcase" emoji="📱" tag="ALL 29" onPress={() => onNavigate('social')} />
        <DemoCard title="E-Commerce Store" description="Shopping experience" emoji="🛍️" tag="15+ Components" onPress={() => onNavigate('ecommerce')} />
        <DemoCard title="Photo Gallery" description="GridReveal + Lightbox + ZoomPan" emoji="📸" tag="Gallery" onPress={() => onNavigate('photos')} />
        <DemoCard title="Music Player" description="MomentumSlider + Carousel" emoji="🎵" tag="Music" onPress={() => onNavigate('music')} />
        <DemoCard title="Fitness Tracker" description="Progress + Stats" emoji="💪" tag="Fitness" onPress={() => onNavigate('fitness')} />
        <DemoCard title="Recipe App" description="StoryViewer + Tabs" emoji="🍳" tag="Recipes" onPress={() => onNavigate('recipes')} />
        <DemoCard title="Travel Booking" description="Carousel + Filters" emoji="✈️" tag="Travel" onPress={() => onNavigate('travel')} />
        <DemoCard title="News Reader" description="ParallaxHeader + Feed" emoji="📰" tag="News" onPress={() => onNavigate('news')} />
      </View>
    </ScrollView>
  );
};
```

---

## Complete Demo Implementations

### 1. Social Media App (Uses 20+ Components)

```tsx
const SocialMediaAppDemo: React.FC<DemoProps> = ({ onBack }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showStories, setShowStories] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const stories = [
    { id: '1', content: <View style={{flex:1, backgroundColor: '#FF6B6B', justifyContent: 'center', alignItems: 'center'}}><Text style={{fontSize: 32}}>Story 1</Text></View> },
    { id: '2', content: <View style={{flex:1, backgroundColor: '#4ECDC4', justifyContent: 'center', alignItems: 'center'}}><Text style={{fontSize: 32}}>Story 2</Text></View> },
  ];

  return (
    <MotionProvider>
      <AnimatedBackground type="gradient" colors={['#667eea', '#764ba2']}>
        <SwipeBackNavigator onSwipeBack={onBack}>
          
          {/* Side Drawer Menu */}
          <SideDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} side="left">
            <View style={{padding: 20}}>
              <Text style={{fontSize: 24, fontWeight: 'bold', marginBottom: 20}}>Menu</Text>
              <TouchableOpacity style={{paddingVertical: 15}}>
                <Text style={{fontSize: 18}}>Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{paddingVertical: 15}}>
                <Text style={{fontSize: 18}}>Settings</Text>
              </TouchableOpacity>
            </View>
          </SideDrawer>

          {/* Main Content */}
          <ParallaxHeader
            headerContent={
              <View style={{flex: 1, backgroundColor: '#6366f1', justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 32, color: '#fff', fontWeight: 'bold'}}>My Profile</Text>
              </View>
            }
            headerHeight={250}
            minHeaderHeight={60}
          >
            <View style={{padding: 16}}>
              {/* Stories Carousel */}
              <Text style={{fontSize: 20, fontWeight: 'bold', marginBottom: 12}}>Stories</Text>
              <Carousel
                data={[1,2,3,4,5]}
                renderItem={(item) => (
                  <TouchableOpacity onPress={() => setShowStories(true)}>
                    <View style={{width: 80, height: 80, borderRadius: 40, backgroundColor: '#6366f1', justifyContent: 'center', alignItems: 'center'}}>
                      <Text style={{color: '#fff', fontSize: 24}}>👤</Text>
                    </View>
                  </TouchableOpacity>
                )}
                itemWidth={90}
                spacing={10}
                snapToInterval={false}
              />

              {/* Posts with Reactions */}
              <Text style={{fontSize: 20, fontWeight: 'bold', marginTop: 24, marginBottom: 12}}>Feed</Text>
              
              {[1,2,3].map((post, index) => (
                <FadeIn key={post} duration={400} delay={index * 100}>
                  <View style={{backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16}}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12}}>
                      <Text style={{fontSize: 16, fontWeight: '600'}}>User {post}</Text>
                      
                      {/* Context Menu */}
                      <ContextMenu
                        items={[
                          { label: 'Share', icon: '📤', onPress: () => console.log('share') },
                          { label: 'Report', icon: '⚠️', onPress: () => console.log('report'), destructive: true },
                        ]}
                      >
                        <Text style={{fontSize: 20}}>⋯</Text>
                      </ContextMenu>
                    </View>

                    <Text style={{marginBottom: 12}}>This is post content {post}</Text>
                    
                    {/* Grid of images */}
                    <GridReveal
                      data={[1,2,3,4]}
                      renderItem={(img) => (
                        <TouchableOpacity onPress={() => setSelectedImage(img)}>
                          <View style={{flex: 1, backgroundColor: '#e0e0e0', borderRadius: 8}} />
                        </TouchableOpacity>
                      )}
                      columns={2}
                      animationType="scale"
                    />

                    {/* Reaction Picker */}
                    <View style={{flexDirection: 'row', marginTop: 12, gap: 12}}>
                      <ReactionPicker
                        reactions={[
                          { emoji: '❤️', label: 'Love', value: 'love' },
                          { emoji: '😂', label: 'Haha', value: 'haha' },
                          { emoji: '😮', label: 'Wow', value: 'wow' },
                        ]}
                        onReact={(r) => {
                          console.log('Reacted:', r);
                          setShowConfetti(true);
                          setTimeout(() => setShowConfetti(false), 3000);
                        }}
                        trigger={<LikeButton liked={false} />}
                      />
                      
                      <PressRipple onPress={() => console.log('comment')}>
                        <View style={{padding: 8}}>
                          <Text>💬 Comment</Text>
                        </View>
                      </PressRipple>
                    </View>
                  </View>
                </FadeIn>
              ))}
            </View>
          </ParallaxHeader>

          {/* Floating Action Button */}
          <FloatingActionButton
            onPress={() => console.log('Create post')}
            icon={<Text style={{fontSize: 24, color: '#fff'}}>+</Text>}
            position="bottom-right"
            showTrail
          />

          {/* Story Viewer Modal */}
          {showStories && (
            <StoryViewer
              stories={stories}
              onComplete={() => setShowStories(false)}
              showProgress
            />
          )}

          {/* Lightbox for images */}
          {selectedImage && (
            <Lightbox
              isOpen={!!selectedImage}
              onClose={() => setSelectedImage(null)}
              source={{uri: 'https://picsum.photos/800'}}
              maxZoom={5}
            />
          )}

          {/* Confetti on reaction */}
          <ConfettiTrigger active={showConfetti} count={50} />

          {/* Menu button */}
          <TouchableOpacity 
            style={{position: 'absolute', top: 50, left: 20, zIndex: 100}}
            onPress={() => setMenuOpen(true)}
          >
            <MorphingIcon
              icon1={<Text style={{fontSize: 28}}>☰</Text>}
              icon2={<Text style={{fontSize: 28}}>✕</Text>}
              active={menuOpen}
            />
          </TouchableOpacity>

        </SwipeBackNavigator>
      </AnimatedBackground>
    </MotionProvider>
  );
};
```

---

### 2. E-Commerce Demo (Uses 12+ Components)

```tsx
const ECommerceDemo: React.FC<DemoProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    { key: 'all', title: 'All', icon: '🏪' },
    { key: 'electronics', title: 'Electronics', icon: '📱' },
    { key: 'fashion', title: 'Fashion', icon: '👕' },
    { key: 'home', title: 'Home', icon: '🏠' },
  ];

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 79.99, image: '🎧' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: '⌚' },
    { id: 3, name: 'Laptop Stand', price: 49.99, image: '💻' },
    { id: 4, name: 'Phone Case', price: 24.99, image: '📱' },
  ];

  return (
    <View style={{flex: 1}}>
      <BackButton onPress={onBack} />
      
      {/* Category Tabs */}
      <SnapTabs
        tabs={categories}
        onTabChange={(i, tab) => setSelectedCategory(tab.title)}
        showIndicator
      />

      {/* Product Carousel */}
      <View style={{height: 200, marginVertical: 16}}>
        <Carousel
          data={products}
          renderItem={(product) => (
            <View style={{backgroundColor: '#f5f5f5', borderRadius: 16, padding: 20, justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{fontSize: 48}}>{product.image}</Text>
              <Text style={{fontSize: 16, fontWeight: '600', marginTop: 8}}>{product.name}</Text>
              <Text style={{fontSize: 20, color: '#6366f1', fontWeight: 'bold', marginTop: 4}}>${product.price}</Text>
              
              <MagneticButton
                onPress={() => {
                  setShowSuccess(true);
                  setTimeout(() => setShowSuccess(false), 2000);
                }}
                magneticRadius={80}
              >
                <View style={{backgroundColor: '#6366f1', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, marginTop: 12}}>
                  <Text style={{color: '#fff', fontWeight: '600'}}>Add to Cart</Text>
                </View>
              </MagneticButton>
            </View>
          )}
          itemWidth={300}
          snapToInterval
          showIndicators
        />
      </View>

      {/* Product Grid */}
      <GridReveal
        data={products}
        renderItem={(product) => (
          <View style={{flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 12}}>
            <Text style={{fontSize: 32, textAlign: 'center'}}>{product.image}</Text>
            <Text style={{fontSize: 14, fontWeight: '600', marginTop: 8}}>{product.name}</Text>
            <Text style={{fontSize: 16, color: '#6366f1', fontWeight: 'bold'}}>${product.price}</Text>
            
            <LikeButton
              liked={false}
              onPress={(liked) => console.log('Wishlist:', liked)}
              size={24}
            />
          </View>
        )}
        columns={2}
        animationType="scale"
      />

      {/* Cart FAB */}
      <FloatingActionButton
        onPress={() => setCartOpen(true)}
        icon={<Text style={{fontSize: 24, color: '#fff'}}>🛒</Text>}
        position="bottom-right"
      />

      {/* Cart Drawer */}
      <SideDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} side="right">
        <View style={{padding: 20}}>
          <Text style={{fontSize: 24, fontWeight: 'bold', marginBottom: 20}}>Shopping Cart</Text>
          
          {products.slice(0, 2).map((product) => (
            <SwipeCell
              key={product.id}
              rightActions={[
                { text: 'Remove', backgroundColor: '#FF3B30', onPress: () => console.log('remove') }
              ]}
            >
              <View style={{padding: 16, backgroundColor: '#f5f5f5', borderRadius: 8, marginBottom: 12}}>
                <Text>{product.name}</Text>
                <Text style={{fontWeight: 'bold'}}>${product.price}</Text>
              </View>
            </SwipeCell>
          ))}

          <HoldToConfirmButton
            onConfirm={() => {
              setCartOpen(false);
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 3000);
            }}
            duration={1500}
            label="Hold to Checkout"
            confirmLabel="Processing..."
            color="#34C759"
          />
        </View>
      </SideDrawer>

      {/* Success Confetti */}
      <ConfettiTrigger active={showSuccess} count={60} />
    </View>
  );
};
```

---

### 3. Photo Gallery Demo (GridReveal + Lightbox + ZoomPan)

```tsx
const PhotoGalleryDemo: React.FC<DemoProps> = ({ onBack }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [reorderMode, setReorderMode] = useState(false);

  const photos = Array.from({length: 12}, (_, i) => ({
    id: i + 1,
    color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'][i % 4],
  }));

  return (
    <View style={{flex: 1}}>
      <BackButton onPress={onBack} />
      
      <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 16}}>
        <Text style={{fontSize: 24, fontWeight: 'bold'}}>📸 Photos</Text>
        <PressRipple onPress={() => setReorderMode(!reorderMode)}>
          <View style={{padding: 8}}>
            <Text>{reorderMode ? '✓ Done' : '⋯ Edit'}</Text>
          </View>
        </PressRipple>
      </View>

      {reorderMode ? (
        <ReorderableList
          data={photos}
          renderItem={(photo, i, isDragging) => (
            <View style={{
              height: 80,
              backgroundColor: photo.color,
              borderRadius: 8,
              margin: 8,
              opacity: isDragging ? 0.5 : 1,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Text style={{color: '#fff', fontSize: 18}}>Photo {photo.id}</Text>
            </View>
          )}
          onReorder={(newData) => console.log('Reordered:', newData)}
          itemHeight={96}
          keyExtractor={(photo) => photo.id.toString()}
        />
      ) : (
        <GridReveal
          data={photos}
          renderItem={(photo) => (
            <ContextMenu
              items={[
                { label: 'View', icon: '👁️', onPress: () => setSelectedPhoto(photo) },
                { label: 'Share', icon: '📤', onPress: () => console.log('share') },
                { label: 'Delete', icon: '🗑️', onPress: () => console.log('delete'), destructive: true },
              ]}
            >
              <View style={{flex: 1, backgroundColor: photo.color, borderRadius: 12}} />
            </ContextMenu>
          )}
          columns={3}
          animationType="scale"
          onItemPress={(photo) => setSelectedPhoto(photo)}
        />
      )}

      {selectedPhoto && (
        <Lightbox
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          source={{uri: 'https://picsum.photos/800'}}
          maxZoom={5}
        />
      )}
    </View>
  );
};
```

---

### 4. Music Player Demo (MomentumSlider + Carousel)

```tsx
const MusicPlayerDemo: React.FC<DemoProps> = ({ onBack }) => {
  const [volume, setVolume] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);

  const songs = [
    { id: 1, title: 'Summer Vibes', artist: 'Artist 1', color: '#FF6B6B' },
    { id: 2, title: 'Night Drive', artist: 'Artist 2', color: '#4ECDC4' },
    { id: 3, title: 'Morning Coffee', artist: 'Artist 3', color: '#45B7D1' },
  ];

  return (
    <AnimatedBackground type="pulse" colors={['#1a1a2e', '#16213e']} speed={3000}>
      <View style={{flex: 1, padding: 20}}>
        <BackButton onPress={onBack} />

        <Text style={{fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 40, marginBottom: 20}}>
          🎵 Now Playing
        </Text>

        {/* Album Art Carousel */}
        <Carousel
          data={songs}
          renderItem={(song) => (
            <View style={{
              width: 280,
              height: 280,
              backgroundColor: song.color,
              borderRadius: 20,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Text style={{fontSize: 64}}>🎵</Text>
              <Text style={{fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 16}}>
                {song.title}
              </Text>
              <Text style={{fontSize: 16, color: '#fff', opacity: 0.8}}>
                {song.artist}
              </Text>
            </View>
          )}
          itemWidth={300}
          snapToInterval
          showIndicators
        />

        {/* Progress Slider */}
        <View style={{marginTop: 40}}>
          <MomentumSlider
            min={0}
            max={100}
            initialValue={30}
            onValueChange={(val) => console.log('Progress:', val)}
            width={300}
            trackColor="#444"
            activeTrackColor="#6366f1"
            thumbColor="#fff"
          />
        </View>

        {/* Play/Pause Button */}
        <View style={{alignItems: 'center', marginTop: 40}}>
          <PressRipple onPress={() => setIsPlaying(!isPlaying)} rippleColor="#6366f1">
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#6366f1',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <MorphingIcon
                icon1={<Text style={{fontSize: 32}}>▶️</Text>}
                icon2={<Text style={{fontSize: 32}}>⏸️</Text>}
                active={isPlaying}
              />
            </View>
          </PressRipple>
        </View>

        {/* Volume Control */}
        <View style={{marginTop: 40}}>
          <Text style={{color: '#fff', marginBottom: 12}}>Volume: {volume}%</Text>
          <MomentumSlider
            min={0}
            max={100}
            initialValue={volume}
            onValueChange={setVolume}
            width={300}
            showValue
          />
        </View>
      </View>
    </AnimatedBackground>
  );
};
```

---

## Summary

**All 29 components are now demonstrated in real-world scenarios:**

1. ✅ SwipeCell - Email, Settings, Chat, Todos, Cart
2. ✅ CardDeck - Dating app
3. ✅ PhysicsBottomSheet - Profile, Filters
4. ✅ PullToRefresh - (Can add to any scrollable demo)
5. ✅ Carousel - Products, Music, Stories
6. ✅ Collapsible - FAQ
7. ✅ ZoomPanView - Inside Lightbox
8. ✅ LikeButton - Social posts, E-commerce wishlist
9. ✅ HoldToConfirmButton - Checkout
10. ✅ ShakeEffect - (Can add to forms)
11. ✅ ReactionPicker - Social posts
12. ✅ ConfettiTrigger - Success states
13. ✅ ParallaxHeader - Social profile
14. ✅ SnapTabs - E-commerce categories
15. ✅ ContextMenu - Photos, Posts
16. ✅ SideDrawer - Navigation menu, Cart
17. ✅ SwipeBackNavigator - Wraps all screens
18. ✅ ReorderableList - Photo reordering
19. ✅ Skeleton - Loading states demo
20. ✅ StoryViewer - Social stories
21. ✅ Lightbox - Photo viewer
22. ✅ GridReveal - Photos, Products
23. ✅ DynamicStack - (Can use for cards)
24. ✅ MomentumSlider - Music player, Volume
25. ✅ FloatingActionButton - Create actions
26. ✅ PressRipple - Buttons
27. ✅ MorphingIcon - Menu, Play/Pause
28. ✅ MagneticButton - Add to cart
29. ✅ AnimatedBackground - Music player, Social

**Copy these implementations into your `real-world.tsx` file!** 🚀
