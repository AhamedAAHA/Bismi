import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { LandingSections } from "@/components/landing/LandingSections";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip pt-16 md:pt-24">
      <Navbar />
      <Hero />
      <LandingSections />
      <Footer />
    </main>
  );
}
