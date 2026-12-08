/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * One motion system for the whole site, matching --ease-standard and the
 * --t-* durations in index.css.
 *
 * Rules this encodes:
 *  - one easing curve everywhere;
 *  - entrances are 400ms and rise 10px, not 700ms and 30px;
 *  - staggers are 50ms and stop after six items, so a long grid does not
 *    leave the last card waiting;
 *  - only opacity and transform are ever animated.
 */

/** The site's single easing curve. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** Hover, press, toggles. */
  hover: 0.15,
  /** Menus, dropdowns, modals. */
  overlay: 0.2,
  /** Entrances. */
  enter: 0.4,
} as const;

/** Viewport trigger shared by every reveal, so sections wake at the same point. */
export const VIEWPORT = { once: true, margin: '-15% 0px' } as const;

/** A section or card rising into place. */
export const riseIn = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.enter, ease: EASE },
} as const;

/** Nth item of a grid: same rise, staggered, capped at six steps. */
export function riseInAt(index: number) {
  return {
    ...riseIn,
    transition: {
      duration: DURATION.enter,
      delay: Math.min(index, 5) * 0.05,
      ease: EASE,
    },
  };
}
