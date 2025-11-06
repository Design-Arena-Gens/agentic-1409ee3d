"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  glowColor?: "blue" | "pink" | "violet";
}

export function NeonButton({ glowColor = "blue", className, children, ...props }: NeonButtonProps) {
  const glow = {
    blue: "shadow-[0_0_10px_#2BD2FF,0_0_30px_#2BD2FF66]",
    pink: "shadow-[0_0_10px_#FF3CAC,0_0_30px_#FF3CAC66]",
    violet: "shadow-[0_0_10px_#784BA0,0_0_30px_#784BA066]",
  }[glowColor];

  return (
    <button
      className={cn(
        "relative overflow-hidden rounded-md px-5 py-2 font-semibold text-white transition-transform active:scale-[0.98]",
        "bg-gradient-to-r from-neon-pink via-neon-violet to-neon-blue",
        glow,
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  );
}
