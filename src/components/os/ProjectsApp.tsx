import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  MessageSquare,
  Sparkles,
  Workflow,
} from "lucide-react";
import { siteConfig, type ProjectItem } from "../../data/siteConfig";

interface ProjectsAppProps {
  initialProjectId?: string;
  onRequestProject: (projectName?: string) => void;
}

export function ProjectsApp({
  initialProjectId,
  onRequestProject,
}: ProjectsAppProps) {
  const projects = siteConfig.projects.items;
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId || projects[0].id
  );
  const [activeTab, setActiveTab] = useState<"overview" | "how" | "tech">(
    "how"
  );

  const selected: ProjectItem =
    projects.find((p) => p.id === selectedId) || projects[0];

  return (
    <div className="flex h-full flex-col bg-[#0C0C0F] text-[#F4F4F5] md:flex-row">
      {/* Sidebar list of built systems */}
      <aside className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-white/10 bg-[#101014] p-2.5 md:w-56 md:flex-col md:overflow-x-visible md:overflow-y-auto md:border-r md:border-b-0 md:p-3">
        <div className="hidden px-2 pb-2 md:block">
          <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
            Sistemas no ar ({projects.length})
          </p>
        </div>

        {projects.map((project) => {
          const active = project.id === selected.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id)}
              className={`group flex shrink-0 items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all md:w-full ${
                active
                  ? "border-[#F59E0B]/45 bg-[#F59E0B]/12 text-[#FEF3C7]"
                  : "border-transparent bg-white/[0.02] text-[#A1A1AA] hover:border-white/10 hover:bg-white/[0.05] hover:text-[#F4F4F5]"
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  active
                    ? "bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.85)]"
                    : "bg-emerald-400/70"
                }`}
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold md:text-[13px]">
                  {project.name}
                </p>
                <p className="hidden truncate text-[11px] text-[#71717A] md:block">
                  {project.category}
                </p>
              </div>
            </button>
          );
        })}

        <div className="mt-auto hidden pt-3 md:block">
          <button
            type="button"
            onClick={() => onRequestProject()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-2.5 text-xs font-semibold text-[#FBBF24] transition hover:bg-[#F59E0B]/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Criar meu sistema
          </button>
        </div>
      </aside>

      {/* Main project inspector */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-label rounded bg-[#F59E0B]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#FBBF24] uppercase">
                {selected.category}
              </span>
              <span className="font-mono-label text-[11px] text-emerald-400">
                ● {selected.status}
              </span>
              <span className="font-mono-label text-[11px] text-[#71717A]">
                {selected.year}
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#F4F4F5] md:text-2xl">
              {selected.name}
            </h3>
            <p className="mt-0.5 text-xs text-[#A1A1AA] md:text-sm">
              {selected.tagline}
            </p>
          </div>

          {selected.url && (
            <a
              href={selected.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F59E0B] px-3.5 py-2 text-xs font-bold text-[#09090B] transition hover:bg-[#FBBF24]"
            >
              <Globe className="h-3.5 w-3.5" />
              Abrir ao vivo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Live preview screenshot frame */}
        {selected.image && (
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#141418]">
            <div className="flex items-center justify-between border-b border-white/8 bg-[#18181D] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
              </div>
              <span className="font-mono-label truncate text-[10px] text-[#A1A1AA]">
                https://{selected.displayUrl}
              </span>
              <span className="w-8" />
            </div>
            <div className="relative aspect-[16/9] max-h-56 w-full overflow-hidden bg-[#09090B]">
              <img
                src={selected.image}
                alt={`Prévia do sistema ${selected.name}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        )}

        {/* Inspector tabs */}
        <div className="mt-5 flex gap-1.5 border-b border-white/10 pb-2">
          <button
            type="button"
            onClick={() => setActiveTab("how")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "how"
                ? "bg-[#F59E0B]/18 text-[#FBBF24]"
                : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]"
            }`}
          >
            <Workflow className="h-3.5 w-3.5" />
            Como funciona
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "overview"
                ? "bg-[#F59E0B]/18 text-[#FBBF24]"
                : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Visão geral
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tech")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "tech"
                ? "bg-[#F59E0B]/18 text-[#FBBF24]"
                : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F4F4F5]"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            Arquitetura & Stack
          </button>
        </div>

        {/* Tab content */}
        {activeTab === "how" && (
          <div className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed text-[#D4D4D8] md:text-sm">
              {selected.description}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {selected.howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5"
                >
                  <span className="font-mono-label text-[11px] font-bold text-[#F59E0B]">
                    PASSO {item.step}
                  </span>
                  <h4 className="mt-1 text-xs font-bold text-[#F4F4F5] md:text-sm">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "overview" && (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
              <p className="font-mono-label text-[10px] tracking-[0.16em] text-[#F59E0B] uppercase">
                Problema resolvido
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E4E4E7] md:text-sm">
                {selected.problemSolved}
              </p>
            </div>

            <div>
              <p className="font-mono-label mb-2 text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                Principais recursos
              </p>
              <ul className="space-y-2">
                {selected.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-xs text-[#D4D4D8] md:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "tech" && (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
              <p className="font-mono-label text-[10px] tracking-[0.16em] text-[#F59E0B] uppercase">
                Como foi construído por baixo dos panos
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E4E4E7] md:text-sm">
                {selected.architecture}
              </p>
            </div>

            <div>
              <p className="font-mono-label mb-2 text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                Tecnologias utilizadas
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label rounded-md border border-white/10 bg-[#18181D] px-2.5 py-1 text-xs text-[#E4E4E7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom quick action */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F59E0B]/20 bg-[#F59E0B]/[0.06] px-4 py-3">
          <p className="text-xs text-[#E4E4E7]">
            Quer um sistema parecido com o{" "}
            <strong className="text-[#FBBF24]">{selected.name}</strong> para o
            seu negócio?
          </p>
          <button
            type="button"
            onClick={() => onRequestProject(selected.name)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3 py-1.5 text-xs font-semibold text-[#FEF3C7] transition hover:bg-[#F59E0B] hover:text-[#09090B]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Falar com Lucas
          </button>
        </div>
      </div>
    </div>
  );
}
