import { ImagePlus } from "lucide-react";

export function ImagePlaceholder({
  label = "Project photo",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-[20px] border border-dashed border-ink/15 bg-sand/60 text-center transition-colors duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, color-mix(in oklab, var(--ink) 5%, transparent) 0px, color-mix(in oklab, var(--ink) 5%, transparent) 1px, transparent 1px, transparent 14px)",
        }}
        aria-hidden="true"
      />
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-card text-bronze shadow-elegant">
        <ImagePlus className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span className="relative px-4 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
