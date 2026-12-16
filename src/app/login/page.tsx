import Link from "next/link";
import { ArrowRight, GraduationCap, ShieldCheck, Users } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const portals = [
  {
    href: "/login/admin",
    icon: ShieldCheck,
    title: "Admin Portal",
    desc: "Manage students, classes, fees, tests, and campus operations.",
    tone: "from-[#F4C76A] to-[#D9A441]",
    text: "text-[var(--chip-text)]",
  },
  {
    href: "/login/student",
    icon: GraduationCap,
    title: "Student Portal",
    desc: "Take tests, view notes, submit homework, and track progress.",
    tone: "from-[#2DD4BF] to-[#0F766E]",
    text: "text-[var(--chip-text)]",
  },
  {
    href: "/login/parent",
    icon: Users,
    title: "Parent Portal",
    desc: "Track attendance, marks, fees, and homework for each child.",
    tone: "from-[#A78BFA] to-[#6D28D9]",
    text: "text-[var(--chip-text)]",
  },
];

export default function LoginSelection() {
  return (
    <div className="w-full max-w-5xl">
      <div className="flex justify-between items-end mb-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/20 bg-[#2DD4BF]/[0.05] px-4 py-2">
            <span className="live-dot" />
            <span className="type-caption text-[#2DD4BF]/80">Bismi College · Campus Portal</span>
          </span>
          <h1 className="mt-6 font-sora text-4xl font-bold tracking-[-0.045em] text-[var(--heading)] sm:text-5xl">
            Choose your workspace.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">
            Sign in to the portal that matches your role. Every workspace is scoped to keep campus
            records private and secure.
          </p>
        </div>
        <ThemeToggle className="hidden sm:flex" />
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {portals.map((portal) => (
          <Link
            key={portal.href}
            href={portal.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-[var(--border)] bg-[linear-gradient(150deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D9A441]/30 hover:bg-[var(--surface-2)]"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${portal.tone} ${portal.text} shadow-lg`}>
              <portal.icon className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-[var(--heading)]">{portal.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{portal.desc}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] transition group-hover:text-[#F4C76A]">
              Continue <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[var(--muted)]">
        <ShieldCheck className="h-4 w-4 text-[#2DD4BF]/60" />
        Protected by role-based access and secure sessions.
      </div>
    </div>
  );
}
