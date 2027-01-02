import { useState } from "react";
import { ChevronDown, Code2, Globe, Sparkles } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";

interface ProcessAppProps {
  onOpenContact: () => void;
}

export function ProcessApp({ onOpenContact }: ProcessAppProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const serviceIcons = {
    sites: Globe,
    sistemas: Code2,
    "sob-demanda": Sparkles,
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0C0C0F] p-4 text-[#F4F4F5] md:p-6">
      {/* Services */}
      <div>
        <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F59E0B] uppercase">
          O que eu construo
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight md:text-xl">
          {siteConfig.services.heading}
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {siteConfig.services.items.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <div
                key={service.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#FBBF24]">
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="mt-2.5 text-xs font-bold text-[#F4F4F5] md:text-sm">
                  {service.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4-Phase Process */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F59E0B] uppercase">
          Fluxo de trabalho
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight md:text-xl">
          {siteConfig.process.heading}
        </h3>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.process.steps.map((step) => (
            <div
              key={step.phase}
              className={`rounded-xl border p-3.5 ${
                step.highlight
                  ? "border-[#F59E0B]/50 bg-[#F59E0B]/15"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <span
                className={`font-mono-label text-[10px] font-bold tracking-wider ${
                  step.highlight ? "text-[#FBBF24]" : "text-[#F59E0B]"
                }`}
              >
                {step.phase}
              </span>
              <h4 className="mt-1 text-sm font-bold text-[#F4F4F5]">
                {step.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F59E0B] uppercase">
          Perguntas frequentes
        </p>
        <div className="mt-3 space-y-2">
          {siteConfig.faq.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-[#F4F4F5] transition hover:bg-white/[0.04] md:text-sm"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#F59E0B] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/5 px-4 py-3 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#09090B] transition hover:bg-[#FBBF24]"
        >
          Iniciar conversa sobre meu projeto
        </button>
      </div>
    </div>
  );
}
