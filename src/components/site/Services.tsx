import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PHOTOS, type CategoryKey } from "@/lib/work";
import { Reveal } from "./Reveal";

const SERVICES: { key: CategoryKey; title: string; text: string; image: string }[] = [
  {
    key: "exterior",
    title: "Exterior Painting",
    text: "Siding, trim, porches, and doors. Scraped, repaired, washed, and primed before the first coat.",
    image: "exterior-882",
  },
  {
    key: "interior",
    title: "Interior & Floors",
    text: "Walls, ceilings, trim, and cabinets, plus hardwood refinishing that brings tired floors back.",
    image: "interior-1640",
  },
  {
    key: "deck",
    title: "Decks & Stairs",
    text: "New hardwood and composite decks, rebuilt stairs and railings, and restoration of worn boards.",
    image: "deck-2451",
  },
  {
    key: "bath",
    title: "Bathrooms",
    text: "Tile, glass showers, vanities, and lighting, from demolition to the final caulk line.",
    image: "bath-2544",
  },
  {
    key: "kitchen",
    title: "Kitchens",
    text: "Cabinets, counters, backsplashes, and cabinet refinishing for a kitchen that feels new.",
    image: "kitchen-2636",
  },
  {
    key: "carpentry",
    title: "Finish Carpentry",
    text: "Mudrooms, built-ins, shelving, doors, and trim, built to fit the space exactly.",
    image: "carpentry-2823",
  },
];

const count = (key: CategoryKey) => PHOTOS.filter((photo) => photo.cat === key).length;

function showWork(key: CategoryKey) {
  window.dispatchEvent(new CustomEvent("elite:work", { detail: key }));
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
}

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="scroll-mt-4 py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze">
              What we do
            </p>
            <h2 className="mt-4 max-w-[13ch] text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.95]">
              Six trades. One crew you can trust.
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-7 text-muted-foreground">
            No juggling subcontractors. The same team that preps your walls can build your deck.
          </p>
        </Reveal>

        {/* Desktop: index list + live preview */}
        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-[1.1fr_1fr]">
          <ul className="border-t border-border">
            {SERVICES.map((service, index) => {
              const on = active === index;
              return (
                <li key={service.key} className="border-b border-border">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => showWork(service.key)}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-start gap-4 py-7 text-left"
                  >
                    <span
                      className={`pt-2 text-[13px] font-semibold transition-colors ${on ? "text-bronze" : "text-muted-foreground"}`}
                    >
                      0{index + 1}
                    </span>
                    <span>
                      <span
                        className={`display block text-[2.1rem] leading-none transition-colors ${on ? "text-ink" : "text-ink/35"}`}
                      >
                        {service.title}
                      </span>
                      <span
                        className={`grid transition-all duration-500 ${on ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      >
                        <span className="overflow-hidden text-[15px] leading-6 text-muted-foreground">
                          {service.text}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`mt-1 flex h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-all ${on ? "bg-ink text-white" : "text-muted-foreground"}`}
                    >
                      {count(service.key)} projects
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="sticky top-28 h-[620px] self-start overflow-hidden rounded-[28px] bg-sand">
            {SERVICES.map((service, index) => (
              <img
                key={service.key}
                src={`/work/${service.image}.webp`}
                alt={active === index ? `${service.title} project by Elite` : ""}
                aria-hidden={active !== index}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${active === index ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
              />
            ))}
            <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-ink backdrop-blur">
              {SERVICES[active]?.title}
            </span>
          </div>
        </div>

        {/* Mobile & tablet: swipeable cards */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden">
          {SERVICES.map((service, index) => (
            <li key={service.key} className="w-[82%] shrink-0 snap-center sm:w-[46%]">
              <button
                type="button"
                onClick={() => showWork(service.key)}
                className="block w-full overflow-hidden rounded-[24px] bg-card text-left shadow-elegant"
              >
                <img
                  src={`/work/thumb/${service.image}.webp`}
                  alt={`${service.title} project by Elite`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="block p-6">
                  <span className="text-[12px] font-semibold text-bronze">0{index + 1}</span>
                  <span className="display mt-2 block text-[1.6rem] leading-none text-ink">
                    {service.title}
                  </span>
                  <span className="mt-3 block text-[14px] leading-6 text-muted-foreground">
                    {service.text}
                  </span>
                  <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-[13px] font-semibold text-white">
                    See {count(service.key)} projects
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
