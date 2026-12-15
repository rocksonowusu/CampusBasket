"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { ProductArt } from "./ProductArt";
import { PickupText } from "./DropCountdown";
import { money } from "@/lib/format";
import { drop } from "@/lib/config";

/** Desktop-only "My basket" column that sits beside the products and follows you down the page. */
export function BasketPanel() {
  const { items, count, total, marketTotal, setQty } = useCart();
  const saved = marketTotal - total;

  return (
    <aside aria-label="My basket" className="sticky top-24 hidden self-start max-h-[calc(100vh-7rem)] flex-col rounded-2xl bg-white shadow-soft lg:flex">
      <div className="flex items-baseline justify-between px-5 pb-3 pt-5">
        <h2 data-basket-target="1" className="font-display text-xl font-bold text-ink">My basket</h2>
        <span className="text-sm text-muted tabular-nums">
          {count} item{count === 1 ? "" : "s"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="mx-5 mb-5 grid place-items-center rounded-xl bg-mint px-5 py-10 text-center">
          <ProductArt art="box" category="boxes" alt="" className="h-20 w-20 rounded-full" />
          <p className="mt-4 font-semibold text-forest">Nothing picked yet</p>
          <p className="mt-1 text-sm text-muted">Tap + on anything and it lands here, so you can see your whole shop at a glance.</p>
        </div>
      ) : (
        <>
          <ul className="no-scrollbar min-h-0 flex-1 space-y-2 overflow-y-auto px-3">
            {items.map((i) => (
              <li key={i.id} className="item-in flex items-center gap-3 rounded-xl bg-paper/70 p-2 pr-3 transition hover:bg-mint">
                <ProductArt art={i.art} image={i.image} alt={i.name} className="h-14 w-14 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{i.name}</p>
                  <p className="truncate text-xs text-muted">{i.unit}</p>
                  <p className="mt-0.5 text-sm font-semibold text-leaf tabular-nums">{money(i.price * i.qty)}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-soft">
                  <button
                    onClick={() => setQty(i.id, i.qty - 1)}
                    aria-label={`One less ${i.name}`}
                    className="grid h-6 w-6 place-items-center rounded-full text-sm font-bold text-forest transition hover:bg-tomato hover:text-white"
                  >
                    −
                  </button>
                  <span className="min-w-4 text-center text-xs font-bold tabular-nums" aria-live="polite">{i.qty}</span>
                  <button
                    onClick={() => setQty(i.id, i.qty + 1)}
                    disabled={i.qty >= i.stock}
                    aria-label={`One more ${i.name}`}
                    className="grid h-6 w-6 place-items-center rounded-full bg-leaf text-sm font-bold text-white transition hover:bg-forest disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mx-5 mt-4 space-y-2 border-t border-dashed border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Market price</dt>
              <dd className="text-muted line-through tabular-nums">{money(marketTotal)}</dd>
            </div>
            {saved > 0 && (
              <div className="flex justify-between">
                <dt className="text-muted">You save</dt>
                <dd className="font-semibold text-leaf tabular-nums">−{money(saved)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">Pickup</dt>
              <dd className="font-semibold text-ink">
                <PickupText />, {drop.pickupWindow}
              </dd>
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <dt className="font-semibold text-ink">Total</dt>
              <dd className="font-display text-2xl font-bold text-ink tabular-nums">{money(total)}</dd>
            </div>
          </dl>

          <div className="p-5 pt-4">
            <Link
              href="/checkout"
              className="shine block rounded-full bg-forest py-3.5 text-center font-semibold text-paper transition hover:bg-forest-2 active:scale-[0.98]"
            >
              Reserve my groceries
            </Link>
            <p className="mt-2 text-center text-xs text-muted">Pay with MoMo or cash at pickup. No fees.</p>
          </div>
        </>
      )}
    </aside>
  );
}

/** Products on the left, basket on the right (desktop); just products on phones. */
export function WithBasket({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">
      <div className="min-w-0">{children}</div>
      <BasketPanel />
    </div>
  );
}
