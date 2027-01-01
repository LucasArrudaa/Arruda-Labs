import { useState } from "react";
import { siteConfig } from "../data/siteConfig";
import { BlueprintDivider } from "./BlueprintDivider";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="duvidas"
      className="relative py-24 lg:py-32 border-t border-[#27272A]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 glow-amber"
      />

      <div className="relative max-w-[1220px] mx-auto px-6">
        <BlueprintDivider index="05" label="DÚVIDAS" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 reveal lg:sticky lg:top-28">
            <h2 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5]">
              {siteConfig.faq.heading}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#A1A1AA]">
              {siteConfig.faq.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#27272A] border-y border-[#27272A] reveal">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="group">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left transition-transform duration-200 md:hover:translate-x-1.5 focus:outline-none focus-visible:text-[#FBBF24]"
                  >
                    <span className="text-[18px] sm:text-[20px] font-semibold text-[#F4F4F5] group-hover:text-[#FEF3C7] transition-colors">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative shrink-0 w-7 h-7 flex items-center justify-center"
                    >
                      <span className="absolute w-4 h-[2px] rounded-full bg-[#F59E0B] transition-transform duration-300" />
                      <span
                        className={`absolute h-4 w-[2px] rounded-full bg-[#F59E0B] transition-transform duration-300 ${
                          isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#A1A1AA] pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
