"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Current year from the browser, so the prerendered page never goes stale. */
export function Year() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
