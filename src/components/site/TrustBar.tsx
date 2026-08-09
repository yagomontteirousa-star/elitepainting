import { BUSINESS } from "@/lib/business";

const ITEMS = [
  { value: "26+", label: "Years of craft experience" },
  { value: "Licensed", label: "And fully insured" },
  { value: BUSINESS.googleRating, label: "Average Google rating" },
  { value: `${BUSINESS.googleReviewCount}`, label: "Verified Google reviews" },
];

export function TrustBar() {
  return (
    <section aria-label="Elite at a glance" className="bg-ink">
      <ul className="mx-auto grid max-w-[1240px] grid-cols-2 divide-y divide-primary-foreground/10 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {ITEMS.map(({ value, label }, index) => (
          <li
            key={label}
            className={`flex flex-col justify-center gap-2 py-6 pr-4 ${
              index % 2 === 0 ? "lg:pl-0" : "pl-4 lg:pl-8"
            }`}
          >
            <span className="font-display text-4xl leading-none text-primary-foreground sm:text-5xl">
              {value}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-primary-foreground/50 sm:text-[11px]">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
