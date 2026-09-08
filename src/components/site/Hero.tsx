import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Pause, Play, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    videoRef.current?.pause();
    setPlaying(false);
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-36"
    >
      <div className="absolute inset-x-0 top-0 -z-20 h-[72%] bg-sand" aria-hidden="true" />
      <div
        className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-secondary/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="relative z-10">
          <h1 className="max-w-[10ch] font-display text-[3.25rem] leading-[0.93] tracking-[-0.035em] text-ink sm:text-[4.8rem] lg:text-[5.55rem]">
            Finish work that changes how a home feels.
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
            Precise painting, refined carpentry, and careful preparation for interiors and exteriors
            across {BUSINESS.area}.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-bronze"
            >
              Get a free estimate
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-card px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-ink shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-[12px] font-semibold text-foreground/70">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-bronze" aria-hidden="true" /> Licensed &amp; insured
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-bronze" aria-hidden="true" /> Free on-site estimates
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-3xl lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px_24px_72px_24px] bg-ink shadow-float sm:aspect-[16/11] lg:aspect-[5/6]">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/media/project-video-poster.webp"
              aria-label="Completed Elite interior project with custom finishes"
            >
              <source src="/media/elite-interior-project-video.mp4" type="video/mp4" />
            </video>
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/10"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={toggleVideo}
              className="absolute right-5 top-5 flex min-h-11 items-center gap-2 rounded-full bg-card/92 px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-elegant transition-transform hover:-translate-y-0.5"
              aria-label={playing ? "Pause project video" : "Play project video"}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {playing ? "Pause" : "Play"}
            </button>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-primary-foreground sm:bottom-8 sm:left-8 sm:right-8 lg:left-48">
              <p className="max-w-xs font-display text-2xl leading-tight sm:text-3xl">
                Real work. Real spaces. Elite finish.
              </p>
              <span className="hidden rounded-full border border-primary-foreground/25 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] sm:block">
                Project film
              </span>
            </div>
          </div>

          <figure className="absolute -bottom-10 -left-8 hidden w-44 overflow-hidden rounded-2xl bg-card p-2 shadow-float lg:block xl:-left-14 xl:w-52">
            <img
              src="/media/project-custom-staircase.webp"
              alt="Custom wood staircase and railing finished by Elite Carpentry and Painting"
              width="790"
              height="1080"
              className="aspect-[4/5] w-full rounded-xl object-cover"
              loading="eager"
              decoding="async"
            />
            <figcaption className="flex items-center justify-between px-2 pb-1 pt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Custom carpentry
              <Star className="h-3 w-3 fill-bronze text-bronze" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
