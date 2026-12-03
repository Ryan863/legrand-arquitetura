"use client";

import { ArrowUpRight } from "lucide-react";
import { BRAND, PROCESS_STEPS } from "@/data/legrand";

export function ProcessSection() {
  return (
    <section
      id="metodo"
      data-reveal-group
      className="bg-[#1C1C1A] text-[#F5F3EE] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div
          data-reveal-item
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-12 border-b border-white/12"
        >
          <div className="lg:col-span-8">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C49B7A] mb-3">
              03 / MÉTODO DE TRABALHO
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal">
              Do estudo do terreno à obra executada, com{" "}
              <em className="italic text-[#C49B7A]">rigor técnico</em> em cada
              etapa.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-[#F5F3EE]/70 leading-relaxed">
              Comunicação transparente, pranchas executivas detalhadas e
              compatibilização completa para evitar surpresas no canteiro.
            </p>
          </div>
        </div>

        {/* 4-Step Architectural Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.index}
              data-reveal-item
              className="p-6 sm:p-8 border-r border-b border-white/12 flex flex-col justify-between bg-[#1C1C1A] hover:bg-[#141413] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-4xl text-[#C49B7A] tabular-nums">
                    {step.index}
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#F5F3EE]/45">
                    FASE {step.index}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#F5F3EE] font-normal mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-[#F5F3EE]/72 leading-relaxed mb-6">
                  {step.summary}
                </p>
              </div>

              <p className="text-[11px] tracking-[0.12em] uppercase text-[#C49B7A]/90 border-t border-white/10 pt-4">
                {step.deliverables}
              </p>
            </div>
          ))}
        </div>

        {/* Conversion Strip */}
        <div
          data-reveal-item
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 bg-[#141413] border border-white/12 rounded-[2px]"
        >
          <div>
            <p className="font-serif text-2xl text-[#F5F3EE]">
              Atendimento presencial em Joinville ou 100% online.
            </p>
            <p className="text-xs sm:text-sm text-[#F5F3EE]/70 mt-1">
              Agende uma conversa inicial para avaliar seu terreno, imóvel ou
              escopo de reforma.
            </p>
          </div>

          <a
            href={BRAND.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] bg-[#A67B5B] text-[#141413] hover:bg-[#C49B7A] transition-colors font-medium text-[11px] tracking-[0.18em] uppercase rounded-[2px] shrink-0"
          >
            <span>AGENDAR BRIEFING INICIAL</span>
            <ArrowUpRight
              className="w-4 h-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
