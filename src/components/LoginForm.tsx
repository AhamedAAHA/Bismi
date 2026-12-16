"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { apiPost } from "@/lib/api";
import { toast, Toaster } from "@/components/ui/Toast";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, LockKeyhole, LogIn, Loader2, LucideIcon, ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";

interface Props {
  role: "ADMIN" | "STUDENT" | "PARENT";
  title: string;
  subtitle: string;
  icon: LucideIcon;
  identifierLabel: string;
  identifierPlaceholder: string;
  tone: string;
  dest: string;
}

export default function LoginForm({
  role,
  title,
  subtitle,
  icon: Icon,
  identifierLabel,
  identifierPlaceholder,
  tone,
  dest,
}: Props) {
  const params = useSearchParams();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!identifier.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    const response = await apiPost("/api/auth/login", { identifier, password, role });
    setLoading(false);

    if (!response.ok) {
      setError(response.error || "Login failed");
      toast.error(response.error || "Login failed");
      return;
    }

    toast.success("Welcome back!");
    const from = params.get("from");
    const target = from && from.startsWith(dest) ? from : dest;
    window.location.assign(target);
  }

  return (
    <div className="w-full max-w-5xl">
      <Toaster />

      <div className="grid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-1)] shadow-[0_40px_120px_-50px_rgba(15,23,42,0.10)] backdrop-blur-2xl lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative hidden overflow-hidden border-r border-[var(--border)] p-9 lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_400px_at_20%_0%,rgba(217,164,65,0.06),transparent_65%),radial-gradient(450px_350px_at_90%_100%,rgba(45,212,191,0.04),transparent_65%)]" />
          <div className="relative">
            <Logo size="lg" />
            <div className={`mt-12 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-[var(--chip-text)] shadow-lg`}>
              <Icon className="h-7 w-7" />
            </div>
            <h2 className="mt-6 font-sora text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-[var(--text)]">
              One campus.
              <br />
              Every role connected.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
              Sign in to access the right workspace for your role, with your data scoped and protected.
            </p>
          </div>

          <div className="relative mt-10 grid gap-3">
            {[
              "Role-based, scoped access",
              "Secure session handling",
              "Audit-friendly campus records",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-[var(--muted)]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-9 lg:p-10">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All portals
          </Link>

          <div className="mt-7">
            <div className="flex items-center gap-2 text-[#2DD4BF]">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em]">Secure sign in</span>
            </div>
            <h1 className="mt-3 font-sora text-3xl font-bold tracking-[-0.04em] text-[var(--text)]">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{subtitle}</p>
          </div>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label className="label text-[var(--muted)]" htmlFor="identifier">{identifierLabel}</label>
              <input
                id="identifier"
                className="input border-[var(--border)] bg-[var(--bg-soft)] text-[var(--text)] placeholder:text-[var(--muted)]"
                placeholder={identifierPlaceholder}
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label className="label text-[var(--muted)]" htmlFor="password">Password / PIN</label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  id="password"
                  className="input border-[var(--border)] bg-[var(--bg-soft)] !pl-10 !pr-11 text-[var(--text)] placeholder:text-[var(--muted)]"
                  type={show ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow((visible) => !visible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] transition hover:text-[#2DD4BF]"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-rose-400/[0.15] bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-5 flex items-center gap-2 text-[11px] leading-5 text-[var(--muted)]">
            <LockKeyhole className="h-3.5 w-3.5 shrink-0" />
            Your session is protected. Never share your portal password.
          </p>
        </div>
      </div>
    </div>
  );
}
