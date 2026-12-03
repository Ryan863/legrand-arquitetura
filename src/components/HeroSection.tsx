"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Star } from "lucide-react";
import { BRAND } from "@/data/legrand";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative bg-[#F7F6F2] text-[#141413] pt-10 sm:pt-14 lg:pt-16 pb-12 lg:pb-16 border-b border-[#141413]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Asymmetric Top Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 lg:mb-12">
          <div className="lg:col-span-8">
            <p
              data-reveal="hero"
              className="text-[11px] tracking-[0.24em] uppercase text-[#855E42] font-medium mb-4"
            >
              ARQUITETURA CONTEMPORÂNEA • JOINVILLE - SC
            </p>
            <h1
              data-reveal="hero"
              className="font-serif text-[2.5rem] sm:text-[3.5rem] lg:text-[4.35rem] xl:text-[4.9rem] leading-[1.02] tracking-[-0.02em] font-normal text-[#141413]"
            >
              Arquitetura contemporânea de{" "}
              <em className="italic font-normal text-[#855E42]">
                linhas atemporais
              </em>{" "}
              em Joinville.
            </h1>
          </div>

          <div
            data-reveal="hero"
            className="lg:col-span-4 flex flex-col justify-end space-y-6"
          >
            <p className="text-[15px] sm:text-base leading-relaxed text-[#141413]/78 font-light">
              Projetos residenciais, comerciais e interiores que aliam os
              desejos de cada cliente ao rigor técnico, à iluminação natural e à
              integração com a natureza.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-[#141413] text-[#F7F6F2] hover:bg-[#A67B5B] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
              >
                <span>INICIAR CONVERSA</span>
                <ArrowUpRight
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projetos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] border border-[#141413]/30 text-[#141413] hover:border-[#141413] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
              >
                <span>EXPLORAR PROJETOS</span>
                <ArrowDownRight
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Protagonist Architectural Photography Frame */}
        <div
          data-reveal="hero"
          className="relative border border-[#141413]/15 bg-[#EFECE6] overflow-hidden"
        >
          <div className="hidden md:block relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/images/hero-desktop.jpg"
              alt="Residência contemporânea projetada em concreto aparente, madeira natural cumaru e grandes planos de vidro cercada por vegetação em Joinville"
              fill
              priority
              sizes="(min-width: 1360px) 1280px, 95vw"
              className="object-cover"
              data-reveal-image
            />
          </div>
          <div className="block md:hidden relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/hero-mobile.jpg"
              alt="Fachada arquitetônica contemporânea em concreto, madeira natural e vidro ao entardecer"
              fill
              priority
              sizes="100vw"
              className="object-cover"
              data-reveal-image
            />
          </div>

          {/* Architectural Drawing Strip Caption */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#F7F6F2] border-t border-[#141413]/12 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#141413]/65">
            <span>CONCRETO APARENTE • MADEIRA NATURAL • GRANDES VÃOS</span>
            <span className="tabular-nums text-[#855E42]">
              BAIRRO AMÉRICA • JOINVILLE — SC
            </span>
          </div>
        </div>

        {/* 3 Real Pillars Metric Strip */}
        <div
          data-reveal="hero"
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#141413]/12 border-b border-[#141413]/12 mt-8"
        >
          <div className="py-5 md:pr-6 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-serif text-3xl text-[#141413] tabular-nums">
                +30 Projetos
              </p>
              <p className="text-xs tracking-[0.12em] uppercase text-[#141413]/65 mt-1">
                Catalogados no homify &amp; Archtrends
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#855E42]">01</span>
          </div>

          <div className="py-5 md:px-6 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-serif text-3xl text-[#141413] tabular-nums inline-flex items-center gap-2">
                <span>Nota {BRAND.rating.score}</span>
                <Star
                  className="w-5 h-5 fill-[#A67B5B] text-[#A67B5B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </p>
              <p className="text-xs tracking-[0.12em] uppercase text-[#141413]/65 mt-1">
                {BRAND.rating.count} avaliações verificadas no Google
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#855E42]">02</span>
          </div>

          <div className="py-5 md:pl-6 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-serif text-3xl text-[#141413]">
                Presencial &amp; Online
              </p>
              <p className="text-xs tracking-[0.12em] uppercase text-[#141413]/65 mt-1">
                Joinville - SC e atendimento à distância
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#855E42]">03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
