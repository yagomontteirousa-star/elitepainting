import { CalendarCheck, HardHat, MessageSquareText, Ruler } from "lucide-react";
import { Reveal } from "./Reveal";

const POINTS = [
  {
    icon: Ruler,
    title: "Prep before paint",
    text: "Every surface is repaired and sanded first, so the finish actually lasts.",
  },
  {
    icon: HardHat,
    title: "One crew, start to finish",
    text: "The same team handles painting, carpentry, and repairs — no subcontracting.",
  },
  {
    icon: CalendarCheck,
    title: "Clean job sites, daily",
    text: "Surfaces protected, debris cleared, every day you work with us.",
  },
  {
    icon: MessageSquareText,
    title: "You always know the plan",
    text: "One point of contact from the estimate to the final walkthrough.",
  },
];

export function WhyElite() {
  return (
    <section className="bg-ink px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-bronze-soft">Why Elite</p>
          <h2 className="mt-4 font-display text-[2.3rem] leading-[0.98] tracking-[-0.02em] text-primary-foreground sm:text-[3rem]">
            Built on preparation.{" "}
            <span className="italic text-bronze-soft">Finished with precision.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point, index) => (
            <Reveal
              key={point.title}
              delay={index * 60}
              className="group rounded-[20px] bg-primary-foreground/[0.06] p-5 ring-1 ring-primary-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-foreground/[0.09]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-bronze-soft transition-transform duration-300 group-hover:scale-110">
                <point.icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-primary-foreground">{point.title}</h3>
              <p className="mt-2 text-[12.5px] leading-5 text-primary-foreground/60">
                {point.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
