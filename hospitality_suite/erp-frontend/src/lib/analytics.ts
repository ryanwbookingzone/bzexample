/**
 * Analytics Tracking
 * 
 * Centralized analytics service supporting multiple providers
 */

export interface AnalyticsEvent {
  category: string;
  action: string;
  label?: string;
  value?: number;
  metadata?: Record<string, any>;
}

export interface PageViewEvent {
  path: string;
  title?: string;
  referrer?: string;
}

class Analytics {
  private enabled: boolean = false;
  private providers: Set<string> = new Set();

  constructor() {
    // Check if analytics should be enabled (respect DNT, GDPR, etc.)
    this.enabled = this.shouldEnableAnalytics();
  }

  private shouldEnableAnalytics(): boolean {
    // Respect Do Not Track
    if (navigator.doNotTrack === '1') {
      return false;
    }

    // Check if user has consented (GDPR/CCPA)
    const consent = localStorage.getItem('analytics-consent');
    return consent === 'true';
  }

  /**
   * Initialize analytics providers
   */
  init() {
    if (!this.enabled) {
      console.log('[Analytics] Disabled - respecting user privacy');
      return;
    }

    // Initialize Google Analytics 4
    if (process.env.NEXT_PUBLIC_GA_ID) {
      this.initGA4();
    }

    // Initialize Plausible Analytics (privacy-friendly)
    if (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) {
      this.initPlausible();
    }

    // Initialize custom analytics
    this.initCustom();
  }

  private initGA4() {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    if (!gaId) return;

    // Load GA4 script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize GA
    (window as any).dataLayer = (window as any).dataLayer || [];
    function gtag(...args: any[]) {
      (window as any).dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', gaId, {
      page_path: window.location.pathname,
    });

    this.providers.add('ga4');
  }

  private initPlausible() {
    const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
    if (!domain) return;

    // Load Plausible script
    const script = document.createElement('script');
    script.src = 'https://plausible.io/js/script.js';
    script.setAttribute('data-domain', domain);
    script.defer = true;
    document.head.appendChild(script);

    this.providers.add('plausible');
  }

  private initCustom() {
    // Custom analytics endpoint
    this.providers.add('custom');
  }

  /**
   * Track page view
   */
  pageView(event: PageViewEvent) {
    if (!this.enabled) return;

    // GA4
    if (this.providers.has('ga4') && (window as any).gtag) {
      (window as any).gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
        page_path: event.path,
        page_title: event.title,
      });
    }

    // Plausible
    if (this.providers.has('plausible') && (window as any).plausible) {
      (window as any).plausible('pageview');
    }

    // Custom
    if (this.providers.has('custom')) {
      this.sendToCustom('pageview', event);
    }
  }

  /**
   * Track custom event
   */
  event(event: AnalyticsEvent) {
    if (!this.enabled) return;

    // GA4
    if (this.providers.has('ga4') && (window as any).gtag) {
      (window as any).gtag('event', event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        ...event.metadata,
      });
    }

    // Plausible
    if (this.providers.has('plausible') && (window as any).plausible) {
      (window as any).plausible(event.action, {
        props: {
          category: event.category,
          label: event.label,
          ...event.metadata,
        },
      });
    }

    // Custom
    if (this.providers.has('custom')) {
      this.sendToCustom('event', event);
    }
  }

  /**
   * Track user
   */
  identify(userId: string, traits?: Record<string, any>) {
    if (!this.enabled) return;

    // GA4
    if (this.providers.has('ga4') && (window as any).gtag) {
      (window as any).gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
        user_id: userId,
        user_properties: traits,
      });
    }

    // Custom
    if (this.providers.has('custom')) {
      this.sendToCustom('identify', { userId, ...traits });
    }
  }

  /**
   * Send to custom analytics endpoint
   */
  private async sendToCustom(type: string, data: any) {
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data, timestamp: new Date().toISOString() }),
      });
    } catch (error) {
      console.error('[Analytics] Failed to send event:', error);
    }
  }

  /**
   * Enable analytics (after user consent)
   */
  enable() {
    this.enabled = true;
    localStorage.setItem('analytics-consent', 'true');
    this.init();
  }

  /**
   * Disable analytics
   */
  disable() {
    this.enabled = false;
    localStorage.setItem('analytics-consent', 'false');
  }
}

// Export singleton instance
export const analytics = new Analytics();

// Convenience functions
export const trackPageView = (path: string, title?: string) => {
  analytics.pageView({ path, title });
};

export const trackEvent = (category: string, action: string, label?: string, value?: number) => {
  analytics.event({ category, action, label, value });
};

export const trackUser = (userId: string, traits?: Record<string, any>) => {
  analytics.identify(userId, traits);
};

// Common events
export const AnalyticsEvents = {
  // Bookings
  BOOKING_CREATED: { category: 'Booking', action: 'created' },
  BOOKING_UPDATED: { category: 'Booking', action: 'updated' },
  BOOKING_CANCELLED: { category: 'Booking', action: 'cancelled' },
  BOOKING_CHECKED_IN: { category: 'Booking', action: 'checked_in' },

  // User actions
  USER_LOGIN: { category: 'User', action: 'login' },
  USER_LOGOUT: { category: 'User', action: 'logout' },
  USER_SIGNUP: { category: 'User', action: 'signup' },

  // Search
  SEARCH_PERFORMED: { category: 'Search', action: 'performed' },
  FILTER_APPLIED: { category: 'Search', action: 'filter_applied' },

  // Exports
  EXPORT_CSV: { category: 'Export', action: 'csv' },
  EXPORT_PDF: { category: 'Export', action: 'pdf' },

  // Errors
  ERROR_OCCURRED: { category: 'Error', action: 'occurred' },
};

