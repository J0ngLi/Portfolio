import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website packages from Starter to Premium \u2014 DM for an exact quote. Hosting from \u00a375/month.",
};

const packages = [
  {
    name: "Starter",
    price: "Starting from \u00a3300",
    items: [
      "Clean one-page website",
      "Mobile responsive",
      "Contact form",
      "Google Maps",
    ],
  },
  {
    name: "Standard",
    price: "Starting from \u00a3450",
    items: [
      "Multi-page website",
      "Gallery",
      "Services or menu page",
      "SEO basics",
    ],
  },
  {
    name: "Growth",
    price: "Starting from \u00a3700",
    items: [
      "Everything in Standard",
      "AI chatbot",
      "Lead capture",
      "Social media integration",
    ],
  },
  {
    name: "Premium",
    price: "Starting from \u00a31,000",
    items: [
      "Full custom build",
      "CRM automation",
      "AI tools",
      "Analytics",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#a259ff]/90">
          Services
        </p>
        <h1 className="font-display mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
          Packages
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/55">
          {
            "Whether you\u2019re a solo barber, a student with an idea, or a small team scaling up \u2014 we align on scope first. Pricing stays ballpark until we talk; DM for a quote that fits what you actually need."
          }
        </p>
      </Reveal>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:gap-10">
        {packages.map((pkg, i) => (
          <Reveal key={pkg.name} delay={i * 0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#13131c] p-8 transition hover:border-[#4f8ef7]/25 hover:shadow-[0_0_60px_-20px_rgba(79,142,247,0.35)] md:p-10">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-3xl text-white">{pkg.name}</h2>
              </div>
              <p className="font-mono mt-4 text-sm tracking-wide text-[#4f8ef7]">
                {pkg.price}
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-[15px] text-white/65">
                {pkg.items.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#a259ff]"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-10 border-t border-white/[0.06] pt-6 font-mono text-[11px] uppercase tracking-wide text-white/40">
                {"Monthly hosting and maintenance from \u00a375/month."}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-20 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#4f8ef7]/10 via-transparent to-[#a259ff]/10 px-8 py-12 text-center md:px-16 md:py-16">
          <p className="font-display text-2xl font-bold leading-snug text-white md:text-3xl">
            Not sure which package? DM me and we&apos;ll figure it out together.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
