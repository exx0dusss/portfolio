"use client";

import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n";
import { consentOpen, reopenConsent, saveConsent, subscribeConsent } from "@/lib/consent";

/**
 * Asks once whether Google Analytics may set its cookies. A small bar in the
 * bottom-left corner (the back-to-top button owns the right), shown only
 * until the visitor picks; the footer's "Cookie settings" brings it back.
 * Rendered after hydration, so the static HTML never carries it.
 *
 *   <ConsentBanner dict={dict.consent} />
 */
export function ConsentBanner({ dict }: { dict: Dictionary["consent"] }) {
  // closed on the server and in the first client render, then the saved choice
  const open = useSyncExternalStore(subscribeConsent, consentOpen, () => false);
  if (!open) return null;

  return (
    <section
      data-slot="consent-banner"
      aria-label={dict.label}
      className="fixed bottom-corner left-6 z-40 flex max-w-measure flex-col gap-3 rounded-card border border-line-strong bg-card p-4 text-13.5 text-fg-dim shadow-float max-phone:right-17 max-phone:bottom-corner-phone max-phone:left-4 max-phone:max-w-none print:hidden"
    >
      <p className="m-0">{dict.text}</p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => saveConsent("granted")}>
          {dict.accept}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => saveConsent("denied")}>
          {dict.decline}
        </Button>
      </div>
    </section>
  );
}

/** The footer link that reopens the banner, so a choice can be changed. */
export function ConsentSettingsLink({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      data-slot="consent-settings"
      className={className}
      onClick={reopenConsent}
    >
      {label}
    </button>
  );
}
