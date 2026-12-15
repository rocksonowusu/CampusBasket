"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { money } from "@/lib/format";

const icon = {
  home: <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />,
  shop: <path d="M4 7h16M4 12h16M4 17h10" />,
  track: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  farms: <path d="M5 20c0-6 3-11 7-14 4 3 7 8 7 14M12 6v14M8 14l4 3 4-3" />,
};

function Tab({ href, label, d, active }: { href: string; label: string; d: React.ReactNode; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex flex-1 flex-col items-center gap-1 pb-1 pt-2 text-[11px] font-semibold transition ${active ? "text-forest" : "text-muted"}`}
    >
      <svg viewBox="0 0 24 24" className={`h-[22px] w-[22px] ${active ? "pop" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {d}
      </svg>
      {label}
      <span className={`h-1 w-1 rounded-full transition ${active ? "bg-leaf" : "bg-transparent"}`} />
    </Link>
  );
}

/** Phone-only app-style tab bar with a raised basket button in the middle. */
export function BottomNav() {
  const { count, total, open, setOpen } = useCart();
  const path = usePathname();
  if (open || path.startsWith("/admin") || path.startsWith("/checkout")) return null;

  return (
    <>
      <div className="h-24 md:hidden" aria-hidden />
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-white px-2 pb-[max(6px,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_-12px_rgba(24,32,27,0.25)] md:hidden"
      >
        <div className="flex items-end">
          <Tab href="/" label="Home" d={icon.home} active={path === "/"} />
          <Tab href="/shop" label="Shop" d={icon.shop} active={path.startsWith("/shop")} />
          <div className="flex flex-1 flex-col items-center">
            <button
              onClick={() => setOpen(true)}
              aria-label={`Open basket, ${count} items`}
              data-basket-target="2"
              className="relative -mt-7 grid h-16 w-16 place-items-center rounded-full bg-forest text-white shadow-[0_10px_24px_-8px_rgba(30,99,64,0.7)] ring-[6px] ring-white transition active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 9h18l-2 10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" strokeLinejoin="round" />
                <path d="M8 9l3-6M16 9l-3-6" strokeLinecap="round" />
              </svg>
              {count > 0 && (
                <span key={count} className="pop absolute -right-0.5 -top-0.5 grid h-6 min-w-6 place-items-center rounded-full bg-yolk px-1.5 text-xs font-bold text-forest tabular-nums">
                  {count}
                </span>
              )}
            </button>
            <span className="pb-2 pt-1 text-[11px] font-semibold text-forest tabular-nums">{count > 0 ? money(total) : "Basket"}</span>
          </div>
          <Tab href="/track" label="Track" d={icon.track} active={path.startsWith("/track") || path.startsWith("/order")} />
          <Tab href="/farms" label="Farms" d={icon.farms} active={path.startsWith("/farms")} />
        </div>
      </nav>
    </>
  );
}
