import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { ImagePlaceholder } from "./ImagePlaceholder";

const CATEGORIES = [
  "Interior painting & finish work",
  "Bathroom finish",
  "Deck restoration",
  "Finish carpentry",
  "Exterior painting",
];

export function Gallery() {
  return (
    <section id="work" className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-sand px-4 py-10 sm:rounded-[40px] sm:px-8 sm:py-12 lg:px-12">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Real Elite projects</p>
            <h2 className="mt-4 max-w-xl font-display text-[2.2rem] leading-[1.02] text-ink sm:text-[2.9rem]">
              Work that speaks through the details.
            </h2>
          </div>
          <a
            href="https://www.instagram.com/elitecarpentryandpainting/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-card px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-elegant transition-all hover:-translate-y-1 hover:shadow-lift sm:self-auto"
          >
            More on Instagram
            <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {CATEGORIES.map((caption, index) => (
            <Reveal key={caption} delay={index * 60} className="h-full">
              <ImagePlaceholder label={caption} className="aspect-square" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
