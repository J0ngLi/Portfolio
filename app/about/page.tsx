import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Developer and founder at JLi Studio \u2014 London to Berlin, languages, stack, and who I build for.",
};

const languages = [
  "English \u2014 C2",
  "German \u2014 B2",
  "Russian \u2014 Native",
  "Kazakh \u2014 Native",
  "Spanish \u2014 Advanced",
];

const technical = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "HTML / CSS / JavaScript",
  "OpenAI API",
  "Claude API",
  "AI-assisted development",
  "Vercel deployment",
  "Hostinger hosting",
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#4f8ef7]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-40 h-80 w-80 rounded-full bg-[#a259ff]/10 blur-[100px]" />

      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#a259ff]/90">
            About
          </p>
          <h1 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            Built from scratch.
            <br />
            <span className="text-white/45">Just like my clients&apos; websites.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 max-w-2xl space-y-6 text-[17px] leading-relaxed text-white/65 md:text-lg">
            <p>
              {
                "I\u2019m Zhanali \u2014 developer and founder at JLi Studio. I grew up moving between countries, picked up five languages, and taught myself to build when nobody else was going to do it for me. I\u2019m in London now and Berlin-bound this summer. I ship websites and AI tools for cafés, barbershops, startups, creators, students, personal brands, and anyone who needs something that looks legit and works hard \u2014 not another forgettable template. Fast turnaround. Fair pricing. Results you can actually show people."
              }
            </p>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-white/[0.07] bg-[#12121a]/80 p-8 backdrop-blur-sm md:p-10">
              <h2 className="font-display text-2xl text-white md:text-3xl">
                Languages
              </h2>
              <ul className="mt-8 space-y-4 font-mono text-[13px] leading-relaxed text-white/55 md:text-sm">
                {languages.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-white/[0.05] pb-4 last:border-0 last:pb-0"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#a259ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="rounded-2xl border border-white/[0.07] bg-[#16161f]/90 p-8 backdrop-blur-sm md:p-10">
              <h2 className="font-display text-2xl text-white md:text-3xl">
                Technical skills
              </h2>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {technical.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
