import { siteConfig } from "../data/siteConfig";
import { BlueprintDivider } from "./BlueprintDivider";

const studioPillars = [
  {
    code: "01",
    title: "Direto com quem faz",
    text: "Sem intermediários ou telefone sem fio — você conversa direto com quem projeta e programa.",
  },
  {
    code: "02",
    title: "Design + Código juntos",
    text: "Interface bem pensada e implementação limpa andando lado a lado desde o primeiro rascunho.",
  },
  {
    code: "03",
    title: "Feito para rodar de verdade",
    text: "Rápido no celular e no computador, publicado em produção e pronto para uso real.",
  },
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-x-clip bg-[#0B0B0F]/90 text-[#F4F4F5] py-24 lg:py-32 border-t border-[#27272A]/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 glow-amber"
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-6">
        <BlueprintDivider index="04" label="ESTÚDIO" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Studio bio */}
          <div className="min-w-0 lg:col-span-6 reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="font-mono-label text-[11px] font-semibold tracking-[0.14em] uppercase text-[#FBBF24]">
                Quem está por trás
              </span>
            </div>

            <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] text-balance">
              {siteConfig.about.heading}
            </h2>

            <div className="mt-6 space-y-4">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[16px] sm:text-[18px] leading-[1.68] text-[#B4B4BE]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#27272A] flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-semibold text-[#D4D4D8]">
              <span>{siteConfig.owner.name}</span>
              <span className="text-[#F59E0B]">•</span>
              <span className="text-[#A1A1AA] font-normal">
                {siteConfig.owner.location}
              </span>
            </div>
          </div>

          {/* Right: Studio pillars */}
          <div data-reveal-group className="min-w-0 lg:col-span-6 space-y-4">
            {studioPillars.map((pillar) => (
              <div
                key={pillar.code}
                className="reveal-item surface-card rounded-2xl p-6 sm:p-7 transition-colors duration-300 hover:border-[#F59E0B]/45"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono-label text-[12px] font-semibold tracking-[0.12em] text-[#FBBF24] bg-[#F59E0B]/10 border border-[#F59E0B]/25 rounded-lg px-2.5 py-1 shrink-0">
                    {pillar.code}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#F4F4F5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#A1A1AA]">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
