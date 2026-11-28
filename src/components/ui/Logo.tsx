import Image from "next/image";

export function Logo({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <Image
        src="/images/repai-icon.png"
        alt=""
        width={size}
        height={size}
        className="rounded-[10px] shadow-[0_0_24px_-4px_rgba(79,184,255,0.6)]"
        priority
      />
      <span className="font-display text-xl font-semibold tracking-tight">
        Rep<span className="text-gradient-brand">AI</span>
        <span className="text-amber">.</span>
      </span>
    </span>
  );
}
