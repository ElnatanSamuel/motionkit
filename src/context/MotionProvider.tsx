import React, { createContext, useContext, ReactNode } from 'react';
import type { MotionTheme, SpringConfig, TimingConfig } from '../types';

/**
 * Default motion theme with sensible defaults
 */
const defaultTheme: MotionTheme = {
  // Spring configurations
  springs: {
    gentle: { damping: 20, stiffness: 120 },
    default: { damping: 15, stiffness: 200 },
    snappy: { damping: 10, stiffness: 300 },
    bouncy: { damping: 8, stiffness: 400 },
  },
  
  // Timing configurations
  timings: {
    fast: { duration: 200 },
    default: { duration: 300 },
    slow: { duration: 500 },
    verySlow: { duration: 800 },
  },
  
  // Animation durations
  durations: {
    instant: 0,
    fast: 150,
    normal: 300,
    slow: 500,
    verySlow: 800,
  },
  
  // Easing presets (for withTiming)
  easings: {
    linear: undefined, // Linear easing
    easeIn: undefined,
    easeOut: undefined,
    easeInOut: undefined,
  },
  
  // Gesture thresholds
  gestures: {
    swipeThreshold: 0.4,
    swipeVelocity: 500,
    panThreshold: 10,
    longPressDelay: 500,
  },
  
  // Animation presets
  animations: {
    fadeIn: {
      type: 'timing',
      timingConfig: { duration: 300 },
    },
    slideIn: {
      type: 'spring',
      springConfig: { damping: 15, stiffness: 200 },
    },
    scaleIn: {
      type: 'spring',
      springConfig: { damping: 12, stiffness: 180 },
    },
    bounce: {
      type: 'spring',
      springConfig: { damping: 8, stiffness: 400 },
    },
  },
  
  // Accessibility settings
  accessibility: {
    reduceMotion: false,
    hapticFeedback: true,
  },
};

/**
 * Motion context
 */
interface MotionContextValue {
  theme: MotionTheme;
  updateTheme: (theme: Partial<MotionTheme>) => void;
  getSpring: (preset: keyof MotionTheme['springs']) => SpringConfig;
  getTiming: (preset: keyof MotionTheme['timings']) => TimingConfig;
  getDuration: (preset: keyof MotionTheme['durations']) => number;
}

const MotionContext = createContext<MotionContextValue | undefined>(undefined);

/**
 * MotionProvider props
 */
interface MotionProviderProps {
  children: ReactNode;
  theme?: Partial<MotionTheme>;
}

/**
 * MotionProvider - Global motion configuration provider
 * 
 * Wrap your app with this provider to customize motion behavior globally.
 * 
 * @example
 * ```tsx
 * <MotionProvider theme={{ 
 *   springs: { default: { damping: 20, stiffness: 300 } },
 *   durations: { normal: 400 }
 * }}>
 *   <App />
 * </MotionProvider>
 * ```
 */
export const MotionProvider: React.FC<MotionProviderProps> = ({ 
  children, 
  theme: customTheme 
}) => {
  const [theme, setTheme] = React.useState<MotionTheme>({
    ...defaultTheme,
    ...customTheme,
    springs: { ...defaultTheme.springs, ...customTheme?.springs },
    timings: { ...defaultTheme.timings, ...customTheme?.timings },
    durations: { ...defaultTheme.durations, ...customTheme?.durations },
    gestures: { ...defaultTheme.gestures, ...customTheme?.gestures },
    animations: { ...defaultTheme.animations, ...customTheme?.animations },
    accessibility: { ...defaultTheme.accessibility, ...customTheme?.accessibility },
  });

  const updateTheme = React.useCallback((newTheme: Partial<MotionTheme>) => {
    setTheme(prev => ({
      ...prev,
      ...newTheme,
      springs: { ...prev.springs, ...newTheme.springs },
      timings: { ...prev.timings, ...newTheme.timings },
      durations: { ...prev.durations, ...newTheme.durations },
      gestures: { ...prev.gestures, ...newTheme.gestures },
      animations: { ...prev.animations, ...newTheme.animations },
      accessibility: { ...prev.accessibility, ...newTheme.accessibility },
    }));
  }, []);

  const getSpring = React.useCallback((preset: keyof MotionTheme['springs']): SpringConfig => {
    return theme.springs[preset] || theme.springs.default;
  }, [theme]);

  const getTiming = React.useCallback((preset: keyof MotionTheme['timings']): TimingConfig => {
    return theme.timings[preset] || theme.timings.default;
  }, [theme]);

  const getDuration = React.useCallback((preset: keyof MotionTheme['durations']): number => {
    return theme.durations[preset] || theme.durations.normal;
  }, [theme]);

  const value: MotionContextValue = {
    theme,
    updateTheme,
    getSpring,
    getTiming,
    getDuration,
  };

  return (
    <MotionContext.Provider value={value}>
      {children}
    </MotionContext.Provider>
  );
};

/**
 * useMotion hook - Access motion theme and utilities
 * 
 * @example
 * ```tsx
 * const { theme, getSpring, getDuration } = useMotion();
 * 
 * const springConfig = getSpring('bouncy');
 * const duration = getDuration('fast');
 * ```
 */
export const useMotion = (): MotionContextValue => {
  const context = useContext(MotionContext);
  
  if (!context) {
    // Return default theme if provider not found
    return {
      theme: defaultTheme,
      updateTheme: () => console.warn('MotionProvider not found. Wrap your app with <MotionProvider>'),
      getSpring: (preset) => defaultTheme.springs[preset] || defaultTheme.springs.default,
      getTiming: (preset) => defaultTheme.timings[preset] || defaultTheme.timings.default,
      getDuration: (preset) => defaultTheme.durations[preset] || defaultTheme.durations.normal,
    };
  }
  
  return context;
};

/**
 * useSpringConfig hook - Get spring config from theme
 * 
 * @example
 * ```tsx
 * const springConfig = useSpringConfig('bouncy');
 * translateX.value = withSpring(100, springConfig);
 * ```
 */
export const useSpringConfig = (preset: keyof MotionTheme['springs'] = 'default'): SpringConfig => {
  const { getSpring } = useMotion();
  return getSpring(preset);
};

/**
 * useTimingConfig hook - Get timing config from theme
 * 
 * @example
 * ```tsx
 * const timingConfig = useTimingConfig('fast');
 * opacity.value = withTiming(1, timingConfig);
 * ```
 */
export const useTimingConfig = (preset: keyof MotionTheme['timings'] = 'default'): TimingConfig => {
  const { getTiming } = useMotion();
  return getTiming(preset);
};

/**
 * useAnimationDuration hook - Get duration from theme
 * 
 * @example
 * ```tsx
 * const duration = useAnimationDuration('slow');
 * <FadeIn duration={duration}>...</FadeIn>
 * ```
 */
export const useAnimationDuration = (preset: keyof MotionTheme['durations'] = 'normal'): number => {
  const { getDuration } = useMotion();
  return getDuration(preset);
};

/**
 * withMotionTheme HOC - Wrap component with motion theme access
 * 
 * @example
 * ```tsx
 * const MyComponent = withMotionTheme(({ theme }) => {
 *   return <View>...</View>;
 * });
 * ```
 */
export function withMotionTheme<P extends object>(
  Component: React.ComponentType<P & { theme: MotionTheme }>
): React.FC<P> {
  return (props: P) => {
    const { theme } = useMotion();
    return <Component {...props} theme={theme} />;
  };
}
