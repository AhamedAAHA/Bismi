"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpenCheck, Clock3, ShieldCheck, Users, GraduationCap } from "lucide-react";
import { useFetch } from "@/lib/useFetch";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1100;
    const steps = 32;
    const increment = to / steps;
    let current = 0;
    const timer = window.setInterval(() => {
      current = Math.min(current + increment, to);
      setCount(Math.floor(current));
      if (current >= to) window.clearInterval(timer);
    }, duration / steps);
    return () => window.clearInterval(timer);
  }, [to]);

  return (
    <span className="stat-counter">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const staticStats = [
  { value: 3, label: "Portals", detail: "Admin · Student · Parent", icon: Users },
  { value: 6, label: "Campus modules", detail: "One connected workflow", icon: BookOpenCheck },
  { value: 24, suffix: "/7", label: "Secure access", detail: "Any device, any time", icon: Clock3 },
  { value: 100, suffix: "%", label: "Role-based", detail: "Scoped, auditable records", icon: ShieldCheck },
];

interface LiveCounts {
  students: number;
  parents: number;
  classes: number;
}

export function Stats() {
  const { data } = useFetch<LiveCounts>("/api/public/stats");

  const students = data?.students ?? 0;
  const classes = data?.classes ?? 0;
  const loaded = data !== undefined;

  return (
    <div className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-5">
      <motion.div
        key="students"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 backdrop-blur-sm min-h-[120px] flex flex-col"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-2xl font-extrabold tracking-tight text-[var(--heading)]">
            {!loaded ? (
              <span className="text-[var(--muted)]">—</span>
            ) : (
              <CountUp to={students} />
            )}
          </p>
          <GraduationCap className="h-4 w-4 text-[var(--accent-gold)]/75" />
        </div>
        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          Students registered
        </p>
        <p className="mt-auto mt-1 hidden text-[11px] leading-4 text-[var(--muted)] sm:block">
          Across {classes} classes
        </p>
      </motion.div>

      {staticStats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 backdrop-blur-sm min-h-[120px] flex flex-col"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-2xl font-extrabold tracking-tight text-[var(--heading)]">
              {stat.suffix === "/7" ? (
                <>
                  24<span className="text-[var(--accent-teal)]">/7</span>
                </>
              ) : (
                <CountUp to={stat.value} suffix={stat.suffix} />
              )}
            </p>
            <stat.icon className="h-4 w-4 text-[var(--accent-gold)]/75" />
          </div>
          <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {stat.label}
          </p>
          <p className="mt-auto mt-1 hidden text-[11px] leading-4 text-[var(--muted)] sm:block">{stat.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}
