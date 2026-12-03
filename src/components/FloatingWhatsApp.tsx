"use client";

import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/legrand";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento rápido via WhatsApp"
      className="fixed bottom-5 right-5 z-50"
    >
      <a
        href={BRAND.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Legrand Arquitetura pelo WhatsApp"
        className="group relative inline-flex items-center justify-center min-w-[48px] min-h-[48px] sm:px-5 bg-[#141413] text-[#F5F3EE] border border-[#A67B5B]/60 hover:bg-[#A67B5B] hover:text-[#141413] transition-colors shadow-xl shadow-black/25 rounded-[2px]"
      >
        <span
          className="absolute -top-1 -right-1 flex h-2.5 w-2.5"
          aria-hidden="true"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C49B7A] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#A67B5B]" />
        </span>
        <MessageCircle
          className="w-5 h-5 sm:mr-2.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-[11px] tracking-[0.18em] uppercase font-medium">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
