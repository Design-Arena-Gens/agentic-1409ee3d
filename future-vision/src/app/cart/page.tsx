"use client";
import Link from "next/link";
import { useCart } from "@/store/cart";

export default function CartPage() {
  const { items, remove, update, total, clear } = useCart();
  const grandTotal = total();

  const waText = encodeURIComponent(
    items.length
      ? `Hi Future Vision! I'd like to order these items: \n\n${items
          .map((i) => `${i.name} x${i.quantity} - Rs ${i.price * i.quantity}`)
          .join("\n")}\n\nTotal: Rs ${grandTotal}.`
      : "Hi Future Vision! I'd like to order some gaming accessories."
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue bg-clip-text text-3xl font-bold text-transparent">Your Cart</h1>

      {items.length === 0 ? (
        <div className="mt-8 rounded-md border border-white/10 p-8 text-center">
          <p className="text-zinc-300">Your cart is empty.</p>
          <Link href="/store" className="mt-4 inline-block rounded-md bg-neon-blue px-5 py-2 font-semibold text-black">Shop Accessories</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.id} className="glass flex items-center gap-4 rounded-md p-4">
                <div className="h-16 w-16 overflow-hidden rounded border border-white/10 bg-black/40">
                  <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{i.name}</div>
                  <div className="text-sm text-zinc-400">Rs {i.price.toLocaleString("en-IN")}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => update(i.id, Math.max(1, i.quantity - 1))} className="rounded border border-white/10 px-2">-</button>
                  <span>{i.quantity}</span>
                  <button onClick={() => update(i.id, i.quantity + 1)} className="rounded border border-white/10 px-2">+</button>
                </div>
                <button onClick={() => remove(i.id)} className="text-sm text-zinc-400 hover:text-white">Remove</button>
              </div>
            ))}
          </div>
          <aside className="glass rounded-md p-4">
            <div className="flex items-center justify-between text-sm text-zinc-400"><span>Subtotal</span><span>Rs {grandTotal.toLocaleString("en-IN")}</span></div>
            <div className="mt-2 flex items-center justify-between text-sm text-zinc-400"><span>Delivery</span><span>At venue</span></div>
            <div className="mt-4 border-t border-white/10 pt-4 font-bold">Total: Rs {grandTotal.toLocaleString("en-IN")}</div>
            <a href={`https://wa.me/917055008186?text=${waText}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-neon-blue px-5 py-2 font-semibold text-black">Order via WhatsApp</a>
            <button onClick={() => clear()} className="mt-2 w-full rounded-md border border-white/20 px-5 py-2 text-sm text-white/80">Clear Cart</button>
          </aside>
        </div>
      )}
    </main>
  );
}
