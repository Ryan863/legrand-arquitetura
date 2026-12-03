"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { BRAND } from "@/data/legrand";

export function ClosingFooter() {
  return (
    <footer className="bg-[#141413] text-[#F5F3EE]">
      {/* Cinematic Closing Band */}
      <section
        data-reveal-group
        className="relative min-h-[460px] sm:min-h-[520px] flex items-center overflow-hidden border-b border-white/10"
      >
        <Image
          src="/images/footer-atmosfera.jpg"
          alt="Pavilhão contemporâneo em concreto aparente e vidro iluminado ao crepúsculo refletido em espelho d'água"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/75 to-[#141413]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
          <div data-reveal-item className="max-w-3xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C49B7A] mb-4">
              LEGRAND ARQUITETURA • JOINVILLE - SC
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.06] font-normal text-[#F5F3EE] mb-6">
              Pronto para projetar um espaço com{" "}
              <em className="italic text-[#C49B7A]">identidade</em> e precisão
              técnica?
            </h2>
            <p className="text-sm sm:text-base text-[#F5F3EE]/78 leading-relaxed max-w-xl mb-8">
              Converse diretamente com o escritório para projetos residenciais,
              comerciais, interiores, reformas ou gestão de obras — presencial
              em Joinville ou atendimento online.
            </p>
            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 min-h-[48px] bg-[#A67B5B] text-[#141413] hover:bg-[#C49B7A] transition-colors font-medium text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
            >
              <span>FALAR COM A LEGRAND ARQUITETURA</span>
              <ArrowUpRight
                className="w-4 h-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-[0.16em] uppercase text-[#F5F3EE]">
                LEGRAND
              </span>
              <span className="text-[9px] tracking-[0.34em] uppercase text-[#C49B7A] mt-1">
                ARQUITETURA
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F3EE]/65 leading-relaxed max-w-md">
              {BRAND.bio}
            </p>
            <p className="text-xs text-[#F5F3EE]/55">{BRAND.address}</p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C49B7A]">
              Navegação
            </p>
            <ul className="space-y-2 text-xs tracking-[0.12em] uppercase text-[#F5F3EE]/75">
              <li>
                <a
                  href="#inicio"
                  className="hover:text-[#C49B7A] transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#especialidades"
                  className="hover:text-[#C49B7A] transition-colors"
                >
                  Especialidades
                </a>
              </li>
              <li>
                <a
                  href="#projetos"
                  className="hover:text-[#C49B7A] transition-colors"
                >
                  Projetos &amp; DNA
                </a>
              </li>
              <li>
                <a
                  href="#metodo"
                  className="hover:text-[#C49B7A] transition-colors"
                >
                  Método
                </a>
              </li>
              <li>
                <a
                  href="#avaliacoes"
                  className="hover:text-[#C49B7A] transition-colors"
                >
                  Avaliações &amp; Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#C49B7A]">
              Portfólio &amp; Redes Oficiais
            </p>
            <ul className="space-y-2.5 text-xs text-[#F5F3EE]/75">
              <li>
                <a
                  href={BRAND.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49B7A] transition-colors"
                >
                  <span>Instagram ({BRAND.socials.instagramHandle})</span>
                  <ExternalLink
                    className="w-3 h-3"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49B7A] transition-colors"
                >
                  <span>Facebook — Legrand Arquitetura</span>
                  <ExternalLink
                    className="w-3 h-3"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.homifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49B7A] transition-colors"
                >
                  <span>Portfólio {BRAND.socials.homifyLabel}</span>
                  <ExternalLink
                    className="w-3 h-3"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.archtrendsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49B7A] transition-colors"
                >
                  <span>Perfil Archtrends</span>
                  <ExternalLink
                    className="w-3 h-3"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#F5F3EE]/50 tracking-[0.1em]">
          <p>© 2026 Legrand Arquitetura — Joinville, SC.</p>
          <p>{BRAND.hoursShort} • Atendimento Presencial e Online</p>
        </div>
      </div>
    </footer>
  );
}
