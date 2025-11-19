/**
 * Core types for MotionKit
 */

import type { ViewStyle } from 'react-native';
import type { EasingFunction } from 'react-native-reanimated';

/**
 * Animation configuration options
 */
export interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: EasingFunction;
  loop?: boolean;
  reverse?: boolean;
}

/**
 * Gesture configuration options
 */
export interface GestureConfig {
  enabled?: boolean;
  minDistance?: number;
  maxDistance?: number;
  direction?: 'horizontal' | 'vertical' | 'both';
}

/**
 * Motion component props
 */
export interface MotionProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  animate?: AnimationConfig;
  gesture?: GestureConfig;
}

/**
 * Spring animation configuration
 */
export interface SpringConfig {
  damping?: number;
  mass?: number;
  stiffness?: number;
  overshootClamping?: boolean;
  restDisplacementThreshold?: number;
  restSpeedThreshold?: number;
}

/**
 * Timing animation configuration
 */
export interface TimingConfig {
  duration?: number;
  easing?: EasingFunction;
}

export type AnimationType = 'spring' | 'timing' | 'decay';

/**
 * Drag hook configuration
 */
export interface UseDragConfig {
  boundaries?: {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
  };
  axis?: 'x' | 'y' | 'both';
  enabled?: boolean;
}

/**
 * Snap hook configuration
 */
export interface UseSnapConfig {
  points: number[];
  axis?: 'x' | 'y';
  springConfig?: SpringConfig;
}

/**
 * Fling hook configuration
 */
export interface UseFlingConfig {
  velocity?: number;
  direction?: 'horizontal' | 'vertical' | 'both';
  decay?: number;
  clamp?: [number, number];
}

/**
 * FadeIn hook configuration
 */
export interface UseFadeInConfig {
  duration?: number;
  delay?: number;
  easing?: EasingFunction;
}

/**
 * Animation preset for enter/exit animations
 */
export interface AnimationPreset {
  type?: 'spring' | 'timing';
  duration?: number;
  springConfig?: SpringConfig;
  timingConfig?: TimingConfig;
}

/**
 * SwipeCell action configuration
 */
export interface SwipeAction {
  text: string;
  backgroundColor: string;
  color?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  width?: number;
}

/**
 * SwipeCell component props
 */
export interface SwipeCellProps {
  children: React.ReactNode;
  leftActions?: SwipeAction[];
  rightActions?: SwipeAction[];
  threshold?: number;
  springConfig?: SpringConfig;
  enabled?: boolean;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  style?: ViewStyle;
}

/**
 * CardDeck component props
 */
export interface CardDeckProps {
  data: any[];
  renderCard: (item: any, index: number) => React.ReactNode;
  onSwipeLeft?: (item: any, index: number) => void;
  onSwipeRight?: (item: any, index: number) => void;
  onSwipeTop?: (item: any, index: number) => void;
  swipeThreshold?: number;
  rotationMultiplier?: number;
  scaleMultiplier?: number;
  stackSize?: number;
  cardStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  enterAnimation?: AnimationPreset;
  exitAnimation?: AnimationPreset;
  dragBoundaries?: {
    maxX?: number;
    maxY?: number;
  };
}

/**
 * PhysicsBottomSheet component props
 */
export interface PhysicsBottomSheetProps {
  children: React.ReactNode;
  isOpen: boolean;
  snapPoints: number[];
  initialSnap?: number;
  springConfig?: SpringConfig;
  backdropOpacity?: number;
  enableBackdrop?: boolean;
  onClose?: () => void;
  onChange?: (index: number) => void;
  style?: ViewStyle;
  handleStyle?: ViewStyle;
  backdropStyle?: ViewStyle;
  enablePanDownToClose?: boolean;
  enterAnimation?: AnimationPreset;
  exitAnimation?: AnimationPreset;
  disableSpring?: boolean;
  hideHandle?: boolean;
  closeIcon?: React.ReactNode;
  closeIconPosition?: 'top-left' | 'top-right';
  closeIconStyle?: ViewStyle;
  onCloseIconPress?: () => void;
}

/**
 * PullToRefresh component props
 */
export interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh?: () => Promise<void>;
  refreshing?: boolean;
  tintColor?: string;
  threshold?: number;
}

/**
 * Collapsible component props
 */
export interface CollapsibleProps {
  children: React.ReactNode;
  collapsed?: boolean;
  duration?: number;
  style?: ViewStyle;
}

/**
 * Skeleton component props
 */
export interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  backgroundColor?: string;
  highlightColor?: string;
  duration?: number;
  style?: ViewStyle;
}

/**
 * Motion theme configuration
 */
export interface MotionTheme {
  springs: {
    gentle: SpringConfig;
    default: SpringConfig;
    snappy: SpringConfig;
    bouncy: SpringConfig;
  };
  timings: {
    fast: TimingConfig;
    default: TimingConfig;
    slow: TimingConfig;
    verySlow: TimingConfig;
  };
  durations: {
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    verySlow: number;
  };
  easings?: {
    linear?: any;
    easeIn?: any;
    easeOut?: any;
    easeInOut?: any;
  };
  gestures: {
    swipeThreshold: number;
    swipeVelocity: number;
    panThreshold: number;
    longPressDelay: number;
  };
  animations: {
    fadeIn: AnimationPreset;
    slideIn: AnimationPreset;
    scaleIn: AnimationPreset;
    bounce: AnimationPreset;
  };
  accessibility: {
    reduceMotion: boolean;
    hapticFeedback: boolean;
  };
}
