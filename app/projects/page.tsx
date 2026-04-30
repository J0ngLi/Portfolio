import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ExamCruncherAI, Caf\u00e9 Lumen, Crown & Steel \u2014 builds for students, hospitality, and local business.",
};

// TODO: When Vercel demos are live, replace href="#" on "View Demo" for Café Lumen and Crown & Steel with the real URLs in this file.
type ProjectEntry = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  demoPlaceholder?: boolean;
};

const projects: ProjectEntry[] = [
  {
    title: "ExamCruncherAI",
    description:
      "AI-powered exam revision platform built with OpenAI API. Helps students prepare for exams with intelligent question generation and feedback.",
    tags: ["Next.js", "OpenAI API", "AI", "Education"],
    liveUrl: "https://examcruncherai-git-main-j0nglis-projects.vercel.app",
    githubUrl: "https://github.com/J0ngLi/examcruncherai",
  },
  {
    title: "Caf\u00e9 Lumen",
    description:
      "Full multilingual caf\u00e9 website template with menu, gallery, about section, and contact page. Built in one day.",
    tags: ["Multilingual", "Template", "Hospitality"],
    demoPlaceholder: true,
  },
  {
    title: "Crown & Steel",
    description:
      "Premium barbershop website template with services and pricing, online booking form, gallery, and Google Maps contact page. Built in one day.",
    tags: ["Booking", "Template", "Local business"],
    demoPlaceholder: true,
  },
];

export default function ProjectsPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#4f8ef7]/90">
          Selected work
        </p>
        <h1 className="font-display mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
          Projects
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/55">
          {
            "From AI study tools to polished templates for hospitality and retail \u2014 proof that small teams and solo founders can ship big."
          }
        </p>
      </Reveal>

      <div className="mt-16 grid gap-8 md:gap-10">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.06}>
            <article className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#14141d] to-[#0d0d14] p-8 md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#4f8ef7]/10 blur-3xl transition group-hover:bg-[#a259ff]/15" />
              <div className="relative">
                <h2 className="font-display text-3xl text-white md:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/60">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/[0.06] bg-black/25 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/55"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#a259ff] px-8 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0f] transition hover:brightness-110"
                    >
                      View live
                    </Link>
                  ) : null}
                  {project.githubUrl ? (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/85 transition hover:border-[#4f8ef7]/40 hover:bg-white/[0.04]"
                    >
                      GitHub
                    </Link>
                  ) : null}
                  {project.demoPlaceholder ? (
                    <Link
                      href="#"
                      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#a259ff] px-8 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0f] transition hover:brightness-110"
                    >
                      View Demo
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p className="mt-16 border-t border-white/[0.06] pt-12 text-center font-mono text-[12px] uppercase tracking-[0.2em] text-white/40">
          More coming soon. Currently building for clients.
        </p>
      </Reveal>
    </div>
  );
}
