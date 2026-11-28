import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <Link href="/" aria-label="RepAI">
          <Logo />
        </Link>
        <p className="text-gradient-brand mt-10 font-display text-8xl font-semibold">404</p>
        <p className="mt-4 text-lg text-muted">This set doesn&rsquo;t exist. Let&rsquo;s get you back to the gym floor.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to RepAI
        </Link>
      </div>
    </main>
  );
}
