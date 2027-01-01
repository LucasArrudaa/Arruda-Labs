import { siteConfig, type ServiceItem } from "../data/siteConfig";
import { BlueprintDivider } from "./BlueprintDivider";

function ServiceIcon({ id }: { id: ServiceItem["id"] }) {
  if (id === "sites") {
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="7"
          width="36"
          height="30"
          rx="6"
          stroke="#52525B"
          strokeWidth="2"
        />
        <path d="M4 15H40" stroke="#52525B" strokeWidth="2" />
        <circle cx="10" cy="11" r="1.4" fill="#A1A1AA" />
        <circle cx="15" cy="11" r="1.4" fill="#A1A1AA" />
        <rect
          className="icon-bar-1"
          x="10"
          y="21"
          width="15"
          height="3.5"
          rx="1.75"
          fill="#F59E0B"
        />
        <rect
          className="icon-bar-2"
          x="10"
          y="28"
          width="22"
          height="3"
          rx="1.5"
          fill="#E4E4E7"
        />
      </svg>
    );
  }

  if (id === "sistemas") {
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="6"
          width="14"
          height="14"
          rx="3.5"
          stroke="#E4E4E7"
          strokeWidth="2"
        />
        <rect
          className="icon-grid-accent"
          x="24"
          y="6"
          width="14"
          height="14"
          rx="3.5"
          fill="#F59E0B"
        />
        <rect
          x="6"
          y="24"
          width="14"
          height="14"
          rx="3.5"
          stroke="#52525B"
          strokeWidth="2"
        />
        <rect
          x="24"
          y="24"
          width="14"
          height="14"
          rx="3.5"
          stroke="#E4E4E7"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 14C8 10.6863 10.6863 8 14 8H30C33.3137 8 36 10.6863 36 14V25C36 28.3137 33.3137 31 30 31H19L11 37V31H14C10.6863 31 8 28.3137 8 25V14Z"
        stroke="#52525B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        className="icon-spark"
        d="M22 13.5L23.9 18.1L28.5 20L23.9 21.9L22 26.5L20.1 21.9L15.5 20L20.1 18.1L22 13.5Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function Services() {
  return (
    <section
      id="servicos"
      className="relative py-24 lg:py-32 border-t border-[#27272A]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 glow-amber"
      />

      <div className="relative max-w-[1220px] mx-auto px-6">
        <BlueprintDivider index="01" label="WEB & SISTEMAS" />

        <div className="max-w-[740px] reveal">
          <h2 className="text-[36px] sm:text-[46px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] text-balance">
            {siteConfig.services.heading}
          </h2>
          <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-[#A1A1AA]">
            {siteConfig.services.subtitle}
          </p>
        </div>

        <div data-reveal-group className="mt-14 grid md:grid-cols-3 gap-6">
          {siteConfig.services.items.map((service) => (
            <article
              key={service.id}
              className="reveal-item service-card surface-card rounded-2xl p-8 transition-colors duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/45"
            >
              <div className="mb-7 inline-flex items-center justify-center rounded-xl bg-[#09090B]/70 border border-[#27272A] p-3">
                <ServiceIcon id={service.id} />
              </div>

              <h3 className="text-[23px] font-bold tracking-[-0.02em] text-[#F4F4F5]">
                {service.title}
              </h3>

              <p className="mt-3.5 text-[16px] leading-[1.65] text-[#A1A1AA]">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
