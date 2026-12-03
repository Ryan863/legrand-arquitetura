"use client";

import {
  Accessibility,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { BRAND, REVIEWS } from "@/data/legrand";

export function ProofAndLocationSection() {
  return (
    <section
      id="avaliacoes"
      data-reveal-group
      className="bg-[#EFECE6] text-[#141413] py-20 lg:py-28 border-b border-[#141413]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Part A — Prova Social Verificada (Google Reviews) */}
        <div
          data-reveal-item
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 mb-12 border-b border-[#141413]/12"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#855E42] mb-3">
              04 / PROVA SOCIAL VERIFICADA
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal">
              Reconhecimento construído{" "}
              <em className="italic text-[#855E42]">projeto a projeto</em>.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-center lg:justify-end gap-5">
            <div className="bg-[#F7F6F2] border border-[#141413]/15 px-6 py-4 flex items-center gap-5 rounded-[2px]">
              <span className="font-serif text-5xl leading-none text-[#141413] tabular-nums">
                {BRAND.rating.score}
              </span>
              <div>
                <div
                  className="flex items-center gap-1 mb-1"
                  aria-label="Avaliação 4,7 de 5 estrelas no Google"
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx < 4
                          ? "fill-[#A67B5B] text-[#A67B5B]"
                          : "fill-[#A67B5B]/45 text-[#A67B5B]"
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#141413]/75 tabular-nums">
                  {BRAND.rating.count} avaliações no Google
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Review Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              data-reveal-item
              className="bg-[#F7F6F2] border border-[#141413]/12 p-6 sm:p-8 flex flex-col justify-between rounded-[2px]"
            >
              <div>
                <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#855E42] border-b border-[#855E42]/30 pb-1 mb-5">
                  {review.tag}
                </span>
                <p className="font-serif text-xl sm:text-[22px] leading-snug text-[#141413] mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-[#141413]/10 pt-4">
                <p className="text-xs font-medium text-[#141413]">
                  {review.author}
                </p>
                <p className="text-[11px] text-[#141413]/60 mt-0.5">
                  {review.context}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Part B — Localização, Horários & Contato */}
        <div
          id="contato"
          data-reveal-item
          className="grid grid-cols-1 lg:grid-cols-12 border border-[#141413]/15 bg-[#F7F6F2] rounded-[2px] overflow-hidden"
        >
          {/* Left: Studio Address, Accessibility, Route & Schedule */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#855E42] mb-3">
                05 / ESCRITÓRIO • BAIRRO AMÉRICA
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#141413] font-normal mb-6">
                Visite o escritório em Joinville ou agende online.
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#855E42] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm sm:text-base font-medium text-[#141413]">
                      {BRAND.address}
                    </p>
                    <p className="text-xs text-[#141413]/65 mt-1">
                      Unidade complementar registrada: {BRAND.secondaryAddress}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-[#EFECE6] border border-[#141413]/12 text-xs text-[#141413]/85">
                  <Accessibility
                    className="w-4 h-4 text-[#855E42] shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{BRAND.accessibility}</span>
                </div>
              </div>

              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] border border-[#141413]/30 text-[#141413] hover:bg-[#141413] hover:text-[#F7F6F2] transition-colors text-[11px] tracking-[0.18em] uppercase rounded-[2px] mb-8"
              >
                <Navigation
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>TRAÇAR ROTA NO GOOGLE MAPS</span>
              </a>
            </div>

            {/* Clean Schedule Table */}
            <div className="border-t border-[#141413]/12 pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock
                  className="w-4 h-4 text-[#855E42]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#141413]/75">
                  HORÁRIO DE ATENDIMENTO
                </span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-[#141413]/10">
                  <dt className="text-[#141413]/75">Segunda a Sexta</dt>
                  <dd className="font-medium tabular-nums">08h00 às 18h00</dd>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#141413]/10">
                  <dt className="text-[#141413]/75">Sábado e Domingo</dt>
                  <dd className="text-[#141413]/60">Fechado</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Direct Channels Dark Panel */}
          <div className="lg:col-span-5 bg-[#141413] text-[#F5F3EE] p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#C49B7A] mb-3">
                CANAIS DIRETOS
              </p>
              <h4 className="font-serif text-2xl sm:text-3xl font-normal mb-8">
                Atendimento presencial e online para o seu projeto.
              </h4>

              <ul className="space-y-5 mb-10">
                <li>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F3EE]/50 mb-1">
                    WhatsApp &amp; Telefone Principal
                  </span>
                  <a
                    href={BRAND.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-base sm:text-lg hover:text-[#C49B7A] transition-colors tabular-nums"
                  >
                    <Phone
                      className="w-4 h-4 text-[#C49B7A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{BRAND.whatsappDisplay}</span>
                  </a>
                </li>

                <li>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F3EE]/50 mb-1">
                    Telefone Alternativo
                  </span>
                  <a
                    href={BRAND.altPhoneHref}
                    className="inline-flex items-center gap-2.5 text-base hover:text-[#C49B7A] transition-colors tabular-nums"
                  >
                    <Phone
                      className="w-4 h-4 text-[#C49B7A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{BRAND.altPhoneDisplay}</span>
                  </a>
                </li>

                <li>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F3EE]/50 mb-1">
                    E-mail Oficial
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-2.5 text-sm sm:text-base hover:text-[#C49B7A] transition-colors break-all"
                  >
                    <Mail
                      className="w-4 h-4 text-[#C49B7A] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{BRAND.email}</span>
                  </a>
                </li>

                <li>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F3EE]/50 mb-1">
                    Instagram
                  </span>
                  <a
                    href={BRAND.socials.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm sm:text-base hover:text-[#C49B7A] transition-colors"
                  >
                    <ExternalLink
                      className="w-4 h-4 text-[#C49B7A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{BRAND.socials.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>

            <a
              href={BRAND.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 min-h-[48px] bg-[#A67B5B] text-[#141413] hover:bg-[#C49B7A] transition-colors font-medium text-[11px] tracking-[0.18em] uppercase rounded-[2px]"
            >
              <span>CONVERSAR NO WHATSAPP AGORA</span>
              <ArrowUpRight
                className="w-4 h-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
