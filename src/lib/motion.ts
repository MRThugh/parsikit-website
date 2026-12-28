/**
 * ParsiKit Purposeful Motion System
 * Powered by Motion for React (compositor-safe transform & opacity primitives).
 * Honors prefers-reduced-motion globally via <MotionConfig reducedMotion="user">.
 */

import { type Transition, type Variants } from 'motion/react';

export const MOTION_EASE = {
  standard: [0.16, 1, 0.3, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_TRANSITIONS = {
  instant: { duration: 0.01 } satisfies Transition,
  fast: { duration: 0.16, ease: MOTION_EASE.standard } satisfies Transition,
  normal: { duration: 0.24, ease: MOTION_EASE.standard } satisfies Transition,
  gentle: { duration: 0.34, ease: MOTION_EASE.standard } satisfies Transition,
  spring: { type: 'spring', stiffness: 420, damping: 34 } satisfies Transition,
  springSoft: { type: 'spring', stiffness: 320, damping: 30 } satisfies Transition,
} as const;

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: MOTION_TRANSITIONS.normal,
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14, ease: MOTION_EASE.exit },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITIONS.normal,
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: MOTION_EASE.exit },
  },
};

export const panelSwitchVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITIONS.fast,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.12, ease: MOTION_EASE.exit },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.03,
    },
  },
};

export const modalOverlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.18, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14, ease: MOTION_EASE.exit },
  },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: MOTION_TRANSITIONS.normal,
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: 4,
    transition: { duration: 0.14, ease: MOTION_EASE.exit },
  },
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -4, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: MOTION_TRANSITIONS.fast,
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.12, ease: MOTION_EASE.exit },
  },
};

export const tabIndicatorVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: MOTION_TRANSITIONS.spring,
  },
};

/**
 * Returns the OS-appropriate keyboard shortcut label for Search.
 * Defaults to "Ctrl+K" during SSR or on non-Apple platforms.
 */
export function getSearchShortcutLabel(): '⌘K' | 'Ctrl+K' {
  if (typeof navigator === 'undefined') return 'Ctrl+K';
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    '';
  return /mac|iphone|ipad|ipod/i.test(platform) ? '⌘K' : 'Ctrl+K';
}
