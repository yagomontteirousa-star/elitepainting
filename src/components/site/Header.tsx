import { useEffect, useState } from "react";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { BUSINESS, NAV } from "@/lib/business";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 rounded-full pl-4 pr-2 transition-all duration-500 sm:pl-6 ${
          scrolled || open
            ? "bg-ink/88 shadow-float ring-1 ring-white/10 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <a
          href="#top"
          aria-label={`${BUSINESS.name} — home`}
          className={`shrink-0 transition-opacity duration-500 ${scrolled || open ? "opacity-100" : "pointer-events-none opacity-0"}`}
          tabIndex={scrolled || open ? 0 : -1}
        >
          <img
            src="/media/elite-carpentry-painting-logo.webp"
            alt="Elite Carpentry and Painting"
            width="640"
            height="417"
            className="h-[46px] w-auto object-contain"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2.5 text-[14px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            className="hidden min-h-12 items-center gap-2 rounded-full px-4 text-[14px] font-medium text-white/85 transition-colors hover:text-white xl:flex"
          >
            <Phone className="h-4 w-4 text-bronze-soft" aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="hidden min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0b67a6] sm:flex"
          >
            Free estimate
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-12 items-center gap-3 rounded-full bg-white px-5 text-[14px] font-semibold text-ink lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-3 bottom-3 top-[88px] flex flex-col overflow-y-auto rounded-[28px] bg-ink p-6 text-white ring-1 ring-white/10 lg:hidden"
        >
          <ul className="flex-1">
            {NAV.map((item, index) => (
              <li key={item.href} className="border-b border-white/10">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[72px] items-center gap-4 text-[1.9rem] leading-none display"
                >
                  <span className="text-[12px] font-medium tracking-normal text-bronze-soft">
                    0{index + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold"
            >
              Get a free estimate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="flex min-h-14 items-center justify-center gap-2 rounded-full ring-1 ring-white/25 text-[15px] font-semibold"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
