import { useEffect, useRef } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { Reveal } from "./Reveal";
import { GoogleGIcon } from "./GoogleGIcon";

const REVIEWS = [
  {
    name: "Elizabeth Genovese-Clifton",
    text: "Douglas and his crew painted a home we purchased before we moved in. They painted the kitchen cabinets and several rooms. They also added wainscoting in the dining room. Prices were fair. The quality of the work was excellent. They worked efficiently so we could move in ASAP. Douglas then helped us freshen up our former apartment so new tenants could move in. Highly recommend!",
  },
  {
    name: "Steven Medeiros",
    text: "Elite Carpentry did an unbelievable job on 3 of my properties in Cohasset. They were on time very neat and great pricing also the painting and carpentry skills were outstanding I will be using them again very soon.",
  },
  {
    name: "Madeline Jacquet",
    text: "Douglas and his crew came up with great ideas and did wonderful work in the design and construction of durable, good-looking storage shelves for our basement. They were pleasant to work with, finished on schedule, and came in at estimate. We highly recommend Elite Carpentry and Painting and look forward to working with them again.",
  },
  {
    name: "Kristine Buonopane",
    text: "Loved working with Douglas and his team. They did an excellent job with prepping, painting and cleaning up. Highly recommend!!",
  },
  {
    name: "Izabella Ramos",
    text: "I'm very happy with the results. Douglas went above and beyond—easy to communicate with, responsive, and his work is outstanding. I highly recommend him. I was introduced to Douglas through a friend who spoke highly of both his work and his honesty, and I can see why.",
  },
  {
    name: "Jordan Malmstrom",
    text: "Douglas and his crew were great! Their professionalism, communication and the work they did was outstanding!",
  },
  {
    name: "Angela Garry",
    text: "Doug and his team at Elite Carpentry do a great job. Doug is professional and does a great job communicating and clarifying the customer's expectations.",
  },
  {
    name: "Doreen Beinart",
    text: "Douglas is extremely knowledgeable, fairly-priced and skilled contractor and a lovely, honest person to work with. I can't recommend him and his team highly enough!",
  },
  {
    name: "Debbie Cole",
    text: "I was beyond happy with the professionalism of Douglas and his team. Very communicative, responsive and great work. Transparent and fair in pricing both materials and labor. Truly would use this company for all my future work.",
  },
  {
    name: "Gretchen Nash",
    text: "Douglas and his crew power washed my house, replaced/rebuilt my front porch and a variety of other jobs that I was really happy with.",
  },
  {
    name: "Mr.plaster solutions",
    text: "Elite carpenter, I've used it many times, they are responsible workers who always worry about delivering a great job. Thanks Douglas for everything!",
  },
  {
    name: "Cassio Bissoli",
    text: "Elite Carpntry and Painting did an excellent job painting our walls at our new house. They were friendly and great to communicate with. I truly recommend them.",
  },
  {
    name: "kristin casey",
    text: "Douglas and his crew are exceptional. He has done two jobs for me. He arrived promptly, worked efficiently and both projects turned out perfectly. I highly recommend Douglas and Elite.",
  },
  {
    name: "Joe Casey",
    text: "Douglas and his team did exceptional work. After looking at a number of alternatives, Elite was clearly the cost-effective provider. The project was easy to arrange and they were proficient in getting it done on schedule. I will definitely use them again!",
  },
  {
    name: "Regina O'Toole",
    text: "Douglas and his team were kind, competent and detailed. They are a pleasure to work with and I'm happy with the results - painting, plaster repair, tile repair, and helpful advice.",
  },
  {
    name: "Cynthia Paris",
    text: "Excellent carpentry and roofing work. My deck was demolished and a new roof installed. The project was completed ahead of time and the cost was reasonable. I plan to have my kitchen done with them. I highly recommend elite carpentry and painting!",
  },
  {
    name: "David Lyons",
    text: "Muito profissionais, ágeis e realizaram um ótimo trabalho em todas as fases do meu projeto de reforma. Com certeza, contratarei a Elite novamente.",
  },
  {
    name: "Andrew French",
    text: "I have used this company since 2013. They have always provided great service. Their work is great as I have obviously been using them for 12 years. They will work around your schedule and needs. No long waits when making an appointment. I highly recommend them for great work and reasonable price.",
  },
];

const LOOP = [...REVIEWS, ...REVIEWS];
const SPEED_PX_PER_SEC = 34;

function truncate(text: string, max = 260) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).trimEnd()}…`;
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <article className="flex h-[19rem] w-[19rem] shrink-0 select-none flex-col rounded-[24px] bg-card p-6 shadow-elegant ring-1 ring-ink/6 sm:h-[20rem] sm:w-[22rem] sm:p-7">
      <div className="flex items-center justify-between">
        <div className="relative">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-[12px] font-bold text-bronze">
            {getInitials(review.name)}
          </span>
          <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-card shadow-elegant ring-1 ring-ink/8">
            <GoogleGIcon className="h-3 w-3" />
          </span>
        </div>
        <span className="flex gap-1 text-bronze" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, star) => (
            <Star key={star} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ))}
        </span>
      </div>
      <blockquote className="mt-5 line-clamp-[8] flex-1 text-[14px] leading-[1.55] text-ink">
        {truncate(review.text)}
      </blockquote>
      <div className="mt-5 border-t border-ink/8 pt-4">
        <p className="text-[12px] font-bold text-ink">{review.name}</p>
        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
          Verified Google review
        </p>
      </div>
    </article>
  );
}

function ReviewsMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;

    const tick = (time: number) => {
      if (!last) last = time;
      const dt = time - last;
      last = time;

      el.scrollLeft += (SPEED_PX_PER_SEC * dt) / 1000;
      const half = el.scrollWidth / 2;
      if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="relative"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0, black 48px, black calc(100% - 48px), transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, black 48px, black calc(100% - 48px), transparent 100%)",
      }}
    >
      <div
        ref={trackRef}
        aria-hidden="true"
        className="flex touch-none select-none gap-4 overflow-hidden py-3 pointer-events-none sm:gap-5"
      >
        {LOOP.map((review, index) => (
          <ReviewCard key={`${review.name}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="eyebrow">Verified Google reviews</p>
            <h2 className="mt-4 max-w-2xl font-display text-[2.3rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3rem]">
              Trusted for the work —<br />
              <span className="italic">and how the work gets done.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={BUSINESS.google}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[22px] bg-card px-5 py-4 shadow-lift ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-bronze">
                <Star className="h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-2xl leading-none text-ink">
                  {BUSINESS.googleRating}{" "}
                  <span className="text-base text-muted-foreground">/ 5</span>
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                  {BUSINESS.googleReviewCount} Google reviews
                </span>
              </span>
              <ArrowUpRight className="ml-2 h-4 w-4 text-bronze" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>

      <ul className="sr-only">
        {REVIEWS.map((review) => (
          <li key={review.name}>
            {review.name}, 5 out of 5 stars: {review.text}
          </li>
        ))}
      </ul>

      <Reveal delay={100} className="mt-10">
        <ReviewsMarquee />
      </Reveal>

      <div className="mx-auto mt-8 flex max-w-[1180px] flex-col items-center gap-4 px-5 text-center sm:px-8">
        <a
          href={BUSINESS.google}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:bg-bronze hover:shadow-lift"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground">
            <GoogleGIcon className="h-3 w-3" />
          </span>
          Write a review on Google
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">
          Reviews sourced directly from Google
        </p>
      </div>
    </section>
  );
}
