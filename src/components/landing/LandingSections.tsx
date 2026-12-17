"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Mail,
  Shield,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

function SectionHeading({
  kicker,
  title,
  copy,
  align = "left",
}: {
  kicker: string;
  title: React.ReactNode;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      {...reveal}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title mt-4">{title}</h2>
      {copy && (
        <p className={`mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8 ${align === "center" ? "mx-auto" : ""}`}>
          {copy}
        </p>
      )}
    </motion.div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  index,
  accent = "gold",
}: {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
  index: number;
  accent?: "gold" | "teal" | "violet";
}) {
  const accentMap = {
    gold: "text-[var(--accent-gold)] bg-[#D9A441]/10 border-[#D9A441]/20",
    teal: "text-[var(--accent-teal)] bg-[#2DD4BF]/10 border-[#2DD4BF]/20",
    violet: "text-[#A78BFA] bg-[#8B5CF6]/10 border-[#8B5CF6]/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D9A441]/25 hover:bg-[var(--surface-2)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glass-edge)] to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <span className={`grid h-11 w-11 place-items-center rounded-xl border ${accentMap[accent]}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="font-sora text-xs font-semibold tabular-nums text-[var(--faint)]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 text-lg font-bold leading-snug text-[var(--heading)]">{title}</h3>
      <p className="mt-2.5 text-sm leading-6 text-[var(--muted)]">{body}</p>
    </motion.div>
  );
}

const features = [
  {
    icon: ClipboardCheck,
    title: "Attendance without paperwork",
    body: "QR check-in and check-out with secure, time-limited codes for every class.",
    accent: "teal" as const,
  },
  {
    icon: FileText,
    title: "Tests and instant results",
    body: "Publish access-code tests, auto-grade submissions, and share result cards with parents.",
    accent: "gold" as const,
  },
  {
    icon: Mail,
    title: "Fees and receipts",
    body: "Track tuition balances, record payments, and issue official receipts in one place.",
    accent: "violet" as const,
  },
  {
    icon: Users,
    title: "Parent communication",
    body: "Keep parents updated on attendance, marks, homework, and leave requests through role-based portals.",
    accent: "teal" as const,
  },
];

const workflow = [
  {
    title: "Set up your campus",
    body: "Create classes, subjects, teachers, and student records in a structured workspace.",
  },
  {
    title: "Run the school day",
    body: "Mark attendance with QR codes and keep schedules, homework, and notes in sync.",
  },
  {
    title: "Assess and publish",
    body: "Publish tests with access codes, auto-grade submissions, and release results instantly.",
  },
  {
    title: "Collect and report",
    body: "Record fees, generate receipts, and give students and parents a clear progress view.",
  },
];

const services = [
  { title: "Admin Portal", desc: "Students, classes, fees, tests, reports, and campus operations.", icon: Shield },
  { title: "Student Portal", desc: "Attendance, tests, homework, notes, results, and schedules.", icon: GraduationCap },
  { title: "Parent Portal", desc: "Attendance, marks, fees, homework, and notifications for each child.", icon: Users },
  { title: "Study Assistant", desc: "Explanations, practice questions, and lesson summaries on demand.", icon: BookOpen },
  { title: "Leaderboard", desc: "Recognise progress across marks, attendance, and homework completion.", icon: Trophy },
  { title: "Schedule", desc: "See today’s classes and upcoming sessions with teacher assignments.", icon: CalendarDays },
];

const trustItems = [
  { icon: ShieldCheck, name: "Role-based access", detail: "Admin, student, and parent portals with scoped sessions." },
  { icon: CheckCircle2, name: "Audit-friendly records", detail: "Attendance, results, fees, and receipts with timestamps." },
  { icon: Target, name: "Class-scoped content", detail: "Students only see their class, subjects, and assigned work." },
  { icon: Mail, name: "Parent updates", detail: "Email and in-app notifications for marks, attendance, and fees." },
];

const portals = [
  {
    title: "Admin Portal",
    eyebrow: "Run the campus",
    desc: "Manage students, classes, fees, tests, and reports from one operational command centre.",
    href: "/login/admin",
    icon: Shield,
    tone: "from-[#F4C76A] to-[#D9A441]",
    text: "text-[#08111f]",
  },
  {
    title: "Student Portal",
    eyebrow: "Learn and progress",
    desc: "Attend, take tests, submit homework, and track progress across every subject.",
    href: "/login/student",
    icon: GraduationCap,
    tone: "from-[#2DD4BF] to-[#0F766E]",
    text: "text-[#041412]",
  },
  {
    title: "Parent Portal",
    eyebrow: "Stay connected",
    desc: "Follow attendance, marks, fees, and notifications for every child in one place.",
    href: "/login/parent",
    icon: Users,
    tone: "from-[#A78BFA] to-[#6D28D9]",
    text: "text-[#10081f]",
  },
];

export function LandingSections() {
  return (
    <>
      <section id="platform" className="section-shell border-t border-[var(--border)] bg-[var(--section-bg)]">
        <div className="site-container">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Platform"
              title={
                <>
                  One system for every part of{" "}
                  <span className="text-[var(--accent-gold)]">campus life.</span>
                </>
              }
              copy="Bismi College replaces disconnected tools with a single, secure workspace for daily operations, assessments, fees, and parent communication."
            />
            <Link
              href="/login"
              className="btn shrink-0 border border-[var(--border)] bg-[var(--surface-2)] text-[var(--heading)] hover:border-[#D9A441]/30 hover:text-[var(--heading)]"
            >
              Open the portal <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="section-shell border-t border-[var(--border)] bg-[var(--section-bg-alt)]">
        <div className="site-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker="Programs"
              title={
                <>
                  From the first bell to the{" "}
                  <span className="text-[var(--accent-teal)]">final result.</span>
                </>
              }
              copy="A clear workflow for teachers and administrators — with a consistent experience for students and parents at every step."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {["Attendance", "Assessments", "Fees", "Communication"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-[#D9A441]/50 via-[var(--border)] to-transparent sm:left-[23px]" />
            <div className="grid gap-3">
              {workflow.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5 pl-14 transition hover:border-[#D9A441]/25 hover:bg-[var(--surface-2)] sm:gap-5 sm:pl-16"
                >
                  <span className="absolute left-3 top-5 grid h-8 w-8 place-items-center rounded-full border border-[#D9A441]/30 bg-[var(--surface-3)] text-[11px] font-bold tabular-nums text-[var(--accent-gold)] shadow-[0_0_0_5px_rgba(15,23,42,0.10)] sm:left-3.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[var(--heading)]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-shell border-t border-[var(--border)] bg-[var(--section-bg)]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Services"
              title={
                <>
                  Everything your campus needs,{" "}
                  <span className="text-[var(--accent-gold)]">nothing it doesn’t.</span>
                </>
              }
            />
            <Link
              href="#portals"
              className="btn shrink-0 border border-[#D9A441]/30 bg-[#D9A441]/10 text-[var(--accent-gold)] hover:bg-[#D9A441]/[0.18]"
            >
              View portals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (index % 3) * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2DD4BF]/25 hover:bg-[var(--surface-2)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-teal)]">
                    <service.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--heading)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D9A441]" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--heading)]">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="portals" className="section-shell border-t border-[var(--border)] bg-[var(--section-bg-alt)]">
        <div className="site-container">
          <SectionHeading
            kicker="Portals"
            title={
              <>
                One campus. <span className="text-[var(--accent-teal)]">Three clear views.</span>
              </>
            }
            copy="Every role gets a focused workspace with the right information, tools, and permissions — no noise, no overlap."
            align="center"
          />

          <div className="mt-12 grid gap-3 lg:grid-cols-3">
            {portals.map((portal, index) => (
              <motion.div
                key={portal.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={portal.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D9A441]/30 hover:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-7"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glass-edge)] to-transparent" />
                  <div className="flex items-start justify-between gap-4">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${portal.tone} ${portal.text} shadow-lg`}>
                      <portal.icon className="h-6 w-6" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--faint)]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D9A441]/80">
                    {portal.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--heading)]">{portal.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)]">{portal.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--heading)] transition group-hover:text-[var(--accent-gold)]">
                    Sign in <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="section-shell border-t border-[var(--border)] bg-[var(--section-bg)]">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              kicker="Security"
              title={
                <>
                  Designed for trust.{" "}
                  <span className="text-[var(--accent-teal)]">Built for records.</span>
                </>
              }
              copy="Role-based access, secure sessions, and audit-friendly records keep every campus interaction private, consistent, and easy to verify."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {trustItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05, duration: 0.45 }}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#2DD4BF]/[0.15] bg-[#2DD4BF]/[0.06] text-[var(--accent-teal)]">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-[var(--heading)]">{item.name}</p>
                  <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-[var(--border)] bg-[var(--section-bg-alt)] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,164,65,0.08),transparent_58%)]" />
        <div className="site-container relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-[#D9A441]/[0.18] bg-[linear-gradient(145deg,rgba(217,164,65,0.10),rgba(45,212,191,0.06)_48%,var(--surface-2))] px-6 py-14 text-center sm:px-12 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#D9A441]/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#2DD4BF]/10" />
            <p className="section-kicker justify-center">Start here</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-sora text-3xl font-bold leading-[1.06] tracking-[-0.04em] text-[var(--heading)] sm:text-5xl">
              Ready to run your campus from one place?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              Open the Bismi College campus portal and bring attendance, tests, fees, homework, and parent communication together.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/login" className="btn btn-primary">
                Open Campus Portal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#platform"
                className="btn border border-[var(--border)] bg-[var(--surface-2)] text-[var(--heading)] hover:border-[#2DD4BF]/30 hover:text-[var(--heading)]"
              >
                Review the platform
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
