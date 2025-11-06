"use client";
import { useMemo, useState } from "react";

const GAME_TYPES = [
  { key: "VR", label: "VR", rate: 600 },
  { key: "AR", label: "AR", rate: 500 },
  { key: "PS5", label: "PS5", rate: 400 },
  { key: "XBOX", label: "XBOX", rate: 400 },
  { key: "PC", label: "PC", rate: 350 },
  { key: "META", label: "Meta", rate: 700 },
] as const;

export default function BookPage() {
  const [game, setGame] = useState<typeof GAME_TYPES[number]>(GAME_TYPES[0]);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [hours, setHours] = useState<number>(1);
  const [players, setPlayers] = useState<number>(1);

  const total = useMemo(() => {
    return game.rate * hours * players;
  }, [game, hours, players]);

  const encoded = useMemo(() => {
    const msg = `Hi Future Vision! I'd like to book a ${game.label} session. Date: ${date || "TBD"}, Time: ${time || "TBD"}, Hours: ${hours}, Players: ${players}. Estimated total: Rs ${total}.`;
    return encodeURIComponent(msg);
  }, [game, date, time, hours, players, total]);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue bg-clip-text text-3xl font-bold text-transparent">Book a Session</h1>
      <p className="mt-2 text-zinc-300">Hourly-based bookings for VR, AR, PS5, XBOX, PC, and Meta gaming.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm text-zinc-400">Game Type</span>
            <select
              className="mt-1 w-full rounded-md border border-white/10 bg-black/40 p-3"
              value={game.key}
              onChange={(e) => setGame(GAME_TYPES.find((g) => g.key === e.target.value as any) || GAME_TYPES[0])}
            >
              {GAME_TYPES.map((g) => (
                <option key={g.key} value={g.key}>{g.label} (Rs {g.rate}/hr/person)</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-zinc-400">Date</span>
            <input type="date" className="mt-1 w-full rounded-md border border-white/10 bg-black/40 p-3" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-zinc-400">Start Time</span>
            <input type="time" className="mt-1 w-full rounded-md border border-white/10 bg-black/40 p-3" value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
        </div>
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm text-zinc-400">Hours</span>
            <input type="number" min={1} max={8} className="mt-1 w-full rounded-md border border-white/10 bg-black/40 p-3" value={hours} onChange={(e) => setHours(Math.max(1, Number(e.target.value)))} />
          </label>
          <label className="block">
            <span className="text-sm text-zinc-400">Players</span>
            <input type="number" min={1} max={10} className="mt-1 w-full rounded-md border border-white/10 bg-black/40 p-3" value={players} onChange={(e) => setPlayers(Math.max(1, Number(e.target.value)))} />
          </label>
          <div className="rounded-md border border-white/10 p-4">
            <div className="text-sm text-zinc-400">Estimated Total</div>
            <div className="text-2xl font-bold">Rs {total.toLocaleString("en-IN")}</div>
          </div>
          <a
            href={`https://wa.me/917055008186?text=${encoded}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-md bg-neon-blue px-5 py-3 font-semibold text-black shadow-[0_0_20px_#2BD2FF88]"
          >
            Confirm via WhatsApp
          </a>
          <p className="text-xs text-zinc-500">No upfront payment required. Pay at venue.</p>
        </div>
      </div>
    </main>
  );
}
