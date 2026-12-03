"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { BRAND } from "@/data/legrand";

const NAV_LINKS = [
  { label: "PROJETOS", href: "#projetos" },
  { label: "ESPECIALIDADES", href: "#especialidades" },
  { label: "MÉTODO", href: "#metodo" },
  { label: "AVALIAÇÕES", href: "#avaliacoes" },
  { label: "CONTATO", href: "#contato" },
] as const;

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Topbar discreta */}
      <div className="bg-[#141413] text-[#EFECE6]/80 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-2 min-w-0 truncate">
            <MapPin
              className="w-3.5 h-3.5 text-[#C49B7A] shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="truncate">{BRAND.shortAddress}</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="w-3.5 h-3.5 text-[#C49B7A]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {BRAND.hoursShort}
            </span>
            <a
              href={`tel:+${BRAND.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C49B7A] transition-colors tabular-nums"
            >
              <Phone
                className="w-3.5 h-3.5 text-[#C49B7A]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {BRAND.whatsappShort}
            </a>
          </div>
        </div>
      </div>

      {/* Navbar Editorial */}
      <nav
        aria-label="Navegação principal"
        className="bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#141413]/10"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-6">
          <a
            href="#inicio"
            className="group flex flex-col leading-none shrink-0"
          >
            <span className="font-serif text-[22px] sm:text-[25px] tracking-[0.16em] uppercase text-[#141413] font-medium">
              LEGRAND
            </span>
            <span className="text-[9px] tracking-[0.34em] uppercase text-[#855E42] mt-1">
              ARQUITETURA
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[11px] tracking-[0.2em] uppercase text-[#141413]/80 hover:text-[#141413] transition-colors py-2"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#141413] text-[#F7F6F2] hover:bg-[#A67B5B] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
            >
              <span>AGENDAR REUNIÃO</span>
              <ArrowUpRight
                className="w-3.5 h-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#141413]/20 text-[#141413] hover:border-[#141413] transition-colors rounded-[2px]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-50 bg-[#141413] text-[#F5F3EE] flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-[0.16em] uppercase">
                LEGRAND
              </span>
              <span className="text-[9px] tracking-[0.34em] uppercase text-[#C49B7A] mt-1">
                ARQUITETURA
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex items-center justify-center w-11 h-11 border border-white/20 text-[#F5F3EE] hover:border-[#C49B7A] transition-colors rounded-[2px]"
            >
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="my-auto py-8">
            <ul className="space-y-4">
              {NAV_LINKS.map((item, idx) => (
                <li
                  key={item.href}
                  className="border-b border-white/10 pb-3"
                >
                  <a
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-baseline justify-between font-serif text-3xl sm:text-4xl text-[#F5F3EE] hover:text-[#C49B7A] transition-colors py-1"
                  >
                    <span className="lowercase first-letter:uppercase">
                      {item.label.toLowerCase()}
                    </span>
                    <span className="text-xs font-sans tracking-[0.2em] text-[#C49B7A] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-5">
            <p className="text-xs text-[#F5F3EE]/70 leading-relaxed">
              {BRAND.address}
              <br />
              {BRAND.hoursShort}
            </p>
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#A67B5B] text-[#141413] font-medium text-xs tracking-[0.18em] uppercase rounded-[2px]"
            >
              <span>AGENDAR REUNIÃO VIA WHATSAPP</span>
              <ArrowUpRight
                className="w-4 h-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
