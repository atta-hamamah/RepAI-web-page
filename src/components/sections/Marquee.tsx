export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative py-8" aria-hidden>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" dir="ltr">
        <div className="flex w-max shrink-0 animate-marquee items-center gap-3 pe-3 hover:[animation-play-state:paused]">
          {row.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-white/[0.025] px-5 py-2.5 text-sm text-muted"
            >
              <span className={`size-1.5 rounded-full ${["bg-sky", "bg-violet", "bg-amber", "bg-mint"][i % 4]}`} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
