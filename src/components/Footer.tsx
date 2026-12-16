import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--footer-bg)]">
      <div className="site-container flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-[var(--muted)]">
          &copy; {new Date().getFullYear()} Bismi College · Smart Campus Management
        </p>
        <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
          <span>Designed and built by AAHA</span>
          <span className="h-3 w-px bg-[var(--border)]" />
          <Link
            href="mailto:hubaibahamedaaha@gmail.com"
            className="inline-flex items-center gap-1.5 text-[var(--muted)] transition hover:text-[#2DD4BF]"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
