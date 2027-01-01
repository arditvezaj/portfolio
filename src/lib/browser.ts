"use client";

import { useSyncExternalStore } from "react";

export function useMediaQuery(query: string, onServer = false) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => onServer,
  );
}

const noSubscription = () => () => {};

/** False on the server and during hydration, true afterwards. */
export const useMounted = () =>
  useSyncExternalStore(noSubscription, () => true, () => false);

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Current time as HH:MM, ticking with the minute. Empty until mounted. */
export function useClock(timeZone: string) {
  return useSyncExternalStore(
    (notify) => {
      const timer = setInterval(notify, 1000);
      return () => clearInterval(timer);
    },
    () =>
      new Date().toLocaleTimeString("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
      }),
    () => "",
  );
}
