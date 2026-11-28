"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  joinWaitlist,
  waitlistStatus,
  WaitlistRequestError,
  type Platform,
  type WaitlistEntry,
  type WaitlistError,
} from "@/lib/waitlist";

const ENTRY_KEY = "repai.waitlist.entry";
const REF_KEY = "repai.waitlist.ref";
const SOURCE_KEY = "repai.waitlist.source";

type State = {
  entry: WaitlistEntry | null;
  pending: boolean;
  error: WaitlistError | null;
  join: (email: string, platform: Platform, honeypot?: string) => Promise<void>;
  reset: () => void;
};

const Ctx = createContext<State | null>(null);

export function useWaitlist() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWaitlist must be used inside <WaitlistProvider>");
  return ctx;
}

export function WaitlistProvider({ locale, children }: { locale: string; children: ReactNode }) {
  const [entry, setEntry] = useState<WaitlistEntry | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<WaitlistError | null>(null);

  // Remember who referred this visitor and where they came from, then refresh a saved spot.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref && /^[A-Za-z0-9]{4,12}$/.test(ref)) localStorage.setItem(REF_KEY, ref.toUpperCase());
    const source = params.get("utm_source") ?? params.get("source");
    if (source) localStorage.setItem(SOURCE_KEY, source.slice(0, 64));

    const saved = localStorage.getItem(ENTRY_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as WaitlistEntry;
      // localStorage only exists after hydration, so the saved spot can't be initial state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEntry(parsed);
      waitlistStatus(parsed.referralCode)
        .then((fresh) => {
          setEntry(fresh);
          localStorage.setItem(ENTRY_KEY, JSON.stringify(fresh));
        })
        .catch(() => {});
    } catch {
      localStorage.removeItem(ENTRY_KEY);
    }
  }, []);

  const join = useCallback(
    async (email: string, platform: Platform, honeypot?: string) => {
      setPending(true);
      setError(null);
      try {
        const ref = localStorage.getItem(REF_KEY) ?? undefined;
        const source = localStorage.getItem(SOURCE_KEY) ?? undefined;
        const result = await joinWaitlist({ email, platform, locale, ref, source, website: honeypot });
        setEntry(result);
        localStorage.setItem(ENTRY_KEY, JSON.stringify(result));
      } catch (e) {
        setError(e instanceof WaitlistRequestError ? e.code : "generic");
      } finally {
        setPending(false);
      }
    },
    [locale],
  );

  const reset = useCallback(() => {
    localStorage.removeItem(ENTRY_KEY);
    setEntry(null);
    setError(null);
  }, []);

  const value = useMemo(() => ({ entry, pending, error, join, reset }), [entry, pending, error, join, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
