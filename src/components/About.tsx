import { siteConfig } from "../data/siteConfig";

export function About() {
  return (
    <section
      id="sobre"
      className="relative bg-[#F5F3EF] text-[#09090B] py-24 lg:py-32"
    >
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 reveal">
            <div className="w-12 h-1 rounded-full bg-[#D97706] mb-6" />
            <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#09090B] text-balance">
              {siteConfig.about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 reveal">
            {siteConfig.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[18px] sm:text-[20px] leading-[1.65] text-[#2C2A26]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-semibold text-[#57534E]">
              <span>{siteConfig.owner.name}</span>
              <span className="text-[#D97706]">•</span>
              <span>{siteConfig.owner.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
