"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** Row of deal cards that straddles the hero's fade into the page (groceria-style). */
export function DealsRail({ products }: { products: Product[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const nudge = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-label="Best deals this week" className="wrap relative z-10 -mt-36 sm:-mt-44">
      <div className="mb-3 flex items-end justify-between gap-4">
        <p className="rise rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-semibold text-forest shadow-soft" style={{ "--d": "500ms" } as React.CSSProperties}>
          Best deals this week
        </p>
        <Link href="/shop?aisle=deals" className="rise rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-semibold text-forest shadow-soft transition hover:bg-forest hover:text-white" style={{ "--d": "500ms" } as React.CSSProperties}>
          See all →
        </Link>
      </div>
      <div className="relative">
        <Arrow dir={-1} onClick={() => nudge(-1)} />
        <div ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-1 sm:mx-0 sm:scroll-px-0 sm:gap-4 sm:px-0">
          {products.map((p, i) => (
            <div
              key={p.id}
              className="rise w-[164px] shrink-0 snap-start sm:w-[196px] lg:w-[212px]"
              style={{ "--d": `${560 + i * 70}ms` } as React.CSSProperties}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <Arrow dir={1} onClick={() => nudge(1)} />
      </div>
    </section>
  );
}

function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === 1 ? "More deals" : "Previous deals"}
      className={`absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-forest shadow-[0_8px_24px_-10px_rgba(24,32,27,0.45)] transition hover:scale-110 hover:bg-forest hover:text-white md:grid ${
        dir === 1 ? "-right-4" : "-left-4"
      }`}
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
        <path d={dir === 1 ? "M8 4l6 6-6 6" : "M12 4l-6 6 6 6"} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
