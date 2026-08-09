import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV } from "@/lib/business";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
      <div
        className={`relative mx-auto mt-3 max-w-[1180px] rounded-[24px] border border-white/70 bg-card/92 backdrop-blur-xl transition-all duration-500 ${
          scrolled || open ? "shadow-lift" : "shadow-elegant"
        }`}
      >
        <div className="flex h-[68px] items-center justify-between px-4 sm:h-[76px] sm:px-6">
          <a href="#top" className="flex items-center" aria-label={`${BUSINESS.name} — home`}>
            <img
              src="/media/elite-carpentry-painting-logo.webp"
              alt="Elite Carpentry and Painting"
              width="640"
              height="417"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[12px] font-semibold tracking-[0.08em] text-foreground/75 transition-colors after:absolute after:-bottom-2 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:scale-0 after:rounded-full after:bg-bronze after:transition-transform hover:text-ink hover:after:scale-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              className="hidden h-11 items-center gap-2 rounded-full px-4 text-[12px] font-semibold text-ink transition-colors hover:bg-sand md:flex"
            >
              <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:bg-bronze hover:shadow-lift sm:flex"
            >
              Free estimate
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-ink transition-colors hover:bg-secondary lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-out lg:hidden ${
            open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="px-4 pb-5 sm:px-6">
            <ul className="grid gap-1 rounded-[20px] bg-sand/70 p-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl text-ink transition-colors hover:bg-card"
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="rounded-full bg-sand px-4 py-3.5 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
              >
                Call now
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-ink px-4 py-3.5 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-primary-foreground"
              >
                Free estimate
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
