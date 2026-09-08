import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

const POINTS = [
  {
    title: "Prepare the surface",
    text: "Repairs, sanding, and protection are treated as part of the finish—not an afterthought.",
  },
  {
    title: "Keep the work clear",
    text: "The scope stays understandable from the first conversation through the final details.",
  },
  {
    title: "Look closely at the result",
    text: "Edges, transitions, coverage, and cleanup receive the same attention as the main surface.",
  },
];

export function WhyElite() {
  return (
    <section className="bg-sand px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-20">
        <Reveal>
          <figure className="relative overflow-hidden rounded-[24px_24px_64px_24px] shadow-float">
            <img
              src="/media/project-teal-exterior.webp"
              alt="Elite crew completing exterior painting on a multi-story Massachusetts building"
              width="1080"
              height="820"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute bottom-5 left-5 rounded-xl bg-card px-4 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-ink shadow-elegant sm:bottom-7 sm:left-7">
              Care from prep to finish
            </figcaption>
          </figure>
        </Reveal>

        <Reveal>
          <h2 className="max-w-[11ch] font-display text-[2.8rem] leading-[0.94] tracking-[-0.035em] text-ink sm:text-[4.35rem]">
            Preparation is part of the finish.
          </h2>
          <p className="mt-6 max-w-xl text-[14px] leading-7 text-muted-foreground">
            Beautiful work begins before the first coat. Elite brings painting, carpentry, repairs,
            and finishing into one considered process.
          </p>

          <div className="mt-9 grid gap-7">
            {POINTS.map((point) => (
              <div key={point.title} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-bronze">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{point.title}</h3>
                  <p className="mt-1.5 max-w-lg text-[13px] leading-6 text-muted-foreground">
                    {point.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
