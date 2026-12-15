import { store } from "@/lib/config";

/**
 * The Stephiii mark: two rounded slabs split by a diagonal cut.
 * Drawn in the site's own greens (the original artwork is orange).
 */
export function LogoMark({ className = "h-9 w-9", tone = "#2f9a57" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="-20 -16 430 430" className={className} aria-hidden>
      <g fill={tone} stroke={tone} strokeWidth="26" strokeLinejoin="round">
        <path d="M100 8 L245 30 L250 140 L90 258 Z" />
        <path d="M282 216 L390 262 L370 388 L132 326 Z" />
      </g>
    </svg>
  );
}

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className={size === "lg" ? "h-10 w-10" : "h-8 w-8"} tone={light ? "#d8f0cf" : "#2f9a57"} />
      <span
        className={`font-slab font-extrabold leading-none tracking-tight ${size === "lg" ? "text-[1.7rem]" : "text-[1.45rem]"} ${
          light ? "text-paper" : "text-forest"
        }`}
      >
        {store.name}
      </span>
    </span>
  );
}
