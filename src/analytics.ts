/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Google Analytics 4. Uses the site's measurement ID; VITE_GA_MEASUREMENT_ID can
 * override it at build time (set it to "off" to disable).
 */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const measurementId =
  (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || 'G-VBGXMLRJQT';

export function initAnalytics(): void {
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);
}

export function trackEvent(name: string, params?: Record<string, unknown>): void {
  if (typeof window.gtag === 'function') window.gtag('event', name, params);
}
