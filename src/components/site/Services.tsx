import { ArrowUpRight, Hammer, PaintRoller, PanelsTopLeft, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    title: "Interior Painting",
    text: "Walls, ceilings, trim, doors, cabinets, and polished indoor finishes.",
    tags: "Walls · Trim · Cabinets",
    icon: PaintRoller,
    featured: true,
  },
  {
    title: "Exterior Painting",
    text: "Durable coatings, careful preparation, spray work, and power washing.",
    tags: "Siding · Spray · Power wash",
    icon: PanelsTopLeft,
    featured: false,
  },
  {
    title: "Wood Finishing & Carpentry",
    text: "Custom details, trim, stairs, staining, varnishing, and finish carpentry.",
    tags: "Stairs · Trim · Staining",
    icon: Hammer,
    featured: false,
  },
  {
    title: "Repairs & Prep",
    text: "Drywall, surface correction, siding repair, and the prep that makes finishes last.",
    tags: "Drywall · Siding · Prep",
    icon: Sparkles,
    featured: false,
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="eyebrow">Focused expertise</p>
          <h2 className="mt-4 font-display text-[2.5rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3.6rem]">
            Complete finish
            <br />
            work, <span className="italic">kept simple.</span>
          </h2>
        </div>
        <p className="max-w-xl text-[15px] leading-7 text-muted-foreground lg:justify-self-end">
          One experienced team for the surfaces and details that shape how a property feels — from
          the first repair to the final coat.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {SERVICES.map(({ title, text, tags, icon: Icon, featured }, index) => (
          <Reveal key={title} delay={index * 70} className="h-full">
            <article
              className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] p-5 shadow-elegant ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 ${
                featured ? "bg-ink ring-ink/5" : "bg-card ring-ink/5"
              }`}
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.06]"
                style={{ background: featured ? "var(--primary-foreground)" : "var(--bronze)" }}
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between">
                <span
                  className={`font-display text-sm ${featured ? "text-bronze-soft" : "text-muted-foreground"}`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${
                    featured ? "bg-primary-foreground/10 text-bronze-soft" : "bg-sand text-bronze"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
              </div>

              <h3
                className={`relative mt-6 font-display text-xl leading-tight sm:text-[1.4rem] ${
                  featured ? "text-primary-foreground" : "text-ink"
                }`}
              >
                {title}
              </h3>
              <p
                className={`relative mt-3 flex-1 text-[12.5px] leading-5 ${
                  featured ? "text-primary-foreground/65" : "text-muted-foreground"
                }`}
              >
                {text}
              </p>
              <p
                className={`relative mt-5 text-[9px] font-bold uppercase tracking-[0.13em] ${
                  featured ? "text-bronze-soft" : "text-bronze"
                }`}
              >
                {tags}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <a
        href="#contact"
        className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-bronze"
      >
        Request an estimate for any of these
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
