import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 grid grid-cols-[1.35fr_0.65fr] gap-1 rounded-full bg-card/94 p-1.5 shadow-float ring-1 ring-ink/10 backdrop-blur-xl sm:hidden">
      <a
        href="#contact"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-primary-foreground"
      >
        Free estimate
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <a
        href={BUSINESS.phoneHref}
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-sand px-4 text-[10px] font-bold uppercase tracking-[0.12em] text-ink"
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
      >
        <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
        Call
      </a>
    </div>
  );
}
