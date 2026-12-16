import Link from "next/link";
import Logo from "@/components/Logo";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_80%_10%,rgba(45,212,191,0.08),transparent_60%),radial-gradient(700px_500px_at_10%_90%,rgba(217,164,65,0.06),transparent_60%)]" />
      <div className="site-container relative z-10 flex max-w-2xl flex-col items-center text-center">
        <Logo size="lg" />
        <div className="mt-10 grid h-16 w-16 place-items-center rounded-2xl border border-[#D9A441]/25 bg-[#D9A441]/10 text-[#F4C76A]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.3em] text-[#2DD4BF]">404 · Page not found</p>
        <h1 className="mt-3 font-sora text-4xl font-bold tracking-[-0.045em] text-[var(--heading)] sm:text-5xl">
          This page isn’t on the campus map.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">
          The link may be outdated or the page may have moved. Return to the campus home or open your portal.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <Link href="/login" className="btn btn-ghost">
            Open campus portal
          </Link>
        </div>
      </div>
    </main>
  );
}
