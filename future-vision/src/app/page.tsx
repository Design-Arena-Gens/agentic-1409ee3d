import Link from "next/link";
import { ThreeBackground } from "@/components/ThreeBackground";
import { CalendarCheck2, Store, Trophy, Headphones, Gamepad2 } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-[80vh]">
      <section className="relative overflow-hidden">
        <ThreeBackground />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-28 text-center md:py-36">
          <h1 className="mx-auto max-w-3xl bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue bg-clip-text text-4xl font-extrabold text-transparent sm:text-6xl">
            Future Vision
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
            Uttar Pradesh?s most advanced gaming zone in Sanjay Place, Agra. VR, AR, PS5, XBOX, PC & Meta gaming. Live tournaments. Neon vibes.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/book" className="rounded-md bg-neon-blue px-6 py-3 font-semibold text-black shadow-[0_0_20px_#2BD2FF88] hover:opacity-90">Book a Session</Link>
            <Link href="/store" className="rounded-md border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/5">Shop Gear</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[{
            title: "VR & AR Immersion",
            icon: Headphones,
            desc: "Cutting-edge VR & AR experiences that transport you."
          },{
            title: "Consoles & PC Arena",
            icon: Gamepad2,
            desc: "PS5, XBOX, and high-end PCs for every gamer."
          },{
            title: "Live Tournaments",
            icon: Trophy,
            desc: "Compete and win in neon-lit showdowns."
          }].map((c, i) => (
            <div key={i} className="glass rounded-xl p-6">
              <c.icon className="h-8 w-8 text-neon-blue" />
              <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-neon-pink/10 via-neon-violet/10 to-neon-blue/10 p-8 text-center">
          <h2 className="text-2xl font-bold">Ready to play?</h2>
          <p className="mt-2 text-zinc-300">Book hourly sessions or grab gaming accessories.</p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-md bg-neon-pink px-5 py-2 font-semibold text-black shadow-[0_0_20px_#FF3CAC88]"><CalendarCheck2 className="h-4 w-4"/>Book Now</Link>
            <Link href="/store" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-2 font-semibold text-white"><Store className="h-4 w-4"/>Visit Store</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
