import { Facebook, Instagram } from "lucide-react";
import { GoogleGIcon } from "./GoogleGIcon";
import { BUSINESS, NAV } from "@/lib/business";

const SOCIAL = [
  {
    label: "Instagram",
    href: BUSINESS.instagram,
    icon: <Instagram className="h-4 w-4" aria-hidden="true" />,
  },
  {
    label: "Facebook",
    href: BUSINESS.facebook,
    icon: <Facebook className="h-4 w-4" aria-hidden="true" />,
  },
  { label: "Google", href: BUSINESS.google, icon: <GoogleGIcon className="h-4 w-4" /> },
];

const heading = "text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45";
const link = "text-[15px] text-white/80 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="mt-3 bg-ink pb-28 pt-20 text-white sm:mt-5 sm:pb-10 sm:pt-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/media/elite-carpentry-painting-logo.webp"
              alt="Elite Carpentry and Painting"
              width="640"
              height="417"
              loading="lazy"
              className="h-20 w-auto object-contain"
            />
            <p className="mt-6 max-w-xs text-[15px] leading-6 text-white/60">
              Painting, carpentry, and remodeling for homes across {BUSINESS.area}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] font-medium ring-1 ring-white/20 transition-colors hover:bg-white hover:text-ink"
                  >
                    {item.icon}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={heading}>Explore</p>
            <nav aria-label="Footer" className="mt-5 grid gap-3">
              {NAV.map((item) => (
                <a key={item.href} href={item.href} className={link}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <p className={heading}>Contact</p>
            <div className="mt-5 grid gap-3">
              <a href={BUSINESS.phoneHref} className={link}>
                {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.smsHref} className={link}>
                Text us
              </a>
              <a href={`mailto:${BUSINESS.email}`} className={`${link} break-all`}>
                {BUSINESS.email}
              </a>
            </div>
          </div>
          <div>
            <p className={heading}>Hours</p>
            <p className="mt-5 text-[15px] leading-6 text-white/80">{BUSINESS.hours}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <a
            href="https://masterdigital.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Website developed by
            <img
              src="/media/master-digital-logo.png"
              alt="Master Digital"
              width="2038"
              height="655"
              loading="lazy"
              className="h-[22px] w-auto shrink-0 object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
