import Link from "next/link";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";
import OrbitalScene from "@/components/3d/OrbitalScene";
import { ArrowLeft, LifeBuoy } from "lucide-react";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_600px_at_80%_-10%,rgba(79,70,229,0.18),transparent_65%),radial-gradient(700px_500px_at_5%_90%,rgba(45,212,191,0.08),transparent_65%)]" />
      <OrbitalScene opacity={0.38} />

      <header className="relative z-20">
        <div className="site-container flex h-20 items-center justify-between">
          <Link href="/" aria-label="Bismi College home">
            <Logo size="lg" />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className="btn btn-ghost btn-sm">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <div className="hidden sm:block">
              <a
                href="mailto:hubaibahamedaaha@gmail.com"
                className="btn btn-ghost btn-sm"
              >
                <LifeBuoy className="h-4 w-4" /> Support
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-8 sm:py-12">
        {children}
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
