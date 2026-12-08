/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Gives the single-page site real URLs.
 *
 * - Loading /projects directly scrolls straight to the Projects section.
 * - Clicking a nav item pushes the matching path, so Back and Forward work.
 * - Scrolling rewrites the address bar (replaceState, so it never pollutes
 *   history) and keeps the active nav item in sync.
 * - document.title, the meta description, and the canonical link follow the
 *   active section, so each path looks and shares like its own page.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HOME_ROUTE,
  headerOffset,
  ROUTES,
  routeForPath,
  routeForSection,
  type RouteDef,
} from './routes';

const CANONICAL_ORIGIN = 'https://www.shoeboxinvestments.com';

/**
 * Safety valve: if a programmatic scroll never reaches its target (the section
 * was removed, the page got shorter), scroll-spy takes over again after this.
 */
const SPY_TIMEOUT_MS = 4000;

/** How close to the target counts as arrived, in pixels. */
const ARRIVAL_TOLERANCE = 4;

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

function applyRouteMetadata(route: RouteDef) {
  document.title = route.title;
  setMeta('meta[name="description"]', 'content', route.description);
  setMeta('meta[property="og:title"]', 'content', route.title);
  setMeta('meta[property="og:description"]', 'content', route.description);
  setMeta('meta[name="twitter:title"]', 'content', route.title);
  setMeta('meta[name="twitter:description"]', 'content', route.description);

  const url = route.path === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${route.path}`;
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:url"]', 'content', url);
}

/** Where the page must sit for a section to rest just below the header. */
function targetScrollTop(sectionId: string): number {
  const route = routeForSection(sectionId);
  const el = document.getElementById(sectionId);
  if (route?.path === '/' || !el) return 0;

  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
  return Math.min(Math.max(0, top), maxScroll);
}

function scrollToSection(sectionId: string, behavior: ScrollBehavior) {
  window.scrollTo({ top: targetScrollTop(sectionId), behavior });
}

/** The section currently under the header, used to drive the address bar. */
function visibleSectionId(): string {
  const probe = window.scrollY + headerOffset() + 24;
  let current = HOME_ROUTE.sectionId;

  for (const route of ROUTES) {
    const el = document.getElementById(route.sectionId);
    if (!el) continue;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (top <= probe) current = route.sectionId;
  }

  // Within a screen of the bottom, favour the last section that exists so the
  // final route is reachable even when its section is shorter than the viewport.
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) {
    for (let i = ROUTES.length - 1; i >= 0; i -= 1) {
      if (document.getElementById(ROUTES[i].sectionId)) return ROUTES[i].sectionId;
    }
  }

  return current;
}

export interface SectionRouting {
  /** Section id currently shown, for highlighting navigation. */
  activeSectionId: string;
  /** Navigate to a route path, pushing it onto the history stack. */
  navigate: (path: string) => void;
  /** Navigate by section id instead of path. */
  navigateToSection: (sectionId: string) => void;
}

export default function useSectionRouting(): SectionRouting {
  const initialRoute = routeForPath(window.location.pathname) ?? HOME_ROUTE;
  const [activeSectionId, setActiveSectionId] = useState(initialRoute.sectionId);
  /**
   * A programmatic scroll in flight. Scroll-spy stays quiet until the page
   * actually reaches the target, because a smooth scroll down a tall phone
   * page easily outlasts any fixed timeout — and a spy firing mid-flight would
   * rewrite the address bar to whichever section happened to be passing.
   */
  const pending = useRef<{ sectionId: string; expires: number } | null>(null);
  const frame = useRef(0);

  const goTo = useCallback((route: RouteDef, push: boolean) => {
    pending.current = { sectionId: route.sectionId, expires: Date.now() + SPY_TIMEOUT_MS };
    setActiveSectionId(route.sectionId);
    applyRouteMetadata(route);
    if (push && route.path !== window.location.pathname) {
      window.history.pushState({ sectionId: route.sectionId }, '', route.path);
    }
    scrollToSection(route.sectionId, 'smooth');
  }, []);

  const navigate = useCallback(
    (path: string) => {
      const route = routeForPath(path);
      if (route) goTo(route, true);
    },
    [goTo],
  );

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const route = routeForSection(sectionId);
      if (route) goTo(route, true);
    },
    [goTo],
  );

  // Resolve the entry URL: deep links land on their section, unknown paths
  // fall back to the home route without leaving a dead URL in the bar.
  useEffect(() => {
    const route = routeForPath(window.location.pathname);
    if (!route) {
      window.history.replaceState({ sectionId: HOME_ROUTE.sectionId }, '', HOME_ROUTE.path);
      applyRouteMetadata(HOME_ROUTE);
      return;
    }

    applyRouteMetadata(route);
    if (route.path === '/') return;

    pending.current = { sectionId: route.sectionId, expires: Date.now() + SPY_TIMEOUT_MS };

    // Fonts, images, and the reveal animations all land after first paint, so a
    // single measurement can be tens of pixels out for sections far down the
    // page. Re-measure a few times and correct, and stop the moment the visitor
    // takes over the scroll themselves.
    let cancelled = false;
    const release = () => {
      cancelled = true;
      pending.current = null;
    };
    const manualScrollEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    manualScrollEvents.forEach((type) =>
      window.addEventListener(type, release, { passive: true, once: true }),
    );

    const settle = () => {
      if (cancelled) return;
      scrollToSection(route.sectionId, 'instant');
      pending.current = { sectionId: route.sectionId, expires: Date.now() + SPY_TIMEOUT_MS };
    };

    const raf = requestAnimationFrame(() => requestAnimationFrame(settle));
    const timers = [120, 350, 700, 1200].map((delay) => window.setTimeout(settle, delay));

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
      manualScrollEvents.forEach((type) => window.removeEventListener(type, release));
    };
  }, []);

  // Back / forward.
  useEffect(() => {
    const onPopState = () => {
      const route = routeForPath(window.location.pathname) ?? HOME_ROUTE;
      pending.current = { sectionId: route.sectionId, expires: Date.now() + SPY_TIMEOUT_MS };
      setActiveSectionId(route.sectionId);
      applyRouteMetadata(route);
      scrollToSection(route.sectionId, 'smooth');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll-spy: rewrite the address bar as sections pass under the header.
  useEffect(() => {
    const sync = () => {
      frame.current = 0;

      // A programmatic scroll is still travelling: leave the address bar alone
      // until it lands (or until the safety valve trips).
      const inFlight = pending.current;
      if (inFlight) {
        const arrived =
          Math.abs(window.scrollY - targetScrollTop(inFlight.sectionId)) <= ARRIVAL_TOLERANCE;
        if (!arrived && Date.now() < inFlight.expires) return;
        pending.current = null;
      }

      const sectionId = visibleSectionId();
      const route = routeForSection(sectionId);
      if (!route) return;

      setActiveSectionId((previous) => (previous === sectionId ? previous : sectionId));
      if (route.path !== window.location.pathname) {
        window.history.replaceState({ sectionId }, '', route.path);
        applyRouteMetadata(route);
      }
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(sync);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { activeSectionId, navigate, navigateToSection };
}
