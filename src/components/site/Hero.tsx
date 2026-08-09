import { useEffect, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const SLIDES = [
  {
    src: "/media/interior-remodel.webp",
    alt: "Bright completed interior remodel with vaulted ceiling, white trim, and fresh paint by Elite Carpentry and Painting",
  },
  {
    src: "/media/exterior-two-tone.webp",
    alt: "Completed exterior painting with two-tone trim on a Massachusetts property",
  },
  {
    src: "/media/bathroom-highend.webp",
    alt: "High-end bathroom renovation with freestanding tub and custom lighting",
  },
  {
    src: "/media/exterior-storefront.webp",
    alt: "Completed exterior painting on a multi-story storefront building",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative isolate flex flex-col items-center justify-center overflow-hidden px-5 py-24 sm:min-h-[82vh] sm:py-32"
    >
      <div className="absolute inset-0 -z-20 bg-ink">
        {SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={active === index ? slide.alt : ""}
            width="1600"
            height="1200"
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
            aria-hidden={active !== index}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out motion-safe:animate-[kenburns_9s_ease-out_forwards] ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/75" />

      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-bronze-soft">
          <span className="h-px w-6 bg-bronze-soft" aria-hidden="true" />
          Painting &amp; carpentry — Massachusetts
          <span className="h-px w-6 bg-bronze-soft" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-[2.75rem] leading-[1] tracking-[-0.02em] text-primary-foreground sm:text-[3.75rem] lg:text-[4.5rem]">
          Elevated finishes,
          <br />
          <span className="italic text-bronze-soft">built</span> around your home.
        </h1>

        <p className="mt-6 max-w-md text-[15px] leading-7 text-primary-foreground/75">
          Precise painting, refined carpentry, and thoughtful preparation for interiors and
          exteriors across Greater Boston, the North Shore, and the South Shore.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-primary-foreground px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-ink shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-bronze hover:text-primary-foreground"
          >
            Get a free estimate
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-13 items-center justify-center rounded-full border border-primary-foreground/35 px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary-foreground/70"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>

        <div className="mt-8 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary-foreground/65">
          <span className="flex items-center gap-1.5 text-primary-foreground">
            <Star className="h-3.5 w-3.5 fill-bronze-soft text-bronze-soft" aria-hidden="true" />
            {BUSINESS.googleRating} rated
          </span>
          <span className="h-1 w-1 rounded-full bg-primary-foreground/30" aria-hidden="true" />
          <span>Licensed &amp; insured</span>
          <span
            className="hidden h-1 w-1 rounded-full bg-primary-foreground/30 sm:block"
            aria-hidden="true"
          />
          <span className="hidden sm:block">Free on-site estimates</span>
        </div>

        <div className="mt-9 flex items-center gap-2" role="tablist" aria-label="Hero photos">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={`Show photo ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === index ? "w-6 bg-primary-foreground" : "w-1.5 bg-primary-foreground/35"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
