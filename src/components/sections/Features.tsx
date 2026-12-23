import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Bell, Check, Dices, Dumbbell, FileSpreadsheet, Link2, Mic, Smartphone, WifiOff } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { HelloCycler, ProgressChart } from "./FeatureBits";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { localeNames, locales } from "@/i18n/config";

type F = Dictionary["features"];

function Tile({ title, body, children, className = "", delay = 0 }: { title: string; body: string; children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="card group flex h-full flex-col overflow-hidden p-6 transition duration-500 hover:border-line-strong">
        <div className="relative mb-6 h-40">{children}</div>
        <h3 className="font-display text-xl font-medium">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      </div>
    </Reveal>
  );
}

/** Heights (%) of a voice message's sound bars. */
const VOICE_BARS = [30, 55, 80, 45, 95, 60, 35, 70, 100, 65, 40, 75, 50, 85, 55, 30, 60, 90, 45, 25];
/** The avatars the characters have in the app. */
const COACH_EMOJI: Record<string, string> = { repai: "✨", chad: "🔥", maya: "🌿", kevin: "🛋️", frank: "🧔", zara: "⚡" };

export function Features({ t, crew }: { t: F; crew: Dictionary["crew"]["members"] }) {
  const it = t.items;
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} titleA={t.titleA} titleB={t.titleB} />
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Tile title={it.media.title} body={it.media.body} className="md:col-span-3">
            <div className="flex h-full flex-col justify-center gap-2.5">
              <div className="ms-auto flex max-w-[85%] items-center gap-3 rounded-2xl rounded-ee-md bg-sky/15 px-3.5 py-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-bg">
                  <Mic className="size-3.5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <div className="flex h-4 items-center gap-[3px]" dir="ltr" aria-hidden>
                    {VOICE_BARS.map((h, i) => (
                      <span key={i} className="w-[3px] rounded-full bg-sky/70" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-muted">{t.mock.voice}</p>
                </div>
              </div>
              <div className="flex max-w-[92%] items-center gap-3 rounded-2xl rounded-es-md border border-line bg-surface-2/90 p-2.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber/15 text-amber">
                  <Dumbbell className="size-5" aria-hidden />
                </span>
                <p className="text-xs leading-snug text-muted">{t.mock.photoReply}</p>
              </div>
            </div>
          </Tile>

          <Tile title={it.coachPick.title} body={it.coachPick.body} className="md:col-span-3" delay={0.05}>
            <div className="flex h-full flex-wrap content-center justify-center gap-2.5">
              {crew.map((m, i) => (
                <span
                  key={m.key}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium ${
                    i === 1 ? "border-orange/60 bg-orange/15 text-orange" : "border-line bg-surface-2/80 text-muted"
                  }`}
                >
                  <span aria-hidden>{COACH_EMOJI[m.key] ?? "✨"}</span>
                  {m.name}
                </span>
              ))}
              <span className="flex items-center gap-2 rounded-full border border-dashed border-line-strong px-3.5 py-2 text-sm font-medium text-muted">
                <Dices className="size-4" aria-hidden />
                {t.mock.random}
              </span>
            </div>
          </Tile>

          <Tile title={it.progress.title} body={it.progress.body} className="md:col-span-4">
            <ProgressChart />
            <div className="absolute end-0 top-0 rounded-xl border border-line bg-surface-2/80 px-3 py-2 text-xs backdrop-blur" dir="ltr">
              <span className="text-faint">e1RM</span> <span className="font-semibold text-sky">96 kg</span>
            </div>
          </Tile>

          <Tile title={it.timer.title} body={it.timer.body} className="md:col-span-2" delay={0.05}>
            <div className="grid h-full place-items-center">
              <div className="relative size-36">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,169,77,0.12)" strokeWidth="7" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#tg)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="283"
                    style={{ animation: "timer-ring 12s linear infinite" }}
                  />
                  <defs>
                    <linearGradient id="tg" x1="0" x2="1">
                      <stop offset="0" stopColor="#FFC24A" />
                      <stop offset="1" stopColor="#FF8A3D" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <p className="font-mono text-3xl font-semibold text-amber" dir="ltr">2:30</p>
                    <Bell className="mx-auto mt-1 size-4 text-faint" aria-hidden />
                  </div>
                </div>
              </div>
            </div>
          </Tile>

          <Tile title={it.library.title} body={it.library.body} className="md:col-span-2">
            <SquatFigure />
          </Tile>

          <Tile title={it.nudges.title} body={it.nudges.body} className="md:col-span-2" delay={0.05}>
            <div className="flex h-full flex-col justify-center gap-2">
              {t.nudgeSamples.map((s, i) => (
                <div
                  key={s.who}
                  className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface-2/90 p-2.5 shadow-lg transition duration-500 group-hover:translate-x-0"
                  style={{ transform: `translateX(${(i - 1) * 10}px) scale(${1 - Math.abs(i - 1) * 0.02})` }}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-lg text-[10px] font-bold ${
                      i === 0 ? "bg-sky/20 text-sky" : i === 1 ? "bg-orange/20 text-orange" : "bg-mint/20 text-mint"
                    }`}
                  >
                    {s.who.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold">{s.who}</p>
                    <p className="line-clamp-2 text-[11px] leading-snug text-muted">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          <Tile title={it.languages.title} body={it.languages.body} className="md:col-span-2" delay={0.1}>
            <div className="flex h-full flex-col">
              <div className="flex-1">
                <HelloCycler words={t.hello} />
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {locales.map((l) => (
                  <span key={l} lang={l} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
                    {localeNames[l]}
                  </span>
                ))}
              </div>
            </div>
          </Tile>

          <Tile title={it.supersets.title} body={it.supersets.body} className="md:col-span-2">
            <div className="flex h-full flex-col justify-center gap-2" dir="ltr">
              {[
                { c: "bg-violet", n: "A1", w: "w-3/4" },
                { c: "bg-violet", n: "A2", w: "w-2/3" },
                { c: "bg-sky", n: "B1", w: "w-4/5" },
                { c: "bg-amber", n: "C1", w: "w-1/2" },
                { c: "bg-amber", n: "C2", w: "w-3/5" },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2 rounded-xl bg-tint/[0.03] p-2">
                  <span className={`h-6 w-1 rounded-full ${r.c}`} />
                  <span className="font-mono text-[10px] text-faint">{r.n}</span>
                  <span className={`h-2 rounded-full bg-tint/10 ${r.w}`} />
                  {i === 0 && <Link2 className="ms-auto size-3.5 text-violet" aria-hidden />}
                </div>
              ))}
            </div>
          </Tile>

          <Tile title={it.programs.title} body={it.programs.body} className="md:col-span-2" delay={0.05}>
            <div className="grid h-full grid-cols-2 content-center gap-2">
              {t.mock.programs.map((label, i) => (
                <span
                  key={label}
                  className={`rounded-xl px-3 py-2.5 text-center text-xs font-medium ${
                    ["bg-sky/15 text-sky", "bg-violet/15 text-violet", "bg-amber/15 text-amber", "bg-mint/15 text-mint"][i] ?? "bg-tint/[0.06] text-muted"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </Tile>

          <Tile title={it.body.title} body={it.body.body} className="md:col-span-2" delay={0.1}>
            <div className="flex h-full flex-col justify-center gap-2">
              {[
                { v: "104.0", d: "+1.5", up: true },
                { v: "81.0", d: "−2.0", up: false },
                { v: "38.5", d: "+0.8", up: true },
                { v: "14.2%", d: "−1.1", up: false },
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl bg-tint/[0.03] px-3 py-2 text-sm">
                  <span className="text-muted">{t.mock.measures[i]}</span>
                  <span className="flex items-center gap-2" dir="ltr">
                    <span className="font-semibold tabular-nums">{m.v}</span>
                    <span className={`flex items-center text-xs ${m.up ? "text-mint" : "text-sky"}`}>
                      {m.up ? <ArrowUp className="size-3" aria-hidden /> : <ArrowDown className="size-3" aria-hidden />}
                      {m.d}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Tile>

          <Tile title={it.offline.title} body={it.offline.body} className="md:col-span-3">
            <div className="flex h-full items-center justify-center gap-6">
              <div className="relative grid size-24 place-items-center rounded-3xl border border-line bg-surface-2">
                <Smartphone className="size-10 text-sky" aria-hidden />
                <span className="absolute -end-3 -top-3 grid size-9 place-items-center rounded-full border border-line bg-surface text-faint">
                  <WifiOff className="size-4" aria-hidden />
                </span>
              </div>
              <div className="space-y-2">
                {t.mock.workouts.map((w) => (
                  <p key={w} className="flex items-center gap-2 rounded-full bg-mint/10 px-3 py-1.5 text-xs text-mint">
                    <Check className="size-3.5" aria-hidden />
                    {w}
                  </p>
                ))}
              </div>
            </div>
          </Tile>

          <Tile title={it.export.title} body={it.export.body} className="md:col-span-3" delay={0.05}>
            <div className="flex h-full items-center gap-5" dir="ltr">
              <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-mint/15 text-mint">
                <FileSpreadsheet className="size-9" aria-hidden />
              </div>
              <pre className="min-w-0 flex-1 overflow-hidden rounded-xl border border-line bg-surface-2 p-3 font-mono text-[10.5px] leading-relaxed text-muted">
{`date,exercise,set,kg,reps
2026-11-24,Bench Press,1,80,8
2026-11-24,Bench Press,2,82.5,6
2026-11-24,Bench Press,3,82.5,5
2026-11-26,Deadlift,1,160,3`}
              </pre>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

/** A lifter squatting, animated with SMIL so it costs no JavaScript. */
function SquatFigure() {
  const dur = "2.4s";
  const ease = { calcMode: "spline", keyTimes: "0;0.5;1", keySplines: "0.45 0 0.55 1;0.45 0 0.55 1" } as const;
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="sq" x1="0" x2="1">
          <stop offset="0" stopColor="#4FB8FF" />
          <stop offset="1" stopColor="#9B8CFF" />
        </linearGradient>
      </defs>
      <line x1="30" y1="150" x2="170" y2="150" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
      <g stroke="url(#sq)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* legs: hip → knee → ankle */}
        <path d="M100 82 L100 116 L100 148">
          <animate attributeName="d" dur={dur} repeatCount="indefinite" values="M100 82 L100 116 L100 148;M92 112 L118 124 L100 148;M100 82 L100 116 L100 148" {...ease} />
        </path>
        {/* torso: hip → shoulder */}
        <path d="M100 82 L100 44">
          <animate attributeName="d" dur={dur} repeatCount="indefinite" values="M100 82 L100 44;M92 112 L104 76;M100 82 L100 44" {...ease} />
        </path>
      </g>
      <circle r="10" fill="#EEF1F8" cx="100" cy="30">
        <animate attributeName="cy" dur={dur} repeatCount="indefinite" values="30;62;30" {...ease} />
        <animate attributeName="cx" dur={dur} repeatCount="indefinite" values="100;106;100" {...ease} />
      </circle>
      {/* barbell on the back */}
      <g>
        <animateTransform attributeName="transform" type="translate" dur={dur} repeatCount="indefinite" values="0 0;4 32;0 0" {...ease} />
        <line x1="44" y1="46" x2="156" y2="46" stroke="#cfd6e4" strokeWidth="4" strokeLinecap="round" />
        <rect x="46" y="30" width="10" height="32" rx="3" fill="#FFA94D" />
        <rect x="58" y="34" width="7" height="24" rx="2" fill="#FF8A3D" />
        <rect x="144" y="30" width="10" height="32" rx="3" fill="#FFA94D" />
        <rect x="135" y="34" width="7" height="24" rx="2" fill="#FF8A3D" />
      </g>
    </svg>
  );
}
