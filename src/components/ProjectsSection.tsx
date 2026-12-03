"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  BRAND,
  MATERIAL_DNA,
  PROJECTS,
  buildWhatsAppUrl,
} from "@/data/legrand";

export function ProjectsSection() {
  const [featuredProject, ...otherProjects] = PROJECTS;

  return (
    <section
      id="projetos"
      data-reveal-group
      className="bg-[#F7F6F2] text-[#141413] py-20 lg:py-28 border-b border-[#141413]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div
          data-reveal-item
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#141413]/12"
        >
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#855E42] mb-3">
              02 / PORTFÓLIO &amp; O DNA MATERIAL DA LEGRAND
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal max-w-3xl">
              Projetos reais catalogados e a{" "}
              <em className="italic text-[#855E42]">assinatura material</em> do
              escritório.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.socials.homifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border border-[#141413]/25 text-[#141413] hover:border-[#141413] transition-colors text-[11px] tracking-[0.16em] uppercase rounded-[2px]"
            >
              <span>{BRAND.socials.homifyLabel}</span>
              <ExternalLink
                className="w-3.5 h-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
            <a
              href={BRAND.socials.archtrendsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border border-[#141413]/25 text-[#141413] hover:border-[#141413] transition-colors text-[11px] tracking-[0.16em] uppercase rounded-[2px]"
            >
              <span>Archtrends</span>
              <ExternalLink
                className="w-3.5 h-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Lead Case Study: Casa E|A */}
        {featuredProject && (
          <article
            data-reveal-item
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#141413]/15 bg-[#EFECE6] mb-10 overflow-hidden rounded-[2px]"
          >
            <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#141413]">
              <Image
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#F7F6F2]/92 text-[#141413] text-[10px] tracking-[0.22em] uppercase font-mono">
                {featuredProject.code} • DESTAQUE
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#855E42] mb-2">
                  {featuredProject.typology} • {featuredProject.location}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#141413] font-normal mb-4">
                  {featuredProject.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#141413]/78 mb-6">
                  {featuredProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredProject.materials.map((mat) => (
                    <span
                      key={mat}
                      className="px-3 py-1 bg-[#F7F6F2] border border-[#141413]/12 text-[10px] tracking-[0.16em] uppercase text-[#141413]/80"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Olá! Vi o projeto ${featuredProject.title} no portfólio da Legrand Arquitetura e gostaria de conversar sobre um projeto similar.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] bg-[#141413] text-[#F7F6F2] hover:bg-[#A67B5B] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px] self-start"
              >
                <span>CONVERSAR SOBRE PROJETO SIMILAR</span>
                <ArrowUpRight
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        )}

        {/* Remaining 4 Documented Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {otherProjects.map((project) => (
            <article
              key={project.id}
              data-reveal-item
              className="group border border-[#141413]/12 bg-[#F7F6F2] flex flex-col justify-between overflow-hidden rounded-[2px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#141413]/85 text-[#F5F3EE] text-[10px] font-mono tracking-[0.2em]">
                  {project.code}
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#855E42] mb-2">
                    {project.typology}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[28px] leading-tight text-[#141413] font-normal mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#141413]/75 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#141413]/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.materials.map((mat) => (
                      <span
                        key={mat}
                        className="px-2.5 py-1 bg-[#EFECE6] text-[10px] tracking-[0.14em] uppercase text-[#141413]/75"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de saber mais sobre o projeto ${project.title} da Legrand Arquitetura.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#141413] hover:text-[#855E42] transition-colors py-1"
                  >
                    <span>CONSULTAR</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* O DNA Material da Legrand (01 a 04) */}
        <div
          data-reveal-item
          className="bg-[#EFECE6] border border-[#141413]/15 p-6 sm:p-8 lg:p-10 rounded-[2px]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#141413]/12">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#855E42] mb-2">
                ASSINATURA CONSTRUTIVA
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#141413] font-normal">
                O DNA Material da Legrand
              </h3>
            </div>
            <p className="text-xs text-[#141413]/70 max-w-sm">
              Matéria-prima aparente, precisão geométrica e desempenho
              ambiental pensados para envelhecer com elegância.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MATERIAL_DNA.map((item) => (
              <div key={item.index} className="space-y-2.5">
                <span className="font-serif text-3xl text-[#855E42] tabular-nums block">
                  {item.index}
                </span>
                <h4 className="font-serif text-xl text-[#141413] leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#141413]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
