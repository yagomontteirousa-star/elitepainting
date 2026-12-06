import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { GoogleGIcon } from "./GoogleGIcon";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    videoRef.current?.pause();
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[#0f7bc4]/25 blur-[140px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="roller-sheen absolute -inset-y-1/4 left-0 w-[55%] min-w-[420px]" />
      </div>
      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 pb-14 pt-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-32">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <img
            src="/media/elite-carpentry-painting-logo.webp"
            alt="Elite Carpentry and Painting"
            width="640"
            height="417"
            fetchPriority="high"
            className="mb-8 h-[118px] w-auto object-contain drop-shadow-[0_12px_40px_rgba(15,123,196,0.45)] sm:h-[140px] lg:h-[150px]"
          />
          <h1 className="text-[clamp(2.75rem,7.4vw,6rem)] leading-[0.92]">
            Built right.
            <br />
            <span className="text-bronze-soft">Finished</span> beautifully.
          </h1>
          <p className="mt-7 max-w-[22rem] text-[16px] leading-7 text-white/70 sm:text-[17px]">
            Painting, carpentry, and remodeling across Greater Boston.
          </p>
          <a
            href={BUSINESS.google}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 text-[14px] text-white/70 hover:text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <GoogleGIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="flex items-center gap-1 text-left text-[#fbbc04]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span className="mt-0.5 block text-left">
                {BUSINESS.googleRating} from {BUSINESS.googleReviewCount} Google reviews
              </span>
            </span>
          </a>
        </div>

        {/* Mosaic of real work: video tall left, two photos stacked right */}
        <div className="grid h-[440px] grid-cols-[1.1fr_1fr] grid-rows-2 gap-3 sm:h-[560px] lg:h-[620px]">
          <div className="relative row-span-2 overflow-hidden rounded-[24px] bg-white/5">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/work/video/hero-loop.webp"
              aria-label="Freshly repainted Victorian home exterior"
            >
              <source src="/work/video/hero-loop.mp4" type="video/mp4" />
            </video>
          </div>
          <figure className="relative overflow-hidden rounded-[24px]">
            <img
              src="/work/deck-1790.webp"
              alt="Hardwood deck with built-in steps"
              width="1200"
              height="1600"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute left-3 top-3 rounded-full bg-black/45 px-3 py-1.5 text-[12px] font-medium backdrop-blur-md">
              Decks
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-[24px]">
            <img
              src="/work/kitchen-2505.webp"
              alt="Kitchen remodel with navy cabinets and blue tile backsplash"
              width="1024"
              height="768"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute left-3 top-3 rounded-full bg-black/45 px-3 py-1.5 text-[12px] font-medium backdrop-blur-md">
              Kitchens
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
