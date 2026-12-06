import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { BUSINESS } from "@/lib/business";
import { GoogleGIcon } from "./GoogleGIcon";

// Real Google reviews supplied by the client. Do not edit wording beyond trimming.
const REVIEWS = [
  [
    "Elizabeth Genovese-Clifton",
    "Douglas and his crew painted a home we purchased before we moved in. They painted the kitchen cabinets and several rooms. They also added wainscoting in the dining room. Prices were fair. The quality of the work was excellent. They worked efficiently so we could move in ASAP. Douglas then helped us freshen up our former apartment so new tenants could move in. Highly recommend!",
  ],
  [
    "Steven Medeiros",
    "Elite Carpentry did an unbelievable job on 3 of my properties in Cohasset. They were on time very neat and great pricing also the painting and carpentry skills were outstanding I will be using them again very soon.",
  ],
  [
    "Madeline Jacquet",
    "Douglas and his crew came up with great ideas and did wonderful work in the design and construction of durable, good-looking storage shelves for our basement. They were pleasant to work with, finished on schedule, and came in at estimate. We highly recommend Elite Carpentry and Painting and look forward to working with them again.",
  ],
  [
    "Kristine Buonopane",
    "Loved working with Douglas and his team. They did an excellent job with prepping, painting and cleaning up. Highly recommend!!",
  ],
  [
    "Izabella Ramos",
    "I’m very happy with the results. Douglas went above and beyond—easy to communicate with, responsive, and his work is outstanding. I highly recommend him. I was introduced to Douglas through a friend who spoke highly of both his work and his honesty, and I can see why.",
  ],
  [
    "Jordan Malmstrom",
    "Douglas and his crew were great! Their professionalism, communication and the work they did was outstanding!",
  ],
  [
    "Angela Garry",
    "Doug and his team at Elite Carpentry do a great job. Doug is professional and does a great job communicating and clarifying the customer’s expectations.",
  ],
  [
    "Doreen Beinart",
    "Douglas is extremely knowledgeable, fairly - priced and skilled contractor and a lovely, honest person to work with. I can't recommend him and his team highly enough!",
  ],
  [
    "Debbie Cole",
    "I was beyond happy with the professionalism of Douglas and his team. Very communicative, responsive and great work. Transparent and fair in pricing both materials and labor. Truly would use this company for all my future work.",
  ],
  [
    "Gretchen Nash",
    "Douglas and his crew power washed my house, replaced/rebuilt my front porch and a variety of other jobs that I was really happy with",
  ],
  [
    "Mr.plaster solutions",
    "Elite carpenter, I've used it many times, they are responsible workers who always worry about delivering a great job. Thanks Douglas for everything!",
  ],
  [
    "Cassio Bissoli",
    "Elite Carpntry and Painting did an excellent job painting our walls at our new house. They were friendly and great to communicate with. I truly recommend them.",
  ],
  [
    "kristin casey",
    "Douglas and his crew are exceptional. He has done two jobs for me. He arrived promptly, worked efficiently and both projects turned out perfectly. I highly recommend Douglas and Elite.",
  ],
  [
    "Joe Casey",
    "Douglas and his team did exceptional work. After looking at a number of alternatives, Elite was clearly the cost-effective provider. The project was easy to arrange and they were proficient in getting it done on schedule. I will definitely use them again!",
  ],
  [
    "Regina O'Toole",
    "Douglas and his team were kind, competent and detailed. They are a pleasure to work with and I’m happy with the results - painting, plaster repair, tile repair, and helpful advice.",
  ],
  [
    "Cynthia Paris",
    "Excellent carpentry and roofing work. My deck was demolished and a new roof installed. the project was completed ahead of time and the cost was reasonable. I plan to have my kitchen done with them. I highly recommend elite carpentry and painting!",
  ],
  [
    "David Lyons",
    "Muito profissionais, ágeis e realizaram um ótimo trabalho em todas as fases do meu projeto de reforma. Com certeza, contratarei a Elite novamente.",
  ],
  [
    "Andrew French",
    "I have used this company since 2013. They have always provided great service. Their work is great as I have obviously been using them for 12 years. They will work around your schedule and needs. No long waits when making an appointment. I highly recommend them for great work and reasonable price",
  ],
] as const;

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

const HALF = Math.ceil(REVIEWS.length / 2);
const ROWS = [REVIEWS.slice(0, HALF), REVIEWS.slice(HALF)];

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-[#fbbc04]" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-4 overflow-hidden bg-sand py-24 sm:py-32">
      <Reveal className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze">
            Reviews
          </p>
          <h2 className="mt-4 max-w-[13ch] text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.95]">
            Homeowners say it best.
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-6 rounded-[24px] bg-card p-6 shadow-elegant sm:p-7">
          <div className="flex items-center gap-4">
            <span className="display text-[3.6rem] leading-none">{BUSINESS.googleRating}</span>
            <span>
              <Stars />
              <span className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <GoogleGIcon className="h-4 w-4" />
                {BUSINESS.googleReviewCount} Google reviews
              </span>
            </span>
          </div>
          <a
            href={BUSINESS.google}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-white transition-colors hover:bg-primary"
          >
            Write a review
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <div
        role="region"
        aria-label="Google reviews"
        className="mt-14 grid gap-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
      >
        {ROWS.map((row, r) => (
          <div key={r} className="marquee overflow-hidden">
            <ul
              className="marquee-track flex w-max gap-4 py-2"
              style={r === 1 ? { animationDirection: "reverse" } : undefined}
            >
              {[...row, ...row].map(([name, text], index) => (
                <li
                  key={index}
                  aria-hidden={index >= row.length}
                  className="flex w-[300px] shrink-0 flex-col rounded-[22px] bg-card p-6 shadow-elegant sm:w-[380px]"
                >
                  <div className="flex items-center justify-between">
                    <Stars className="h-3.5 w-3.5" />
                    <GoogleGIcon className="h-5 w-5" />
                  </div>
                  <blockquote className="mt-4 line-clamp-4 flex-1 text-[15px] leading-6 text-foreground/85">
                    “{text}”
                  </blockquote>
                  <footer className="mt-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[12px] font-semibold text-white">
                      {initials(name)}
                    </span>
                    <span className="text-[14px] font-semibold capitalize">{name}</span>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-8 px-5 text-center text-[13px] text-muted-foreground">
        Reviews sourced directly from Google.
      </p>
    </section>
  );
}
