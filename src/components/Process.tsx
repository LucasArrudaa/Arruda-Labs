import { siteConfig } from "../data/siteConfig";
import { BlueprintDivider } from "./BlueprintDivider";

const stepHeights = [
  "lg:min-h-[260px]",
  "lg:min-h-[325px]",
  "lg:min-h-[390px]",
  "lg:min-h-[455px]",
];

export function Process() {
  return (
    <section
      id="como"
      className="relative py-24 lg:py-32 border-t border-[#27272A]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 glow-amber"
      />

      <div className="relative max-w-[1220px] mx-auto px-6">
        <BlueprintDivider index="03" label="PROCESSO" />

        <div className="max-w-[740px] reveal">
          <h2 className="text-[36px] sm:text-[46px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] text-balance">
            {siteConfig.process.heading}
          </h2>
          <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-[#A1A1AA]">
            {siteConfig.process.subtitle}
          </p>
        </div>

        {/* Ascending staircase grid */}
        <ol
          data-reveal-group
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:items-end"
        >
          {siteConfig.process.steps.map((step, idx) => {
            const isFinal = Boolean(step.highlight);

            return (
              <li
                key={step.phase}
                className={`reveal-item phase-card flex flex-col justify-between p-7 sm:p-8 ${
                  stepHeights[idx]
                } ${
                  isFinal
                    ? "phase-card-final shadow-[0_24px_55px_-16px_rgba(245,158,11,0.4)]"
                    : "surface-card"
                }`}
              >
                <div>
                  <span
                    className={`font-mono-label text-[12px] font-semibold tracking-[0.14em] ${
                      isFinal ? "text-[#09090B]/75" : "text-[#FBBF24]"
                    }`}
                  >
                    {step.phase}
                  </span>

                  <h3
                    className={`mt-3 text-[28px] font-extrabold tracking-[-0.025em] ${
                      isFinal ? "text-[#09090B]" : "text-[#F4F4F5]"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>

                <p
                  className={`mt-6 text-[15px] sm:text-[16px] leading-[1.6] ${
                    isFinal ? "text-[#09090B]/85 font-medium" : "text-[#A1A1AA]"
                  }`}
                >
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
