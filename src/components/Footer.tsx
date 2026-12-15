import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030711]/40">
      <div className="site-container flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-white/25">
          &copy; {new Date().getFullYear()} Bismi College · Smart Campus Management
        </p>
        <div className="flex items-center gap-3 text-xs text-white/25">
          <span>Designed and built by AAHA</span>
          <span className="h-3 w-px bg-white/10" />
          <Link
            href="mailto:hubaibahamedaaha@gmail.com"
            className="inline-flex items-center gap-1.5 text-white/40 transition hover:text-[#2DD4BF]"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
