import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { Reveal } from "./Reveal";

const PAIRS = [
  {
    key: "commercial",
    label: "Commercial repaint",
    text: "Brick and gray block to charcoal and white.",
  },
  {
    key: "deck-refinish",
    label: "Deck refinish",
    text: "Weathered hardwood sanded, stained, and sealed.",
  },
  {
    key: "stairs",
    label: "Front stairs",
    text: "Failing steps torn out and rebuilt with new rails.",
  },
  {
    key: "gambrel",
    label: "Siding & trim",
    text: "Worn siding replaced and trim finished in deep red.",
  },
  {
    key: "deck-rebuild",
    label: "Deck rebuild",
    text: "Rotted boards replaced with a low-maintenance deck.",
  },
];

export function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const pair = PAIRS[active] as (typeof PAIRS)[number];

  return (
    <section id="before-after" className="scroll-mt-4 bg-sand py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-10">
        <Reveal className="lg:self-end">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
            Before &amp; after
          </p>
          <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95]">
            Drag to see the difference.
          </h2>
          <p className="mt-6 max-w-[28rem] text-[16px] leading-7 text-muted-foreground">
            Real projects, photographed by our crew on site before we started and after we finished.
          </p>
        </Reveal>
        <Reveal className="order-last lg:order-none">
          <ul className="grid gap-2">
            {PAIRS.map((item, index) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(index);
                    setPos(50);
                  }}
                  aria-pressed={index === active}
                  className={`flex w-full items-center gap-4 rounded-2xl p-2 pr-5 text-left transition-colors ${
                    index === active ? "bg-white shadow-sm" : "hover:bg-white/60"
                  }`}
                >
                  <img
                    src={`/work/before-after/${item.key}-after-thumb.webp`}
                    alt=""
                    width="120"
                    height="160"
                    loading="lazy"
                    className="h-14 w-11 shrink-0 rounded-xl object-cover"
                  />
                  <span>
                    <span className="block text-[15px] font-semibold">{item.label}</span>
                    <span className="block text-[13px] text-muted-foreground">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[560px] select-none overflow-hidden rounded-[28px] bg-ink">
            <img
              src={`/work/before-after/${pair.key}-after.webp`}
              alt={`${pair.label} after`}
              width="900"
              height="1200"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <img
              src={`/work/before-after/${pair.key}-before.webp`}
              alt={`${pair.label} before`}
              width="900"
              height="1200"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />
            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
              Before
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1.5 text-[12px] font-semibold text-white">
              After
            </span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-float">
                <ChevronsLeftRight className="h-5 w-5" />
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(event) => setPos(Number(event.target.value))}
              aria-label={`Compare before and after: ${pair.label}`}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
