"use client";

import { useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { Lightbox } from "@/components/ui/lightbox";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils/cn";

/** One page of the shop as the old store drew it and as the new one does,
 *  shot a day apart on the live domain. Images are
 *  /projects/salonsvitlo/compare/<id>-before.webp and -after.webp. */
export interface ComparePair {
  id: string;
  device: "desktop" | "phone";
  title: string;
}

type Device = ComparePair["device"];
type Side = "before" | "after";

const SIDES: { side: Side; label: string }[] = [
  { side: "before", label: "Before · Horoshop" },
  { side: "after", label: "After · new storefront" },
];

/** The framed shots' own proportions, so a slot never crops one. */
const RATIO: Record<Device, string> = { desktop: "1784 / 1181", phone: "854 / 1764" };

const src = (id: string, side: Side) => `/projects/salonsvitlo/compare/${id}-${side}.webp`;

/**
 * Before/after pairs, desktop or phone: each page's old and new screenshot
 * side by side, either one opening the fullscreen viewer on that device's
 * whole set, old and new alternating.
 */
export function BeforeAfter({ pairs }: { pairs: ComparePair[] }) {
  const [device, setDevice] = useState<Device>("desktop");
  const [open, setOpen] = useState(-1);
  const shown = pairs.filter((pair) => pair.device === device);
  const slides = shown.flatMap((pair) =>
    SIDES.map(({ side, label }) => ({
      src: src(pair.id, side),
      title: `${pair.title} · ${label}`,
    })),
  );

  return (
    <div data-slot="before-after" className="mt-6">
      <ToggleGroup
        value={[device]}
        onValueChange={([next]) => {
          if (next) setDevice(next as Device);
        }}
        aria-label="Screenshots from"
      >
        <ToggleGroupItem value="desktop">Desktop</ToggleGroupItem>
        <ToggleGroupItem value="phone">Phone</ToggleGroupItem>
      </ToggleGroup>

      <div
        className={cn(
          "mt-5 grid gap-x-5 gap-y-7",
          device === "phone" ? "grid-cols-2 max-phone:grid-cols-1" : "grid-cols-1",
        )}
      >
        {shown.map((pair, at) => (
          <Reveal key={pair.id}>
            <h3 className="m-0 mb-2.5 text-14 font-medium text-fg">{pair.title}</h3>
            <div
              className={cn(
                "grid grid-cols-2 gap-2.5",
                device === "desktop" && "max-phone:grid-cols-1",
              )}
            >
              {SIDES.map(({ side, label }, s) => (
                <figure key={side} className="m-0">
                  <button
                    type="button"
                    className="block w-full cursor-zoom-in border-none bg-transparent p-0"
                    aria-label={`Open “${pair.title}”, ${label}, fullscreen`}
                    onClick={() => setOpen(at * 2 + s)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- framed shots with their own transparent margin; sized by their ratio */}
                    <img
                      src={src(pair.id, side)}
                      alt={`${pair.title} on the ${side === "before" ? "old Horoshop store" : "new storefront"}`}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                      style={{ aspectRatio: RATIO[device] }}
                    />
                  </button>
                  <figcaption
                    className={cn(
                      "mt-1.5 text-12 text-fg-faint",
                      side === "after" && "text-accent-ink",
                    )}
                  >
                    {label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Lightbox slides={slides} index={open} onClose={() => setOpen(-1)} />
    </div>
  );
}
