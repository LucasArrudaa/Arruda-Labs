import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";

export function Hero() {
  const mstore = siteConfig.projects.items[0];
  const planilha = siteConfig.projects.items[1];

  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 min-h-[min(88vh,860px)] flex items-center"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 glow-amber-hero"
      />

      {/* Angled amber-gold geometric bands anchored to center so zoom-out stays aligned */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 left-[calc(50%-20px)] right-0 bottom-0 overflow-hidden"
      >
        <div className="hero-band-primary hero-sheen absolute inset-0 opacity-95" />
        <div className="hero-band-secondary absolute inset-0 opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/20" />
      </div>

      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: Copy & CTAs */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-1.5 mb-7 max-w-full">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="font-mono-label text-[12px] font-medium tracking-[0.06em] uppercase text-[#FBBF24]">
                {siteConfig.hero.badge}
              </span>
            </div>

            <h1 className="text-[42px] sm:text-[58px] lg:text-[72px] xl:text-[80px] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F4F4F5] text-balance">
              Sua ideia em{" "}
              <span className="text-[#F59E0B]">código</span>, do jeito certo.
            </h1>

            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#C4C4CC] max-w-[540px]">
              {siteConfig.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2.5 rounded-xl bg-[#F59E0B] px-7 py-4 text-[16px] font-bold text-[#09090B] hover:bg-[#FBBF24] shadow-[0_14px_34px_-10px_rgba(245,158,11,0.55)]"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <a
                href="#projetos"
                className="btn-shine inline-flex items-center gap-2 rounded-xl border border-[#3F3F46] bg-[#141418]/90 px-7 py-4 text-[16px] font-semibold text-[#F4F4F5] hover:border-[#F59E0B]/60 hover:text-[#FBBF24]"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>

            <p className="mt-8 text-[14px] text-[#8E8E98]">
              {siteConfig.owner.location}
            </p>
          </div>

          {/* Right column: Floating browser mockups */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] lg:max-w-none lg:pl-6">
              {/* Top floating browser window — Planilha Arruda */}
              <a
                href={planilha.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block float-a relative z-10 w-[88%] sm:w-[82%] ml-auto"
                aria-label={`Abrir ${planilha.name}`}
              >
                <div className="browser-frame rounded-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#18181D] border-b border-white/5">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
                    </div>
                    <span className="font-mono-label text-[11px] text-[#A1A1AA] min-w-0 flex-1 text-center truncate">
                      {planilha.displayUrl}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#F59E0B] opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#0F172A]">
                    <img
                      src={planilha.image}
                      alt={`Prévia do sistema ${planilha.name}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </a>

              {/* Bottom overlapping floating browser window — M.store */}
              <a
                href={mstore.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block float-b relative z-20 -mt-12 sm:-mt-16 w-[88%] sm:w-[84%] mr-auto"
                aria-label={`Abrir ${mstore.name}`}
              >
                <div className="browser-frame rounded-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#18181D] border-b border-white/5">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#52525B]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#52525B]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#52525B]" />
                    </div>
                    <span className="font-mono-label text-[11px] text-[#A1A1AA] min-w-0 flex-1 text-center truncate">
                      {mstore.displayUrl}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#F59E0B] opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F8FAFC]">
                    <img
                      src={mstore.image}
                      alt={`Prévia do projeto ${mstore.name}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
