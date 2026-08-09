import { useEffect, useState } from "react";

const MIN_VISIBLE_MS = 900;
const FADE_MS = 500;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const fadeTimer = window.setTimeout(() => setFading(true), MIN_VISIBLE_MS);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, MIN_VISIBLE_MS + FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="grain absolute inset-0" />

      <div className="relative flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="var(--bronze-soft)"
              strokeOpacity="0.18"
              strokeWidth="2"
            />
            <path
              d="M50 6 A44 44 0 0 1 94 50"
              fill="none"
              stroke="var(--bronze-soft)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <img
            src="/media/elite-carpentry-painting-logo.webp"
            alt="Elite Carpentry and Painting"
            width="640"
            height="417"
            className="relative h-14 w-auto object-contain"
          />
        </div>

        <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.24em] text-primary-foreground/60">
          Elite Carpentry &amp; Painting
        </p>

        <div className="mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-primary-foreground/10">
          <div className="h-full w-1/3 animate-loading-bar rounded-full bg-bronze-soft" />
        </div>
      </div>
    </div>
  );
}
