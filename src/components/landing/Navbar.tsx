"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "Platform", href: "#platform" },
  { label: "Programs", href: "#programs" },
  { label: "Services", href: "#services" },
  { label: "Portals", href: "#portals" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveTime, setLiveTime] = useState("");

  useEffect(() => {
    function tick() {
      setLiveTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        })
      );
    }

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="hidden border-b border-[var(--border)] bg-[var(--bg-soft)] backdrop-blur-xl md:block">
          <div className="site-container flex h-8 items-center justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <span className="live-dot" />
              <span className="type-caption truncate text-[var(--muted)]">
                Bismi College · Academic Year 2026–27
              </span>
              <span className="hidden h-3 w-px bg-[var(--border)] sm:block" />
              <span className="hidden type-caption text-[var(--muted)] sm:block">
                Smart Campus Management
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span className="type-caption tabular-nums text-[var(--muted)]">{liveTime} IST</span>
              <span className="h-3 w-px bg-[var(--border)]" />
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF] shadow-[0_0_10px_rgba(45,212,191,0.9)]" />
                <span className="type-caption text-[#2DD4BF]/75">Campus online</span>
              </span>
            </div>
          </div>
        </div>

        <div className="border-b border-[var(--border)] bg-[var(--bg-soft)] backdrop-blur-2xl">
          <div className="site-container flex h-16 items-center justify-between gap-4">
            <Link href="/" className="shrink-0" aria-label="Bismi College home">
              <Logo size="lg" />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              <ThemeToggle className="hidden sm:flex" />
              <span className="hidden min-[360px]:inline-flex">
                <Link href="/login" className="btn btn-primary btn-sm">
                  Open Portal <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </span>
              <button
                className="grid h-10 w-10 place-items-center rounded-xl border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition hover:bg-[var(--surface-3)] lg:hidden"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <motion.div
        id="mobile-navigation"
        className="fixed inset-x-0 top-16 z-40 px-3 md:top-24 lg:hidden"
        initial={false}
        animate={
          mobileOpen
            ? { opacity: 1, y: 0, pointerEvents: "auto" }
            : { opacity: 0, y: -10, pointerEvents: "none" }
        }
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="overflow-hidden rounded-2xl border-[var(--border)] bg-[var(--bg-soft)] p-2 shadow-[0_0_40px_rgba(15,23,42,0.15)] backdrop-blur-2xl">
          <nav className="grid" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
              >
                {link.label}
                <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" />
              </Link>
            ))}
          </nav>
          <div className="mt-2 border-t border-[var(--border)] p-2">
            <Link href="/login" className="btn btn-primary w-full" onClick={() => setMobileOpen(false)}>
              Open Campus Portal <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
}
