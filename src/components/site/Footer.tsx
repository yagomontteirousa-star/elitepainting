import { ArrowUpRight } from "lucide-react";
import { BUSINESS, NAV } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 sm:pb-12 sm:pt-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <a
          href="#contact"
          className="group block rounded-[24px] bg-primary-foreground/[0.055] p-7 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="max-w-2xl font-display text-[2.6rem] leading-[0.96] tracking-[-0.02em] text-primary-foreground sm:text-[4.2rem] lg:text-[5rem]">
              Let&rsquo;s build
              <br />
              something <span className="italic text-bronze-soft">worth showing off.</span>
            </h2>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-ink transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-bronze group-hover:text-primary-foreground sm:h-24 sm:w-24">
              <ArrowUpRight className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
          </div>
        </a>

        <div className="grid gap-12 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <a
              href="#top"
              className="inline-flex rounded-2xl bg-primary-foreground/[0.06] p-3"
              aria-label="Elite Carpentry and Painting — back to top"
            >
              <img
                src="/media/elite-carpentry-painting-logo.webp"
                alt="Elite Carpentry and Painting"
                width="640"
                height="417"
                className="h-16 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-md text-[13px] leading-6 text-primary-foreground/52">
              Painting, carpentry, wood finishing, and repair work for homes and businesses across
              Massachusetts.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-bronze-soft">
              Explore
            </p>
            <nav aria-label="Footer" className="mt-5 grid gap-3">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13px] text-primary-foreground/58 transition-colors hover:text-primary-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-bronze-soft">
              Connect
            </p>
            <div className="mt-5 grid gap-3 text-[13px] text-primary-foreground/58">
              <a href={BUSINESS.phoneHref} className="hover:text-primary-foreground">
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="break-all hover:text-primary-foreground"
              >
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-foreground"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.google}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-foreground"
              >
                Google Business
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/10 pt-6 text-[10px] text-primary-foreground/64 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>{BUSINESS.area}</p>
            <a
              href="https://masterdigital.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/60 transition-colors hover:text-primary-foreground"
            >
              Site desenvolvido por
              <img
                src="/media/master-digital-logo.png"
                alt="Master Digital"
                width="2038"
                height="655"
                className="h-[22px] w-auto shrink-0 object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
