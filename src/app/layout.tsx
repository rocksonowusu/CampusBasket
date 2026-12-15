import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { store } from "@/lib/config";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["600", "700"] });
// Wordmark font, self-hosted (src/fonts, Apache-2.0) so builds never depend on fetching it from Google.
const slab = localFont({
  src: [
    { path: "../fonts/roboto-slab-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/roboto-slab-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-roboto-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${store.name} — ${store.tagline}`,
  description:
    "We buy wholesale straight from farmers and sell to students at near farm-gate prices. Order by Thursday, pick up on campus Saturday.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} ${caveat.variable} ${slab.variable}`}>
      <body className="min-h-screen">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <BottomNav />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
