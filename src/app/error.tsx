"use client";

import { useEffect } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { RefreshCw, Home } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_80%_10%,rgba(244,199,106,0.07),transparent_60%),radial-gradient(700px_500px_at_10%_90%,rgba(45,212,191,0.06),transparent_60%)]" />
      <div className="site-container relative z-10 flex max-w-2xl flex-col items-center text-center">
        <Logo size="lg" />
        <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4C76A]">Something went wrong</p>
        <h1 className="mt-3 font-sora text-4xl font-bold tracking-[-0.045em] text-[var(--heading)] sm:text-5xl">
          The campus workspace hit a snag.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">
          Your records are safe. Try loading the page again, or return to the campus home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="btn btn-primary">
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            <Home className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
