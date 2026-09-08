import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Reveal } from "./Reveal";
import { GoogleGIcon } from "./GoogleGIcon";

const REVIEWS = [
  {
    name: "Elizabeth Genovese-Clifton",
    text: "Douglas and his crew painted a home we purchased before we moved in. They painted the kitchen cabinets and several rooms. They also added wainscoting in the dining room. Prices were fair. The quality of the work was excellent. They worked efficiently so we could move in ASAP. Highly recommend!",
  },
  {
    name: "Steven Medeiros",
    text: "Elite Carpentry did an unbelievable job on 3 of my properties in Cohasset. They were on time very neat and great pricing also the painting and carpentry skills were outstanding. I will be using them again very soon.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="max-w-[13ch] font-display text-[2.8rem] leading-[0.94] tracking-[-0.035em] text-ink sm:text-[4.5rem]">
            Trusted for the work—and how it gets done.
          </h2>
          <a
            href={BUSINESS.google}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-16 items-center gap-4 rounded-2xl bg-card px-5 shadow-lift transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-bronze">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-2xl leading-none text-ink">
                {BUSINESS.googleRating} <span className="text-sm text-muted-foreground">/ 5</span>
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                {BUSINESS.googleReviewCount} Google reviews
              </span>
            </span>
            <ArrowUpRight className="ml-2 h-4 w-4 text-bronze" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {REVIEWS.map((review) => (
            <Reveal key={review.name}>
              <article className="flex h-full flex-col rounded-2xl bg-card p-7 shadow-elegant sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <GoogleGIcon className="h-6 w-6" />
                  <span className="flex gap-1 text-bronze" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </span>
                </div>
                <blockquote className="mt-7 flex-1 font-display text-[1.45rem] leading-[1.35] text-ink sm:text-[1.7rem]">
                  “{review.text}”
                </blockquote>
                <footer className="mt-7">
                  <p className="text-[12px] font-bold text-ink">{review.name}</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Verified Google review
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
