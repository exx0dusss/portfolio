"use client";

import NextLink from "next/link";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}
const isLoaded = () => document.readyState === "complete";
const notLoadedOnServer = () => false;

/**
 * next/link that doesn't prefetch until the page has finished loading.
 *
 * Since Next.js 16.5, links in view start prefetching while the first page is
 * still loading, competing with its scripts: first paint came ~100–180 ms
 * later and the load event ~300 ms later than on 16.2. Holding prefetch until
 * `load` keeps that paint fast; the links then prefetch as before. After a
 * client-side navigation the document is already loaded, so nothing waits.
 * An explicit `prefetch` prop is passed through unchanged once loaded.
 */
export function Link({ prefetch, ...props }: React.ComponentProps<typeof NextLink>) {
  const loaded = useSyncExternalStore(subscribe, isLoaded, notLoadedOnServer);
  return <NextLink prefetch={loaded ? prefetch : false} {...props} />;
}
