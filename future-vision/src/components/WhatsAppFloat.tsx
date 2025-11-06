"use client";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const phone = "917055008186"; // India format without +
  const text = encodeURIComponent("Hi Future Vision! I'd like to know more about bookings and accessories.");
  const href = `https://wa.me/${phone}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_0_20px_#25D366aa] hover:scale-[1.03] transition"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
