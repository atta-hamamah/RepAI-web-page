"use client";

import { useEffect, useState } from "react";
import { waitlistStats } from "@/lib/waitlist";
import { site } from "@/lib/site";

/** "1,284 lifters already in line": hidden until the list is long enough to impress. */
export function WaitlistCount({ template, className }: { template: string; className?: string }) {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    waitlistStats()
      .then((s) => setTotal(s.total))
      .catch(() => {});
  }, []);

  if (total === null || total < site.minCountToShow) return null;
  const [before, after] = template.split("{count}");
  return (
    <p className={className}>
      <span className="relative me-2 inline-flex size-2 align-middle">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-mint" />
      </span>
      {before}
      <span className="font-semibold text-text tabular-nums">{total.toLocaleString("en-US")}</span>
      {after}
    </p>
  );
}
