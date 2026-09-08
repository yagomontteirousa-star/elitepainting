import { BUSINESS } from "@/lib/business";

const ITEMS = [
  { value: "Licensed", label: "and fully insured" },
  { value: BUSINESS.googleRating, label: "Google rating" },
  { value: `${BUSINESS.googleReviewCount}`, label: "verified reviews" },
  { value: "Free", label: "on-site estimates" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Elite at a glance"
      className="relative z-10 -mt-7 px-5 pb-20 sm:px-8 sm:pb-24"
    >
      <ul className="mx-auto grid max-w-[1120px] grid-cols-2 gap-3 rounded-2xl bg-card p-3 shadow-float sm:grid-cols-4 sm:gap-0 sm:p-4">
        {ITEMS.map(({ value, label }) => (
          <li
            key={label}
            className="rounded-xl bg-sand/55 px-4 py-5 text-center sm:bg-transparent sm:px-5 sm:py-4"
          >
            <span className="block font-display text-[1.7rem] leading-none text-ink sm:text-[2rem]">
              {value}
            </span>
            <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.13em] text-muted-foreground sm:text-[10px]">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
