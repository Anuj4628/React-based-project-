/**
 * Safe Google Analytics 4 / GTM Event Tracking Helper
 * Tracks phone clicks, WhatsApp clicks, and enquiry form interactions without breaking if GA4 is not yet loaded.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}
