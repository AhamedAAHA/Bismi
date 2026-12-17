"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Mail } from "lucide-react";
import Logo from "@/components/Logo";

const platformLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Programs", href: "#programs" },
  { label: "Services", href: "#services" },
  { label: "Portals", href: "#portals" },
];

const accountLinks = [
  { label: "Admin Portal", href: "/login/admin" },
  { label: "Student Portal", href: "/login/student" },
  { label: "Parent Portal", href: "/login/parent" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--footer-bg)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/40 to-transparent" />

      <div className="border-b border-[var(--border)]">
        <div className="site-container grid grid-cols-2 divide-x divide-[var(--border)] sm:grid-cols-4">
          {[
            { value: "3", label: "Role-based portals" },
            { value: "QR", label: "Secure attendance" },
            { value: "24/7", label: "Campus access" },
            { value: "100%", label: "Digital records" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center gap-1 px-3 py-5 text-center">
              <span className="font-sora text-lg font-bold tabular-nums text-[var(--accent-teal)]">{stat.value}</span>
              <span className="type-caption text-[var(--muted)]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="site-container py-14 sm:py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] md:gap-8">
          <motion.div variants={itemVariants}>
            <Link href="/" aria-label="Bismi College home" className="inline-block">
              <Logo size="lg" />
            </Link>
            <p className="mt-5 max-w-[34ch] text-sm leading-6 text-[var(--muted)]">
              A secure campus workspace for attendance, examinations, fees, homework, and parent
              communication at Bismi College.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href="https://github.com/AhamedAAHA/Bismi"
                target="_blank"
                rel="noreferrer"
                aria-label="Bismi College GitHub repository"
                className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition hover:border-[#2DD4BF]/30 hover:text-[#2DD4BF]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="mailto:hubaibahamedaaha@gmail.com"
                aria-label="Email Bismi College"
                className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition hover:border-[#2DD4BF]/30 hover:text-[#2DD4BF]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://bismi-lime.vercel.app"
                target="_blank"
                rel="noreferrer"
                aria-label="Bismi College website"
                className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition hover:border-[#2DD4BF]/30 hover:text-[#2DD4BF]"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="type-caption text-[var(--muted)]">Platform</p>
            <ul className="mt-5 grid gap-3">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-[var(--muted)] transition hover:text-[var(--text)]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="type-caption text-[var(--muted)]">Portals</p>
            <ul className="mt-5 grid gap-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-[var(--muted)] transition hover:text-[var(--text)]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="type-caption text-[var(--muted)]">Campus office</p>
            <div className="mt-5 space-y-3 text-sm text-[var(--muted)]">
              <p>Bismi College</p>
              <p className="leading-6 text-[var(--muted)]">
                Smart campus management for attendance, tests, fees, and parent communication.
              </p>
              <a
                href="mailto:hubaibahamedaaha@gmail.com"
                className="inline-flex items-center gap-2 text-[var(--accent-gold)]/80 transition hover:text-[var(--accent-gold)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact campus office
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-7 sm:flex-row"
        >
          <p className="text-xs text-[var(--muted)]">
            &copy; {new Date().getFullYear()} Bismi College. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--muted)]">Designed and built by AAHA</span>
            <span className="h-3 w-px bg-[var(--border)]" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/[0.15] bg-[#2DD4BF]/[0.04] px-3 py-1.5">
              <span className="live-dot" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]/70">
                Systems online
              </span>
            </span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
