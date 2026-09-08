import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    title: "Interior Painting",
    text: "Walls, ceilings, trim, doors, cabinets, and complete indoor finishes.",
    image: "/media/project-bathroom-vanity.webp",
    alt: "Finished bathroom interior with painted walls, trim, and black vanity",
    className: "lg:col-span-7",
  },
  {
    title: "Exterior Painting",
    text: "Careful preparation and durable finishes for homes and commercial properties.",
    image: "/media/project-dark-gray-exterior.webp",
    alt: "Two-story home prepared and painted in dark gray with contrasting trim",
    className: "lg:col-span-5",
  },
  {
    title: "Wood Finishing & Carpentry",
    text: "Custom trim, stairs, staining, varnishing, and detailed finish carpentry.",
    image: "/media/project-custom-staircase.webp",
    alt: "Custom staircase with natural wood treads, detailed posts, and black railing",
    className: "lg:col-span-5",
  },
  {
    title: "Repairs & Prep",
    text: "Drywall, surface correction, siding repair, and preparation for lasting results.",
    image: "/media/project-multifamily-exterior.webp",
    alt: "Multi-family exterior restoration and preparation work in progress",
    className: "lg:col-span-7",
  },
] as const;

export function Services() {
  return (
    <section id="services" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="grid gap-7 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h2 className="max-w-[12ch] font-display text-[2.8rem] leading-[0.94] tracking-[-0.035em] text-ink sm:text-[4.5rem]">
            Four specialties. One careful finish.
          </h2>
          <p className="max-w-xl text-[14px] leading-7 text-muted-foreground lg:justify-self-end">
            A focused service offering keeps the process clear while covering the surfaces and
            details that shape the entire space.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 55} className={service.className}>
              <article className="group relative min-h-[27rem] overflow-hidden rounded-2xl bg-ink shadow-elegant transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
                <img
                  src={service.image}
                  alt={service.alt}
                  width="1080"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground sm:p-8">
                  <h3 className="max-w-sm font-display text-[2rem] leading-none sm:text-[2.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[13px] leading-6 text-primary-foreground/72">
                    {service.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-elegant transition-all hover:-translate-y-1 hover:bg-bronze hover:shadow-lift"
        >
          Discuss your project
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
