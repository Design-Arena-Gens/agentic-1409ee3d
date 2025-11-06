"use client";
import Link from "next/link";
import { ShoppingCart, Gamepad2, Store, CalendarCheck2, MapPin, Phone } from "lucide-react";
import { useCart } from "@/store/cart";

export function NavBar() {
  const itemCount = useCart((s) => s.items.reduce((a, i) => a + i.quantity, 0));

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue shadow-neon" />
            <span className="text-white text-lg font-bold tracking-wide">
              Future <span className="text-neon-blue">Vision</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link className="text-zinc-300 hover:text-white transition" href="/book"><CalendarCheck2 className="inline-block mr-2 h-4 w-4"/>Book</Link>
            <Link className="text-zinc-300 hover:text-white transition" href="/store"><Store className="inline-block mr-2 h-4 w-4"/>Store</Link>
            <Link className="text-zinc-300 hover:text-white transition" href="/#contact"><MapPin className="inline-block mr-2 h-4 w-4"/>Contact</Link>
            <a className="text-zinc-300 hover:text-white transition" href="tel:+917055008186"><Phone className="inline-block mr-2 h-4 w-4"/>7055008186</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/cart" className="relative inline-flex items-center text-zinc-300 hover:text-white">
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-neon-pink text-black text-[10px] font-bold px-1.5 py-0.5 shadow-glow">
                  {itemCount}
                </span>
              )}
            </Link>
            <Link href="/store" className="md:hidden inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-1 text-sm text-white/80">
              <Store className="h-4 w-4"/>Shop
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
