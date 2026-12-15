import Link from "next/link";
import { getProducts } from "@/lib/db";
import { money, percentOff } from "@/lib/format";
import { categories, pickupPoints, store } from "@/lib/config";
import { ShopGrid } from "@/components/ShopGrid";
import { CountdownBoard } from "@/components/DropCountdown";
import type { Product } from "@/lib/types";
import { CampusSection, PhotoBand, SectionHead, StayInLoop, groupFarms } from "@/components/Sections";
import { DealsRail } from "@/components/DealsRail";
import { WithBasket } from "@/components/BasketPanel";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = (await getProducts()).filter((p) => p.active);

  const receiptIds = ["rice", "tomatoes", "eggs-half", "plantain", "oil", "onions"];
  const receipt = receiptIds.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];

  const avgOff = Math.round(
    products.reduce((s, p) => s + percentOff(p.price, p.marketPrice), 0) / Math.max(1, products.length),
  );
  const farms = groupFarms(products);
  const deals = products
    .filter((p) => p.category !== "boxes" && p.stock > 0)
    .sort((a, b) => percentOff(b.price, b.marketPrice) - percentOff(a.price, a.marketPrice))
    .slice(0, 10);
  const aisles = categories
    .map((c) => ({ ...c, image: products.find((p) => p.category === c.id && p.image)?.image, count: products.filter((p) => p.category === c.id).length }))
    .filter((c) => c.count > 0);

  return (
    <>
      <Hero receipt={receipt} />
      <DealsRail products={deals} />

      {/* Stats — computed from live catalogue */}
      <Reveal as="section" className="wrap mt-8 sm:mt-12">
        <div className="grid grid-cols-2 rounded-2xl bg-white px-2 shadow-soft md:grid-cols-4 md:divide-x md:divide-hair">
          <Stat value={<CountUp value={avgOff} suffix="%" />} label="cheaper than the market, on average" />
          <Stat value={<CountUp value={farms.length} />} label="farms & makers we buy from" />
          <Stat value={<CountUp value={pickupPoints.length} />} label="pickup points on campus" />
          <Stat value={`${store.currency}0`} label="delivery or service fees" />
        </div>
      </Reveal>

      {/* Shop by aisle: round photo tiles */}
      <section className="wrap mt-12 sm:mt-16">
        <Reveal>
          <SectionHead kicker="Find it fast" title="Shop by aisle" />
        </Reveal>
        <div className="no-scrollbar -mx-4 mt-6 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 md:grid-cols-6">
          {aisles.map((a, i) => (
            <Reveal key={a.id} delay={i * 80} variant="zoom" className="shrink-0">
              <Link href={`/shop?aisle=${a.id}`} className="group flex w-[88px] flex-col items-center text-center sm:w-auto">
                <span className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-full bg-mint ring-4 ring-white shadow-soft transition duration-300 group-hover:-translate-y-1 group-hover:ring-sprout">
                  {a.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                  )}
                </span>
                <span className="mt-2.5 text-sm font-semibold text-ink group-hover:text-leaf">{a.name}</span>
                <span className="text-xs text-muted">{a.count} items</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="shop" className="wrap scroll-mt-20 pt-12 sm:pt-20">
        <Reveal>
        <SectionHead
          kicker="This week's drop"
          title="Fresh in from the farms"
          aside={
            <p className="max-w-sm text-sm text-muted">
              Stock is what we&apos;re buying this week. When it&apos;s gone, it&apos;s gone until the next drop.
            </p>
          }
        />
        </Reveal>
        <div className="mt-8">
          <WithBasket>
            <ShopGrid products={products} />
          </WithBasket>
        </div>
      </section>

      <Reveal>
        <CampusSection />
      </Reveal>

      <Reveal>
        <StayInLoop />
      </Reveal>

      <Reveal variant="zoom">
        <PhotoBand />
      </Reveal>
    </>
  );
}

function Hero({ receipt }: { receipt: Product[] }) {
  const ours = receipt.reduce((s, p) => s + p.price, 0);
  const market = receipt.reduce((s, p) => s + p.marketPrice, 0);

  return (
    <section className="relative isolate overflow-hidden bg-forest">
      {/* Full-bleed background photo with one flat overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/photos/hero-bg.jpg"
        alt="Tomato sellers at a market in Ghana"
        fetchPriority="high"
        className="parallax absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      {/* the transition: photo melts into the page colour, deal cards sit across it */}
      <div className="hero-fade absolute inset-x-0 bottom-0 -z-10 h-56 sm:h-72" />

      <div className="wrap grid items-center gap-10 pb-44 pt-12 sm:pb-56 sm:pt-16 md:pt-20 lg:min-h-[calc(100svh-104px)] lg:grid-cols-[1.2fr_0.8fr]">
        <div className="text-white">
          <p className="rise font-hand text-[1.8rem] leading-none text-yolk">A student grocery co-op</p>
          <h1 style={{ "--d": "90ms" } as React.CSSProperties} className="rise mt-3 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] sm:text-6xl lg:text-7xl">
            Farm-gate prices,
            <br />
            picked up on{" "}
            <span className="relative inline-block whitespace-nowrap">
              campus.
              <svg viewBox="0 0 300 14" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none" aria-hidden>
                <path className="draw" pathLength={1} d="M2 10c60-8 140-10 296-4" stroke="#f6b92b" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p style={{ "--d": "190ms" } as React.CSSProperties} className="rise mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg">
            We pool everyone&apos;s order, buy in bulk straight from Ghanaian farmers, and hand it over on campus every
            Saturday. No middlemen, no delivery fees. Just cheaper food.
          </p>
          <div className="rise mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap" style={{ "--d": "300ms" } as React.CSSProperties}>
            <Link href="/shop" className="shine rounded-full bg-yolk px-5 py-3.5 text-center font-semibold text-forest transition hover:bg-paper sm:px-6">
              <span className="sm:hidden">Shop now</span>
              <span className="hidden sm:inline">Shop this week&apos;s drop</span>
            </Link>
            <Link href="/how-it-works" className="rounded-full border-2 border-white px-5 py-3 text-center font-semibold text-white transition hover:bg-white hover:text-forest sm:px-6">
              How it works
            </Link>
          </div>
          <div className="rise mt-8 sm:mt-10" style={{ "--d": "420ms" } as React.CSSProperties}>
            <CountdownBoard onDark />
          </div>
        </div>

        {/* Compact savings card (phones) */}
        <div className="rise flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 text-ink shadow-lg sm:hidden" style={{ "--d": "380ms" } as React.CSSProperties}>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">A typical student week</p>
            <p className="mt-1 text-sm">
              Market <span className="text-muted line-through">{money(market)}</span>{" "}
              <span className="font-display text-lg font-bold text-forest">→ {money(ours)}</span>
            </p>
          </div>
          <span className="shrink-0 -rotate-6 rounded-md border-[3px] border-tomato px-2 py-0.5 font-display text-sm font-extrabold uppercase text-tomato">
            Saved {money(market - ours)}
          </span>
        </div>

        {/* Receipt comparison */}
        <div className="rise mx-auto hidden w-full min-w-0 max-w-[360px] sm:block lg:mr-0" style={{ "--d": "260ms" } as React.CSSProperties}>
          <div className="float rotate-[1.5deg] drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]">
            <div className="receipt-edge bg-white px-6 pb-10 pt-6 font-mono text-[13px] text-ink">
              <div className="text-center">
                <p className="font-display text-base font-bold tracking-wide text-forest">{store.name.toUpperCase()}</p>
                <p className="text-[11px] text-muted">A typical student week · same items</p>
              </div>
              <div className="my-4 border-t border-dashed border-ink/30" />
              <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-3 gap-y-1.5 sm:gap-x-4">
                <span className="text-[11px] text-muted">ITEM</span>
                <span className="text-right text-[11px] text-muted">MARKET</span>
                <span className="text-right text-[11px] text-muted">US</span>
                {receipt.map((p) => (
                  <Row key={p.id} p={p} />
                ))}
              </div>
              <div className="my-4 border-t border-dashed border-ink/30" />
              <div className="flex justify-between">
                <span>MARKET TOTAL</span>
                <span className="line-through decoration-tomato">{money(market)}</span>
              </div>
              <div className="mt-1 flex justify-between text-base font-bold text-forest">
                <span>YOU PAY</span>
                <span>{money(ours)}</span>
              </div>
              <div className="mt-5 flex items-center justify-center">
                <span className="-rotate-6 rounded-md border-[3px] border-tomato px-3 py-1 font-display text-lg font-extrabold uppercase tracking-wide text-tomato">
                  Saved {money(market - ours)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ p }: { p: Product }) {
  return (
    <>
      <span className="truncate">
        {p.name} <span className="hidden text-muted sm:inline">({p.unit})</span>
      </span>
      <span className="text-right text-muted">{money(p.marketPrice)}</span>
      <span className="text-right font-semibold">{money(p.price)}</span>
    </>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="px-1 py-4 sm:px-2 sm:py-6 md:px-6">
      <div className="font-display text-2xl font-extrabold text-leaf sm:text-4xl">{value}</div>
      <div className="mt-0.5 text-[13px] leading-snug text-muted sm:mt-1 sm:text-sm">{label}</div>
    </div>
  );
}

