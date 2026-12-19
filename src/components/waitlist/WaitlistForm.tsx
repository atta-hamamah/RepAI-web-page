"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, Loader2, Share2, Smartphone } from "lucide-react";
import { useWaitlist } from "./WaitlistProvider";
import { shareUrl, type Platform } from "@/lib/waitlist";
import { playUrl, site } from "@/lib/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

type JoinCopy = Dictionary["join"];

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export function WaitlistForm({
  t,
  locale,
  privacyHref,
  compact = false,
}: {
  t: JoinCopy;
  locale: string;
  privacyHref: string;
  compact?: boolean;
}) {
  const { entry, pending, error, join } = useWaitlist();
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<Platform>("android");
  const [honeypot, setHoneypot] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!pending) join(email, platform, honeypot);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {entry ? (
        <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          <WaitlistSuccess t={t} locale={locale} compact={compact} />
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="w-full"
          noValidate
        >
          {/* Hidden from people; bots tend to fill every field. */}
          <div className="absolute -start-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </label>
          </div>

          {!compact && (
            <fieldset className="mb-4">
              <legend className="mb-2 text-sm text-muted">{t.platformLabel}</legend>
              <div className="inline-flex rounded-full border border-line bg-tint/[0.03] p-1">
                {(["android", "ios"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    aria-pressed={platform === p}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                      platform === p ? "bg-text text-bg shadow" : "text-muted hover:text-text"
                    }`}
                  >
                    <Smartphone className="size-4" aria-hidden />
                    {p === "android" ? t.android : t.ios}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div
            className={`flex w-full flex-col gap-2 rounded-[1.75rem] border border-line-strong bg-tint/[0.04] p-1.5 backdrop-blur focus-within:border-sky/60 focus-within:ring-4 focus-within:ring-sky/15 sm:flex-row sm:rounded-full ${
              compact ? "" : "sm:p-2"
            }`}
          >
            <label htmlFor={compact ? "wl-email-compact" : "wl-email"} className="sr-only">
              {t.emailLabel}
            </label>
            <input
              id={compact ? "wl-email-compact" : "wl-email"}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              dir="ltr"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-base text-text placeholder:text-faint focus:outline-none sm:py-0 rtl:text-right"
            />
            <button type="submit" disabled={pending} className="btn-primary shrink-0 !px-5 !py-3 text-sm sm:text-base">
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
              <span>{pending ? t.submitting : t.submit}</span>
              {!pending && <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}
            </button>
          </div>

          <div className="mt-3 min-h-5 text-sm" aria-live="polite">
            {error ? (
              <p className="text-rose">{t.errors[error]}</p>
            ) : !compact ? (
              <p className="text-faint">
                {t.privacyBefore}
                <a href={privacyHref} className="underline decoration-line-strong underline-offset-4 hover:text-text">
                  {t.privacyLink}
                </a>
                {t.privacyAfter}
              </p>
            ) : null}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function WaitlistSuccess({ t, locale, compact }: { t: JoinCopy; locale: string; compact: boolean }) {
  const { entry, reset } = useWaitlist();
  const [copied, setCopied] = useState(false);
  if (!entry) return null;

  const link = shareUrl(locale, entry.referralCode);
  const message = `${t.success.shareText} ${link}`;
  const enc = encodeURIComponent;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "RepAI", text: t.success.shareText, url: link });
      } catch {}
    } else {
      copy();
    }
  };

  return (
    <div className={`card ring-gradient overflow-hidden p-5 ${compact ? "" : "sm:p-7"}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-semibold">
            <span className="grid size-6 place-items-center rounded-full bg-mint/20 text-mint">
              <Check className="size-4" aria-hidden />
            </span>
            {entry.alreadyJoined ? t.success.already : t.success.title}
          </p>
          <p className="mt-1 text-sm text-muted">{fill(t.success.moveUp, { n: entry.spotsPerReferral })}</p>
        </div>
        <div className="text-end">
          <p className="text-xs uppercase tracking-wider text-faint">{t.success.spot}</p>
          <p className="font-display text-4xl font-bold text-amber tabular-nums" dir="ltr">
            #{entry.position.toLocaleString("en-US")}
          </p>
          <p className="text-xs text-faint">{fill(t.success.of, { total: entry.total.toLocaleString("en-US") })}</p>
        </div>
      </div>

      {site.preregistration && !site.launched && (
        <div className="mt-5">
          <a
            href={playUrl("waitlist", "waitlist")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center"
          >
            <Smartphone className="size-4" aria-hidden />
            {t.success.preregister}
          </a>
          <p className="mt-2 text-center text-xs text-faint">{t.success.preregisterNote}</p>
        </div>
      )}

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-line bg-surface-2/70 p-1.5 ps-4">
        <span className="min-w-0 flex-1 truncate font-mono text-sm text-sky" dir="ltr">
          {link.replace(/^https?:\/\//, "")}
        </span>
        <button onClick={copy} className="btn-ghost shrink-0 !px-4 !py-2 text-sm" type="button">
          {copied ? <Check className="size-4 text-mint" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? t.success.copied : t.success.copy}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a
          className="btn-ghost !px-4 !py-2 text-sm"
          href={`https://wa.me/?text=${enc(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          className="btn-ghost !px-4 !py-2 text-sm"
          href={`https://t.me/share/url?url=${enc(link)}&text=${enc(t.success.shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Telegram
        </a>
        <a
          className="btn-ghost !px-4 !py-2 text-sm"
          href={`https://x.com/intent/post?text=${enc(t.success.shareText)}&url=${enc(link)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          X
        </a>
        <button type="button" onClick={nativeShare} className="btn-ghost !px-4 !py-2 text-sm">
          <Share2 className="size-4" aria-hidden />
          {t.success.share}
        </button>
        <span className="ms-auto text-sm text-muted">{fill(t.success.referrals, { count: entry.referralCount })}</span>
      </div>

      {!compact && (
        <button type="button" onClick={reset} className="mt-4 text-xs text-faint underline underline-offset-4 hover:text-muted">
          {t.success.another}
        </button>
      )}
    </div>
  );
}
