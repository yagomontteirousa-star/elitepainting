import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const PROJECTS = [
  {
    src: "/media/project-interior-great-room.webp",
    alt: "Bright remodeled living room with vaulted ceiling, fireplace, fresh paint, and detailed trim",
    title: "Interior painting & finish work",
    className: "min-h-[32rem] lg:col-span-7 lg:row-span-2 lg:min-h-[43rem]",
    position: "center 34%",
  },
  {
    src: "/media/project-luxury-bathroom.webp",
    alt: "High-end bathroom renovation with freestanding tub, detailed tile, and black-trim windows",
    title: "Bathroom finish",
    className: "min-h-[26rem] sm:min-h-[30rem] lg:col-span-5 lg:min-h-0",
    position: "center",
  },
  {
    src: "/media/project-commercial-sign.webp",
    alt: "Green and gold carved law offices sign restored and painted by Elite",
    title: "Detailed commercial painting",
    className: "min-h-[24rem] lg:col-span-5 lg:min-h-0",
    position: "center",
  },
  {
    src: "/media/project-refinished-deck.webp",
    alt: "Wood deck refinished with a rich protective stain",
    title: "Wood restoration",
    className: "min-h-[24rem] lg:col-span-4",
    position: "center 25%",
  },
  {
    src: "/media/project-bathroom-vanity.webp",
    alt: "Completed bathroom with black double vanity, white tile, and fresh painted walls",
    title: "Complete room finish",
    className: "min-h-[24rem] lg:col-span-4",
    position: "center",
  },
  {
    src: "/media/project-teal-exterior.webp",
    alt: "Exterior painting in progress on a multi-story teal building",
    title: "Exterior transformation",
    className: "min-h-[24rem] lg:col-span-4",
    position: "center",
  },
] as const;

export function Gallery() {
  return (
    <section id="work" className="bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <h2 className="max-w-[12ch] font-display text-[2.8rem] leading-[0.94] tracking-[-0.035em] text-primary-foreground sm:text-[4.5rem]">
            The finish is the proof.
          </h2>
          <div className="lg:justify-self-end">
            <p className="max-w-xl text-[14px] leading-7 text-primary-foreground/65">
              A selection of real residential and commercial work from Elite Carpentry and Painting.
            </p>
            <a
              href="https://www.instagram.com/elitecarpentryandpainting/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-foreground px-5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink transition-all hover:-translate-y-1 hover:bg-bronze hover:text-primary-foreground"
            >
              See more projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[20.75rem]">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.src} delay={index * 50} className={project.className}>
              <figure className="group relative h-full overflow-hidden rounded-[24px] bg-primary-foreground/5 shadow-elegant">
                <img
                  src={project.src}
                  alt={project.alt}
                  width="1080"
                  height="1080"
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  style={{ objectPosition: project.position }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/85 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-primary-foreground sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="font-display text-xl sm:text-2xl">{project.title}</span>
                  <span className="shrink-0 text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground/60">
                    Real project
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
