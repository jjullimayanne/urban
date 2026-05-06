'use client';

type EventProperties = Record<string, string | number | boolean | undefined>;

class Analytics {
  private enabled: boolean;

  constructor() {
    this.enabled = typeof window !== 'undefined' && !!process.env.NEXT_PUBLIC_POSTHOG_KEY;
  }

  track(event: string, properties?: EventProperties) {
    if (typeof window === 'undefined') return;

    // PostHog integration
    const posthog = (window as unknown as Record<string, unknown>).posthog as
      | { capture: (event: string, props?: EventProperties) => void }
      | undefined;
    if (posthog?.capture) {
      posthog.capture(event, properties);
    }

    // Always log in dev for debugging
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Analytics] ${event}`, properties);
    }
  }

  // Eventos específicos
  pageView(page: string) {
    this.track('page_view', { page });
  }

  analysisStarted(address: string, category: string) {
    this.track('analysis_started', { address, category });
  }

  analysisCompleted(address: string, category: string, score: number) {
    this.track('analysis_completed', { address, category, score });
  }

  premiumClicked(address: string, category: string) {
    this.track('premium_clicked', { address, category });
  }

  leadCaptured(email: string, source: string) {
    this.track('lead_captured', { email: email.split('@')[1], source });
  }

  purchaseIntentClicked(address: string, category: string, price: number) {
    this.track('purchase_intent_clicked', { address, category, price });
  }

  categorySelected(category: string) {
    this.track('category_selected', { category });
  }
}

export const analytics = new Analytics();
