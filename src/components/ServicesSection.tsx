"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES, buildWhatsAppUrl, type ServiceItem } from "@/data/legrand";

const FILTER_TABS: Array<"Todos" | ServiceItem["category"]> = [
  "Todos",
  "Residencial",
  "Comercial",
  "Interiores",
  "Reformas",
  "Gestão",
];

export function ServicesSection() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTER_TABS)[number]>("Todos");

  const visibleServices =
    activeFilter === "Todos"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  return (
    <section
      id="especialidades"
      data-reveal-group
      className="bg-[#141413] text-[#F5F3EE] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div
          data-reveal-item
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14 pb-8 border-b border-white/12"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C49B7A] mb-3">
              01 / ESPECIALIDADES &amp; ATUAÇÃO
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal">
              Soluções arquitetônicas sob medida para{" "}
              <em className="italic text-[#C49B7A]">cada demanda</em>.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
            <p className="text-sm text-[#F5F3EE]/70 leading-relaxed lg:text-right max-w-md">
              Selecione a frente de atendimento desejada para consultar escopo
              e iniciar um briefing direto no WhatsApp com o serviço já
              identificado.
            </p>

            {/* Interactive Service Selector */}
            <div
              role="tablist"
              aria-label="Filtrar especialidades"
              className="flex flex-wrap gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3.5 py-2 min-h-[40px] text-[11px] tracking-[0.16em] uppercase transition-colors rounded-[2px] border ${
                      isActive
                        ? "bg-[#A67B5B] text-[#141413] border-[#A67B5B] font-medium"
                        : "bg-transparent text-[#F5F3EE]/75 border-white/15 hover:border-white/40 hover:text-[#F5F3EE]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Grid for 5 Services (or focused single view) */}
        <div
          className={
            visibleServices.length === 1
              ? "grid grid-cols-1 lg:grid-cols-12 gap-6"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          }
        >
          {visibleServices.map((service, idx) => {
            const isAll = activeFilter === "Todos";
            const colSpanClass =
              visibleServices.length === 1
                ? "lg:col-span-12 grid lg:grid-cols-12"
                : isAll && idx === 0
                  ? "lg:col-span-7"
                  : isAll && idx === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4";

            return (
              <article
                key={service.id}
                data-reveal-item
                className={`group border border-white/12 bg-[#1C1C1A] flex flex-col justify-between overflow-hidden rounded-[2px] ${colSpanClass}`}
              >
                <div
                  className={
                    visibleServices.length === 1
                      ? "lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#141413]"
                      : "relative aspect-[4/3] w-full overflow-hidden bg-[#141413]"
                  }
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes={
                      isAll && idx === 0
                        ? "(min-width: 1024px) 58vw, 100vw"
                        : "(min-width: 1024px) 33vw, 100vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#141413]/85 backdrop-blur-sm border border-white/15 text-[11px] font-mono tracking-[0.2em] text-[#C49B7A]">
                    {service.index}
                  </div>
                </div>

                <div
                  className={
                    visibleServices.length === 1
                      ? "lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
                      : "p-6 sm:p-7 flex-1 flex flex-col justify-between"
                  }
                >
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C49B7A] mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE] font-normal mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#F5F3EE]/72 leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <ul className="space-y-1.5 mb-6 border-t border-white/10 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-[#F5F3EE]/80 flex items-center gap-2"
                        >
                          <span
                            className="w-1.5 h-1.5 bg-[#A67B5B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-5 py-3 min-h-[44px] border border-white/20 text-[#F5F3EE] hover:bg-[#A67B5B] hover:border-[#A67B5B] hover:text-[#141413] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
                  >
                    <span>SOLICITAR ORÇAMENTO</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
