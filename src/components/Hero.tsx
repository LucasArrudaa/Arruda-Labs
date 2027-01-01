import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";
import { InteractiveCard3D } from "./InteractiveCard3D";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 min-h-[min(88vh,860px)] flex items-center"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 glow-amber-hero"
      />

      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Copy & CTAs */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-1.5 mb-7 max-w-full">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#F59E0B] animate-pulse" />
              <span className="font-mono-label text-[12px] font-medium tracking-[0.06em] uppercase text-[#FBBF24]">
                {siteConfig.hero.badge}
              </span>
            </div>

            <h1 className="text-[42px] sm:text-[56px] lg:text-[64px] xl:text-[72px] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F4F4F5] text-balance">
              Sua ideia em{" "}
              <span className="text-[#F59E0B]">código</span>, do jeito certo.
            </h1>

            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#C4C4CC] max-w-[520px]">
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

          {/* Right column: Interactive 360° 3D Arruda Card */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7 relative">
            <div className="mx-auto max-w-[640px] lg:max-w-none">
              <InteractiveCard3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
