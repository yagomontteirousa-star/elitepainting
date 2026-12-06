import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

// Appears after the hero so it never covers the hero's own call to action.
export function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 z-40 grid grid-cols-[1fr_auto] gap-2 rounded-full bg-ink/92 p-1.5 shadow-float ring-1 ring-white/10 backdrop-blur-xl transition-all duration-500 sm:hidden ${
        show
          ? "bottom-[max(0.75rem,env(safe-area-inset-bottom))] opacity-100"
          : "pointer-events-none -bottom-24 opacity-0"
      }`}
    >
      <a
        href="#contact"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary text-[14px] font-semibold text-white"
      >
        Get a free estimate
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
