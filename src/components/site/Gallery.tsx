import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, Plus, Play, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { CATEGORIES, PHOTOS, VIDEOS, type CategoryKey } from "@/lib/work";
import { Reveal } from "./Reveal";

type Filter = CategoryKey | "all";
const INITIAL = 4;

// "All" interleaves categories so the first rows show every kind of work.
const rank = (p: (typeof PHOTOS)[number]) => PHOTOS.filter((q) => q.cat === p.cat).indexOf(p);
const MIXED = [...PHOTOS].sort((a, b) => rank(a) - rank(b));

const labelFor = (cat: CategoryKey) => CATEGORIES.find((c) => c.key === cat)?.label ?? "";
const altFor = (cat: CategoryKey) => CATEGORIES.find((c) => c.key === cat)?.alt ?? "";

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos = filter === "all" ? MIXED : PHOTOS.filter((p) => p.cat === filter);
  const visible = expanded ? photos : photos.slice(0, INITIAL);

  useEffect(() => {
    const onPick = (event: Event) => {
      setFilter((event as CustomEvent<Filter>).detail);
      setExpanded(false);
    };
    window.addEventListener("elite:work", onPick);
    return () => window.removeEventListener("elite:work", onPick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active === null) {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    } else {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    }
  }, [active]);

  const step = (delta: number) =>
    setActive((index) => (index === null ? null : (index + delta + photos.length) % photos.length));

  const pick = (key: Filter) => {
    setFilter(key);
    setExpanded(false);
  };

  const current = active === null ? null : photos[active];

  return (
    <section id="work" className="scroll-mt-4 bg-ink py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze-soft">
              Our work
            </p>
            <h2 className="mt-4 max-w-[14ch] text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.95]">
              Real homes. Real results.
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-7 text-white/60">
            {PHOTOS.length} photos straight from Elite job sites. No stock images, no renders.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[{ key: "all" as const, label: "All work" }, ...CATEGORIES].map((cat) => {
            const n =
              cat.key === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.cat === cat.key).length;
            const selected = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => pick(cat.key)}
                className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors ${
                  selected
                    ? "bg-white text-ink"
                    : "text-white/75 ring-1 ring-white/15 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${selected ? "bg-ink text-white" : "bg-white/10"}`}
                >
                  {n}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-8">
          <ul
            className={
              expanded
                ? "columns-2 gap-3 sm:columns-3 lg:columns-4 [&>li]:mb-3"
                : "grid grid-cols-2 gap-3 lg:grid-cols-4"
            }
          >
            {visible.map((photo, index) => (
              <li key={photo.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className="group relative block w-full overflow-hidden rounded-[18px] bg-white/5"
                  aria-label={`Open photo ${index + 1}: ${labelFor(photo.cat)}`}
                >
                  <img
                    src={`/work/thumb/${photo.id}.webp`}
                    alt={altFor(photo.cat)}
                    width={photo.w}
                    height={photo.h}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${expanded ? "h-auto" : "aspect-[3/4]"}`}
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-left text-[13px] font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {labelFor(photo.cat)}
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!expanded && photos.length > INITIAL && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent"
            />
          )}
        </div>

        {photos.length > INITIAL && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="relative mx-auto mt-6 flex min-h-13 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            {expanded ? "Show less" : `Show all ${photos.length} photos`}
          </button>
        )}

        {/* Crew videos */}
        <div className="mt-28 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze-soft">
              On site
            </p>
            <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.95]">
              Watch the crew at work.
            </h3>
          </div>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full px-5 text-[14px] font-medium ring-1 ring-white/20 transition-colors hover:bg-white hover:text-ink lg:self-auto"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            More on Instagram
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {VIDEOS.map((video) => (
            <li
              key={video.id}
              className="w-[64%] shrink-0 snap-start sm:w-[34%] lg:w-[calc((100%-3.75rem)/6)]"
            >
              <VideoCard id={video.id} title={video.title} />
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(event) => event.target === event.currentTarget && setActive(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/94 p-0 text-white backdrop:bg-black/80"
        aria-label="Project photo viewer"
      >
        {current && (
          <div
            className="flex h-full flex-col"
            onClick={(event) => event.target === event.currentTarget && setActive(null)}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-[14px] text-white/75">
                {labelFor(current.cat)} · {(active ?? 0) + 1} / {photos.length}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close photo viewer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-20"
              onClick={(event) => event.target === event.currentTarget && setActive(null)}
            >
              <img
                key={current.id}
                src={`/work/${current.id}.webp`}
                alt={altFor(current.cat)}
                width={current.w}
                height={current.h}
                className="max-h-full max-w-full rounded-[14px] object-contain"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white hover:text-ink sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white hover:text-ink sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function VideoCard({ id, title }: { id: string; title: string }) {
  const [started, setStarted] = useState(false);
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-white/5">
        {started ? (
          <video
            src={`/work/video/${id}.mp4`}
            poster={`/work/video/${id}.webp`}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play video: ${title}`}
            className="group h-full w-full"
          >
            <img
              src={`/work/video/${id}.webp`}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink transition-transform group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[14px] leading-5 text-white/70">{title}</figcaption>
    </figure>
  );
}
