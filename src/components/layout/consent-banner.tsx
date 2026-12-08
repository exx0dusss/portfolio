"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore } from "react";

import { POP } from "@/components/motion/springs";
import { Button } from "@/components/ui/button";
import { CookieIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n";
import {
  closeConsent,
  consentOpen,
  pinConsent,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent";

/** The first appearance waits for the hero's own entrance to finish. */
const FIRST_DELAY = 1.2;
/** How long the thank-you holds before the card leaves. */
const THANKS_MS = 1400;
/** Leaving accelerates away: the reverse of the entrance's ease-out. */
const EXIT = { duration: 0.28, ease: [0.5, 0, 0.75, 0] } as const;

/**
 * Asks once whether Google Analytics may set its cookies. A small card in
 * the bottom-left corner (the back-to-top button owns the right), shown
 * until the visitor picks; the footer's "Cookie settings" brings it back.
 * Rendered after hydration, so the static HTML never carries it.
 *
 * Motion: the card rises out of a soft blur, the cookie tips in on a
 * spring, then the copy and the buttons follow. Accepting swaps the
 * buttons for a thank-you whose check draws itself, then the card drops
 * away; declining just lets it go. Reduced motion keeps only the fades.
 *
 *   <ConsentBanner dict={dict.consent} />
 */
export function ConsentBanner({ dict }: { dict: Dictionary["consent"] }) {
  // closed on the server and in the first client render, then the saved choice
  const open = useSyncExternalStore(subscribeConsent, consentOpen, () => false);
  const reduce = useReducedMotion();
  const [thanked, setThanked] = useState(false);
  // reopened from the footer, it answers at once
  const [seen, setSeen] = useState(false);
  const delay = seen ? 0 : FIRST_DELAY;

  const accept = () => {
    pinConsent();
    saveConsent("granted");
    setThanked(true);
    window.setTimeout(closeConsent, THANKS_MS);
  };
  const decline = () => {
    saveConsent("denied");
    closeConsent();
  };

  // a part that follows the card in, `step` beats behind it
  const follow = (step: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { delay } } }
      : {
          initial: { opacity: 0, y: 8 },
          animate: {
            opacity: 1,
            y: 0,
            transition: { ...POP, delay: delay + 0.1 + step * 0.07 },
          },
        };

  return (
    <AnimatePresence onExitComplete={() => setThanked(false)}>
      {open && (
        <motion.section
          key="consent"
          data-slot="consent-banner"
          aria-label={dict.label}
          className="fixed bottom-corner left-6 z-40 flex max-w-measure origin-bottom-left flex-col gap-3 rounded-card border border-line-strong bg-card p-4 text-13.5 text-fg-dim shadow-float max-phone:right-17 max-phone:bottom-corner-phone max-phone:left-4 max-phone:max-w-none print:hidden"
          initial={
            reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96, filter: "blur(6px)" }
          }
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: { duration: 0.6, ease: POP.ease, delay },
          }}
          exit={
            reduce
              ? { opacity: 0, transition: EXIT }
              : { opacity: 0, y: 14, scale: 0.97, filter: "blur(4px)", transition: EXIT }
          }
          onAnimationComplete={() => setSeen(true)}
        >
          <div className="flex items-start gap-3">
            <motion.span
              aria-hidden
              className="grid size-7.5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink [&_svg]:size-4.5"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5, rotate: -40 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
                transition: reduce
                  ? { delay }
                  : { type: "spring", stiffness: 380, damping: 14, delay: delay + 0.12 },
              }}
            >
              <CookieIcon weight="duotone" />
            </motion.span>
            <motion.p className="m-0 pt-1" {...follow(0)}>
              {dict.text}
            </motion.p>
          </div>

          {/* both states share one grid cell, and the buttons stay mounted
              (faded and inert) under the thank-you, so the card keeps its
              height */}
          <div className="grid">
            <motion.div
              className="col-start-1 row-start-1 flex gap-2 pl-10.5"
              inert={thanked}
              {...follow(1)}
              {...(thanked && {
                animate: reduce
                  ? { opacity: 0, transition: { duration: 0.15 } }
                  : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.2 } },
              })}
            >
              <Button size="sm" onClick={accept}>
                {dict.accept}
              </Button>
              <Button size="sm" variant="ghost" onClick={decline}>
                {dict.decline}
              </Button>
            </motion.div>
            <AnimatePresence>
              {thanked && (
                <motion.p
                  key="thanks"
                  role="status"
                  className="col-start-1 row-start-1 m-0 flex items-center gap-2 self-center pl-10.5 font-medium text-fg"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { ...POP, delay: 0.08 } }}
                >
                  <svg viewBox="0 0 16 16" className="size-4 text-accent-ink" aria-hidden>
                    <motion.path
                      d="M3 8.5 6.5 12 13 4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: reduce ? 1 : 0 }}
                      animate={{
                        pathLength: 1,
                        transition: { duration: 0.4, ease: POP.ease, delay: 0.12 },
                      }}
                    />
                  </svg>
                  {dict.thanks}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/** The footer link that reopens the banner, so a choice can be changed. */
export function ConsentSettingsLink({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" data-slot="consent-settings" className={className} onClick={pinConsent}>
      {label}
    </button>
  );
}
