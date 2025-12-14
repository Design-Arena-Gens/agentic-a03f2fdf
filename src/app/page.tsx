import { AboutSection } from "@/components/AboutSection";
import { Aurora } from "@/components/Aurora";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { NavBar } from "@/components/NavBar";
import { TimelineSection } from "@/components/TimelineSection";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070910]">
      <NavBar />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 pb-24">
        <HeroSection />
        <AboutSection />
        <TimelineSection />
        <ContactSection />
        <Footer />
      </main>
      <Aurora className="opacity-80" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(86,246,255,0.08),_transparent_55%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,84,212,0.1),_transparent_55%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-32 bg-gradient-to-b from-[#070910] to-transparent" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070910] to-transparent" />
    </div>
  );
}
