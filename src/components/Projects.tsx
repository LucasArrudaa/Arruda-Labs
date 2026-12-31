import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Check,
  Package,
  Settings2,
  Users,
  Wallet,
} from "lucide-react";
import { siteConfig, type ProjectItem } from "../data/siteConfig";

function CustomSystemMockup() {
  const modules = [
    { label: "Pedidos", value: "38 hoje", icon: Package, accent: true },
    { label: "Financeiro", value: "R$ 14.820", icon: Wallet, accent: false },
    { label: "Agenda", value: "12 horários", icon: Calendar, accent: false },
    { label: "Clientes", value: "284 ativos", icon: Users, accent: false },
    { label: "Relatórios", value: "+24% mês", icon: BarChart3, accent: false },
    { label: "Regras", value: "Sob medida", icon: Settings2, accent: false },
  ];

  return (
    <div className="aspect-[16/10] bg-[#0D0D11] p-4 sm:p-5 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#27272A]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
          <span className="text-[12px] font-semibold text-[#F4F4F5]">
            Painel Sob Medida
          </span>
        </div>
        <span className="font-mono-label text-[10px] px-2 py-0.5 rounded-md bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/30">
          ARQUITETURA DEDICADA
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-3 flex-1">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.label}
              className={`rounded-xl p-2.5 sm:p-3 border flex flex-col justify-between transition-colors ${
                mod.accent
                  ? "bg-[#F59E0B]/14 border-[#F59E0B]/40"
                  : "bg-[#15151B] border-[#27272A]/90"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  mod.accent ? "text-[#FBBF24]" : "text-[#A1A1AA]"
                }`}
              />
              <div className="mt-2">
                <p className="text-[11px] font-semibold text-[#F4F4F5] leading-tight">
                  {mod.label}
                </p>
                <p
                  className={`text-[10px] mt-0.5 ${
                    mod.accent ? "text-[#FBBF24]" : "text-[#71717A]"
                  }`}
                >
                  {mod.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#71717A] pt-2 border-t border-[#27272A]/70">
        <span>Desenhado para o fluxo do seu negócio</span>
        <span className="text-[#F59E0B] font-medium">100% personalizável</span>
      </div>
    </div>
  );
}

function BrowserFrame({ project }: { project: ProjectItem }) {
  return (
    <div className="browser-frame rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181D] border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
        </div>
        <span className="font-mono-label text-[11px] text-[#A1A1AA] truncate max-w-[240px]">
          {project.displayUrl}
        </span>
        <span className="w-4" />
      </div>

      {project.isCustomConcept ? (
        <CustomSystemMockup />
      ) : (
        <div className="aspect-[16/10] overflow-hidden bg-[#101014]">
          <img
            src={project.image}
            alt={`Interface do projeto ${project.name}`}
            loading="lazy"
            className="browser-img w-full h-full object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setHasFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setHasFinePointer(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const featured = siteConfig.projects.items[0];
  const secondary = siteConfig.projects.items.slice(1);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!hasFinePointer) return;
    setCursor({ x: e.clientX, y: e.clientY, visible: true });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, visible: false }));
  };

  return (
    <section
      id="projetos"
      className="relative py-24 lg:py-32 border-t border-[#27272A]/70"
    >
      {/* Floating custom cursor for linked projects */}
      {hasFinePointer && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#F59E0B] text-[#09090B] shadow-[0_14px_34px_rgba(245,158,11,0.45)] transition-opacity duration-200 ${
            cursor.visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
          style={{
            transform: `translate3d(${cursor.x - 32}px, ${cursor.y - 32}px, 0)`,
          }}
        >
          <ArrowUpRight className="w-7 h-7 stroke-[2.25]" />
        </div>
      )}

      <div className="max-w-[1220px] mx-auto px-6">
        <div className="max-w-[740px] reveal">
          <h2 className="text-[36px] sm:text-[46px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] text-balance">
            {siteConfig.projects.heading}
          </h2>
          <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-[#A1A1AA]">
            {siteConfig.projects.subtitle}
          </p>
        </div>

        {/* Featured horizontal project card */}
        <a
          href={featured.url}
          target="_blank"
          rel="noopener noreferrer"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`reveal project-card surface-card mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-3xl p-6 sm:p-8 lg:p-10 transition-colors duration-300 hover:border-[#F59E0B]/45 ${
            hasFinePointer ? "cursor-none" : ""
          }`}
        >
          <div className="lg:col-span-7">
            <BrowserFrame project={featured} />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="font-mono-label text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
              {featured.category}
            </span>

            <h3 className="mt-3 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-[#F4F4F5]">
              {featured.name}
            </h3>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-[#C4C4CC]">
              {featured.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {featured.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#A1A1AA]"
                >
                  <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-[#FBBF24]">
              <span>Ver o site</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </a>

        {/* Two-column grid below */}
        <div className="mt-6 grid lg:grid-cols-2 gap-6">
          {secondary.map((project, idx) => {
            const isLinked = Boolean(project.url);

            if (isLinked) {
              return (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`reveal project-card surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-colors duration-300 hover:border-[#F59E0B]/45 ${
                    hasFinePointer ? "cursor-none" : ""
                  }`}
                >
                  <div>
                    <BrowserFrame project={project} />

                    <div className="mt-7">
                      <span className="font-mono-label text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                        {project.category}
                      </span>
                      <h3 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em] text-[#F4F4F5]">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.65] text-[#A1A1AA]">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-[#FBBF24]">
                    <span>Ver o site</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>
              );
            }

            return (
              <article
                key={project.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className="reveal project-card surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-colors duration-300 hover:border-[#F59E0B]/45"
              >
                <div>
                  <BrowserFrame project={project} />

                  <div className="mt-7">
                    <span className="font-mono-label text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]">
                      {project.category}
                    </span>
                    <h3 className="mt-2.5 text-[26px] font-bold tracking-[-0.02em] text-[#F4F4F5]">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-[#A1A1AA]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <a
                  href="#contato"
                  className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-[#F4F4F5] hover:text-[#FBBF24] transition-colors w-fit"
                >
                  <span>Conversar sobre minha ideia</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
