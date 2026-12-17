"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LockKeyhole, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { Ticker } from "./Ticker";
import { Stats } from "./Stats";
import { CampusVisual } from "./CampusVisual";

const tailWords = ["workspace.", "portal.", "platform.", "hub."];

export function Hero() {
  const [tailIdx, setTailIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setTailIdx((prev) => (prev + 1) % tailWords.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative isolate overflow-hidden pt-[var(--nav-h)]">
      <div className="santra-ambient-glow pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent" />

      <Ticker />

      <div className="site-container relative z-10">
        <div className="grid min-h-[calc(100svh-var(--nav-h)-3.5rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-12">
          <div className="max-w-4xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#2DD4BF]/20 bg-[#2DD4BF]/[0.06] px-4 py-2"
            >
              <span className="live-dot" />
              <span className="type-caption text-[#2DD4BF]/[0.85]">Bismi College · Smart Campus</span>
              <ArrowRight className="h-3 w-3 text-[#2DD4BF]/50" />
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-sora font-bold tracking-[-0.045em] text-[clamp(2.4rem,4.8vw,4.75rem)] leading-[1.06] text-[var(--heading)]"
            >
              <span className="block">One campus.</span>
              <span className="block heading-gradient-sweep">Every detail.</span>
              <span className="block">
                <span className="text-[var(--heading)]">One </span>
                <span className="relative inline-block overflow-hidden align-baseline pb-[0.14em] -mb-[0.14em]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={tailIdx}
                      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -24 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="text-[var(--accent-gold)] inline-block whitespace-nowrap font-extrabold"
                    >
                      {tailWords[tailIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg lg:text-xl"
            >
              Attendance, examinations, fees, homework and parent communication — connected in one
              secure campus workspace built for Bismi College.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link href="/login" className="btn btn-primary px-6 py-3 text-base sm:text-lg">
                Open Campus Portal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#platform"
                className="btn btn-ghost px-6 py-3 text-base sm:text-lg hover:border-[#2DD4BF]/30 hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
              >
                Explore the platform
              </Link>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm sm:text-base leading-tight text-[var(--muted)]"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-teal)]/70" />
                Role-based access
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole className="h-4 w-4 text-[var(--accent-teal)]/70" />
                Secure sessions
              </span>
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[var(--accent-gold)]/80" />
                Real-time updates
              </span>
            </motion.div>
          </div>

          <div className="relative mx-auto w-full max-w-[720px] lg:mx-0 lg:max-w-[640px]">
            <CampusVisual />
          </div>
        </div>

        <Stats />
      </div>
    </section>
  );
}
