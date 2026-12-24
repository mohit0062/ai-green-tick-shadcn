import { defaultSettings } from "./site-content";
import { getSetting } from "./settings";

/**
 * Sign-up links in page text and section defaults hold the built-in URL.
 * This swaps that built-in URL for the "Sign-up URL" in Site settings. Any other link is left as it is.
 * Server only. With no setting saved, the result is the same as the input.
 */
/** Same swap for a list of plan cards (each card has a `ctaHref`). */
export async function signupPlans<T extends { ctaHref: string }>(plans: T[]): Promise<T[]> {
  return Promise.all(plans.map(async (p) => ({ ...p, ctaHref: await signupHref(p.ctaHref) })));
}

export async function signupHref(href: string): Promise<string> {
  const base = defaultSettings().signupUrl;
  return href === base ? getSetting("signupUrl", base) : href;
}
