"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LockKeyhole, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { Ticker } from "./Ticker";
import { Stats } from "./Stats";
import { CampusVisual } from "./CampusVisual";

const words = ["Attendance", "Examinations", "Fees", "Parent Updates"];

export function Hero() {
  const [activeWord, setActiveWord] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="santra-ambient-glow pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/30 to-transparent" />

      <Ticker />

      <div className="site-container relative z-10">
        <div className="grid min-h-screen items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(440px,0.98fr)] lg:gap-8 lg:py-16">
          <div className="max-w-2xl">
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
              className="mt-6 font-sans text-[clamp(2.35rem,5.2vw,4.9rem)] font-extrabold leading-[1.01] tracking-[-0.055em] text-[var(--heading)]"
            >
              <span className="block">One campus.</span>
              <span className="heading-gradient-sweep block">Every detail.</span>
              <span className="block text-[var(--text)]">One workspace.</span>
            </motion.h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex min-h-9 items-center gap-3 text-lg sm:text-xl"
            >
              <span className="shrink-0 text-[var(--muted)]">Built for</span>
              <span className="relative h-9 w-[190px] overflow-hidden sm:w-[250px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeWord}
                    initial={reduceMotion ? false : { y: 26, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: -26, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-sweep absolute inset-0 flex items-center whitespace-nowrap font-semibold"
                  >
                    {words[activeWord]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-8 text-[#B9C6DD] sm:text-lg"
            >
              Attendance, examinations, fees, homework and parent communication — connected in one
              secure campus workspace built for Bismi College.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/login" className="btn btn-primary">
                Open Campus Portal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#platform"
                className="btn border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[#2DD4BF]/30 hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
              >
                Explore the platform
              </Link>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[var(--muted)]"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2DD4BF]/70" />
                Role-based access
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole className="h-3.5 w-3.5 text-[#2DD4BF]/70" />
                Secure sessions
              </span>
              <span className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-[#D9A441]/80" />
                Real-time updates
              </span>
            </motion.div>

            <Stats />
          </div>

          <div className="relative mx-auto w-full max-w-[720px] lg:mx-0 lg:max-w-none">
            <CampusVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
