/** GA4 web stream for tymurmustafaiev.com. */
export const GA_ID = "G-69W4BSBVV4";

/** localStorage key for the visitor's analytics choice: "granted" or
 *  "denied". Absent means they haven't chosen, so the banner shows. */
export const CONSENT_KEY = "analytics-consent";

/** Fired on window when the banner should open or close. */
const CONSENT_EVENT = "consent:change";
let reopened = false;

/**
 * Google Consent Mode v2, run in <head> before gtag.js loads. Until the
 * visitor accepts, analytics_storage is denied: GA sets no cookies and sends
 * only anonymous, cookieless pings. Ads signals stay denied for everyone.
 * A saved "granted" applies before the first page_view, so returning
 * visitors are counted with their cookie from the start.
 */
export const CONSENT_SCRIPT = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;var c=null;try{c=localStorage.getItem("${CONSENT_KEY}")}catch(e){}gtag("consent","default",{analytics_storage:c==="granted"?"granted":"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});gtag("js",new Date());gtag("config","${GA_ID}")})()`;

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/** Saves the choice and tells GA at once, without a reload. */
export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // private mode: the choice holds for this page only
  }
  window.gtag?.("consent", "update", { analytics_storage: choice });
  reopened = false;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Shows the banner again (the footer's "Cookie settings"). */
export function reopenConsent() {
  reopened = true;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** For useSyncExternalStore: whether the banner is open. */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}
export const consentOpen = () => reopened || readConsent() === null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
