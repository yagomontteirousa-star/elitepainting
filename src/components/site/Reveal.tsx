import { useEffect, useRef, type ReactNode } from "react";

// Content stays visible without JS; the fade-up is added only once hydrated.
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    el.style.transitionDelay = `${delay}ms`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

const AUTO_TARGETS =
  "main section :is(h1, h2, h3, p, li, figure, form, img, video, a, button, .marquee), footer :is(img, p, li, a, h2, h3)";

// Fades up every block of the page as it scrolls into view, without wrapping each one in <Reveal>.
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tagged: HTMLElement[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(AUTO_TARGETS)) {
      // Already tagged by an earlier run of this effect (dev re-mount): just observe it again.
      if (el.getAttribute("data-reveal") === "") {
        tagged.push(el);
        continue;
      }
      if (
        el.hasAttribute("data-reveal") ||
        el.classList.contains("absolute") ||
        // Already on screen at load: leave it static so nothing blinks out and back in.
        el.getBoundingClientRect().top < window.innerHeight * 0.92 ||
        el.parentElement?.closest("dialog, .marquee-track, .reveal, [data-reveal]") ||
        el.querySelector(".reveal")
      ) {
        continue;
      }
      const siblings = [...(el.parentElement?.children ?? [])];
      el.setAttribute("data-reveal", "");
      el.style.transitionDelay = `${(siblings.indexOf(el) % 6) * 90}ms`;
      tagged.push(el);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-reveal", "in");
          io.unobserve(el);
          // Hand styling back to the element (hover zooms, its own transitions) once it has faded in.
          window.setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.style.transitionDelay = "";
          }, 1600);
        }
      },
      { threshold: 0.12 },
    );
    tagged.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
