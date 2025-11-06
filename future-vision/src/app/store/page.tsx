"use client";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";

export default function StorePage() {
  const add = useCart((s) => s.add);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue bg-clip-text text-3xl font-bold text-transparent">Gaming Accessories Store</h1>
      <p className="mt-2 text-zinc-300">Controllers, headsets, VR gear, consoles, and merch.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="glass group rounded-xl p-4">
            <div className="aspect-square w-full overflow-hidden rounded-md border border-white/10 bg-black/40">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="mt-3 font-semibold">{p.name}</h3>
            <div className="mt-1 text-neon-blue font-bold">Rs {p.price.toLocaleString("en-IN")}</div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => add({ id: p.id, name: p.name, price: p.price, image: p.image })}
                className="rounded-md bg-neon-blue px-4 py-2 text-sm font-semibold text-black shadow-[0_0_16px_#2BD2FF88]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
