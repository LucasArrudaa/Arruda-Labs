import { siteConfig } from "../data/siteConfig";
import { InteractiveCard3D } from "./InteractiveCard3D";

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-x-clip bg-[#0B0B0F] text-[#F4F4F5] py-24 lg:py-32 border-t border-[#27272A]/80"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 glow-amber"
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Interactive 3D collectible artwork */}
          <div className="min-w-0 lg:col-span-7 reveal">
            <InteractiveCard3D />
          </div>

          {/* Editorial studio bio */}
          <div className="min-w-0 lg:col-span-5 reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="font-mono-label text-[11px] font-semibold tracking-[0.14em] uppercase text-[#FBBF24]">
                Quem está por trás
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[42px] lg:text-[46px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] text-balance">
              {siteConfig.about.heading}
            </h2>

            <div className="mt-6 space-y-4">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[16px] sm:text-[17px] leading-[1.68] text-[#B4B4BE]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-[#27272A] flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-semibold text-[#D4D4D8]">
              <span>{siteConfig.owner.name}</span>
              <span className="text-[#F59E0B]">•</span>
              <span className="text-[#A1A1AA] font-normal">
                {siteConfig.owner.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
