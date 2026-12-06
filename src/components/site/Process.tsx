import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Tell us about it",
    text: "Call, text, or send the form with a few details and photos of the space.",
  },
  {
    title: "On-site estimate",
    text: "We walk the project with you and talk through scope, materials, and timing.",
  },
  {
    title: "Prep and protect",
    text: "Floors, furniture, and landscaping covered. Surfaces repaired before anything new goes on.",
  },
  {
    title: "Finish and walkthrough",
    text: "We clean up, walk the work with you, and handle the last details before we leave.",
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-4 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
        <Reveal className="relative order-last lg:order-first">
          <img
            src="/work/carpentry-3061.webp"
            srcSet="/work/thumb/carpentry-3061.webp 540w, /work/carpentry-3061.webp 1200w"
            sizes="(min-width: 1024px) 600px, 92vw"
            alt="Custom built-in with navy cabinets, wine rack, and butcher-block top"
            width="1200"
            height="1600"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-[28px] object-cover"
          />
          <img
            src="/work/thumb/bath-2668.webp"
            alt="Tiled walk-in shower with built-in bench"
            width="768"
            height="1024"
            loading="lazy"
            decoding="async"
            className="absolute -bottom-8 -right-3 hidden aspect-[3/4] w-[38%] rounded-[22px] border-[6px] border-background object-cover shadow-float sm:block lg:-right-10"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze">
              How it works
            </p>
            <h2 className="mt-4 max-w-[12ch] text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[0.95]">
              Simple from the first call.
            </h2>
          </Reveal>
          <ol className="mt-12">
            {STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-border">
                <Reveal delay={index * 80} className="grid grid-cols-[4.5rem_1fr] gap-4 py-6">
                  <span className="display text-[2.6rem] leading-none text-bronze">
                    {index + 1}
                  </span>
                  <span>
                    <span className="display block text-[1.5rem] leading-tight">{step.title}</span>
                    <span className="mt-2 block text-[15px] leading-6 text-muted-foreground">
                      {step.text}
                    </span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
