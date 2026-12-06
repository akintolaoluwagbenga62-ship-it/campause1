/**
 * SITE CONFIGURATION — Campause
 * -----------------------------------------------------------------------------
 * Single source of truth for identity, copy and every link on the page.
 *
 * IMPORTANT: the store URLs are intentionally empty. Nothing on the page invents
 * an app-store listing. While a URL is empty its button renders in an honest
 * "coming soon" state instead of pointing somewhere fake or dead — fill these in
 * and the buttons become real links with no other code changes.
 */

/** ⚠️ Replace with the verified App Store listing when the iOS app is live. */
export const APPLE_STORE_URL: string = ''

/** ⚠️ Replace with the verified Google Play listing when the Android app is live. */
export const ANDROID_STORE_URL: string = ''

export const storeLinks = {
  apple: APPLE_STORE_URL.trim(),
  android: ANDROID_STORE_URL.trim(),
} as const

export const site = {
  name: 'Campause',
  /** Used for the brand lockup so the two halves can be coloured separately. */
  wordmark: { first: 'Cam', second: 'pause' },
  tagline: 'The campus events app.',
  headline: 'Campus life, minus the guesswork.',
  description:
    'Campause brings every campus event into one place — discover what is on, get your ticket in seconds, and keep up with the people behind it.',
  email: 'hello@campause.app',
  location: 'Obafemi Awolowo University, Ile-Ife',

  /**
   * Social links are only listed here once they are verified and real.
   * An empty array renders no social icons at all, rather than fake ones.
   */
  socials: [] as Array<{ label: string; href: string }>,
} as const

export type NavItem = { label: string; href: string }

export const navItems: NavItem[] = [
  { label: 'Why Campause', href: '#why' },
  { label: 'How it works', href: '#how' },
  { label: 'Download', href: '#download' },
  { label: 'Contact', href: '#contact' },
]
