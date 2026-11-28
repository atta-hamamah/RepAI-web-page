import { site } from "./site";

export type Platform = "android" | "ios";

export type WaitlistEntry = {
  position: number;
  joinNumber: number;
  referralCode: string;
  referralCount: number;
  spotsPerReferral: number;
  total: number;
  alreadyJoined: boolean;
};

export type WaitlistError = "invalid_email" | "network" | "generic" | "notConfigured";

export class WaitlistRequestError extends Error {
  constructor(public code: WaitlistError) {
    super(code);
  }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  if (!site.convexSiteUrl) throw new WaitlistRequestError("notConfigured");
  let res: Response;
  try {
    res = await fetch(`${site.convexSiteUrl}${path}`, init);
  } catch {
    throw new WaitlistRequestError("network");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new WaitlistRequestError(body?.error === "invalid_email" ? "invalid_email" : "generic");
  return body as T;
}

export function joinWaitlist(input: {
  email: string;
  platform: Platform;
  locale: string;
  ref?: string;
  source?: string;
  website?: string;
}) {
  return call<WaitlistEntry>("/waitlist/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function waitlistStatus(code: string) {
  return call<WaitlistEntry>(`/waitlist/status?code=${encodeURIComponent(code)}`);
}

export function waitlistStats() {
  return call<{ total: number }>("/waitlist/stats");
}

export function shareUrl(locale: string, code: string) {
  const origin = typeof window !== "undefined" ? window.location.origin : site.url;
  return `${origin}/${locale}?ref=${code}`;
}
