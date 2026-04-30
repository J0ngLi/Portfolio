import Link from "next/link";
import { HeroBackdrop } from "@/components/effects/HeroBackdrop";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden md:min-h-[calc(100vh-4.25rem)]">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#4f8ef7]/90 md:text-[11px]">
          Developer & Founder · London → Berlin
        </p>
        <h1 className="font-display mt-7 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl">
          JLi Studio
        </h1>
        <p className="font-display mx-auto mt-8 max-w-xl text-xl italic text-white/75 md:text-2xl md:leading-relaxed">
          Websites. AI Tools.{" "}
          <span className="bg-gradient-to-r from-[#4f8ef7] to-[#a259ff] bg-clip-text font-medium not-italic text-transparent">
            Built properly.
          </span>
        </p>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link
            href="/contact/"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#a259ff] px-10 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0a0a0f] shadow-[0_0_40px_-10px_rgba(79,142,247,0.55)] transition hover:brightness-110"
          >
            Get In Touch
          </Link>
          <Link
            href="/projects/"
            className="group relative inline-flex min-w-[200px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-10 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition hover:border-[#4f8ef7]/50 hover:bg-[#4f8ef7]/10"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#4f8ef7]/20 to-[#a259ff]/20 opacity-0 transition group-hover:opacity-100" />
            <span className="relative">See My Work</span>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-10 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-white/25">
        Scroll
      </div>
    </section>
  );
}
