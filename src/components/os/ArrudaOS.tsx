import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowUp,
  Briefcase,
  FolderKanban,
  Mail,
  Maximize2,
  Minimize2,
  Minus,
  Terminal,
  User,
  Wifi,
  X,
} from "lucide-react";
import { LogoMark } from "../Logo";
import { siteConfig } from "../../data/siteConfig";
import { AboutApp } from "./AboutApp";
import { ContactApp } from "./ContactApp";
import { ProcessApp } from "./ProcessApp";
import { ProjectsApp } from "./ProjectsApp";
import { TerminalApp } from "./TerminalApp";
import type { OsAppId, OsWindowState } from "./osTypes";

interface ArrudaOSProps {
  isInteractive: boolean;
  onScrollToTop: () => void;
}

const APP_META: Record<
  OsAppId,
  {
    label: string;
    shortLabel: string;
    icon: typeof FolderKanban;
  }
> = {
  projects: {
    label: "Meus Sistemas",
    shortLabel: "Sistemas",
    icon: FolderKanban,
  },
  process: {
    label: "Como Trabalho & FAQ",
    shortLabel: "Processo",
    icon: Briefcase,
  },
  contact: {
    label: "Contato & Orçamento",
    shortLabel: "Contato",
    icon: Mail,
  },
  about: {
    label: "Sobre Lucas Arruda",
    shortLabel: "Sobre",
    icon: User,
  },
  terminal: {
    label: "Terminal · arruda-cli",
    shortLabel: "Terminal",
    icon: Terminal,
  },
};

const APP_ORDER: OsAppId[] = [
  "projects",
  "process",
  "contact",
  "about",
  "terminal",
];

function createInitialWindows(): Record<OsAppId, OsWindowState> {
  return {
    projects: {
      id: "projects",
      title: APP_META.projects.label,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 112,
      y: 12,
      width: 840,
      height: 520,
    },
    process: {
      id: "process",
      title: APP_META.process.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      x: 136,
      y: 18,
      width: 790,
      height: 505,
    },
    contact: {
      id: "contact",
      title: APP_META.contact.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 158,
      y: 22,
      width: 750,
      height: 500,
    },
    about: {
      id: "about",
      title: APP_META.about.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 7,
      x: 180,
      y: 26,
      width: 700,
      height: 480,
    },
    terminal: {
      id: "terminal",
      title: APP_META.terminal.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 6,
      x: 204,
      y: 34,
      width: 650,
      height: 420,
    },
  };
}

export function ArrudaOS({ isInteractive, onScrollToTop }: ArrudaOSProps) {
  const [windows, setWindows] = useState<Record<OsAppId, OsWindowState>>(
    createInitialWindows
  );
  const [activeApp, setActiveApp] = useState<OsAppId>("projects");
  const zCounterRef = useRef(12);
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(
    undefined
  );
  const [prefillProject, setPrefillProject] = useState<string | undefined>(
    undefined
  );
  const [clock, setClock] = useState("");
  const desktopRef = useRef<HTMLDivElement>(null);

  // Live clock in Brazil time
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const openApp = (id: OsAppId, projectId?: string) => {
    if (projectId) setSelectedProjectId(projectId);
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
    setActiveApp(id);
  };

  const focusApp = (id: OsAppId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        zIndex: nextZ,
      },
    }));
    setActiveApp(id);
  };

  const closeApp = (id: OsAppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
      },
    }));
  };

  const minimizeApp = (id: OsAppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMinimized: true,
      },
    }));
  };

  const toggleMaximizeApp = (id: OsAppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMaximized: !curr[id].isMaximized,
      },
    }));
    focusApp(id);
  };

  const handleRequestProject = (projectName?: string) => {
    setPrefillProject(projectName);
    openApp("contact");
  };

  // Drag handler for desktop windows
  const startDrag = (id: OsAppId, e: ReactPointerEvent<HTMLDivElement>) => {
    if (windows[id].isMaximized) return;
    if ((e.target as HTMLElement).closest("button")) return;
    focusApp(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = windows[id].x;
    const origY = windows[id].y;
    const desktopRect = desktopRef.current?.getBoundingClientRect();

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const maxW = desktopRect ? desktopRect.width - 180 : 900;
      const maxH = desktopRect ? desktopRect.height - 80 : 500;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          x: Math.max(0, Math.min(maxW, origX + dx)),
          y: Math.max(0, Math.min(maxH, origY + dy)),
        },
      }));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const renderAppContent = (id: OsAppId) => {
    switch (id) {
      case "projects":
        return (
          <ProjectsApp
            key={selectedProjectId || "default"}
            initialProjectId={selectedProjectId}
            onRequestProject={handleRequestProject}
          />
        );
      case "contact":
        return (
          <ContactApp
            key={prefillProject || "default"}
            prefillProject={prefillProject}
          />
        );
      case "process":
        return <ProcessApp onOpenContact={() => openApp("contact")} />;
      case "about":
        return (
          <AboutApp
            onOpenProjects={() => openApp("projects")}
            onOpenContact={() => openApp("contact")}
          />
        );
      case "terminal":
        return <TerminalApp onOpenApp={openApp} />;
    }
  };

  return (
    <div
      className={`mx-auto flex h-full w-full max-w-[1260px] flex-col items-center justify-center px-2 py-2 sm:px-5 sm:py-4 ${
        isInteractive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Sleek anodized monitor hardware bezel */}
      <div className="relative flex h-[92vh] max-h-[820px] w-full flex-col overflow-hidden rounded-[22px] border border-[#F59E0B]/35 bg-[#121216] p-[6px] shadow-[0_30px_110px_rgba(0,0,0,0.92),0_0_65px_rgba(245,158,11,0.14)] sm:rounded-[28px] sm:p-[10px]">
        {/* Top bezel camera dot */}
        <div className="pointer-events-none absolute top-[3px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 sm:top-[4px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#27272A] ring-1 ring-white/10" />
          <span className="h-1 w-1 rounded-full bg-[#F59E0B]/70" />
        </div>

        {/* Display screen */}
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-[16px] border border-white/10 bg-[#09090B] sm:rounded-[18px]">
          {/* Subtle gold ambient wallpaper glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 55% at 52% 18%, rgba(245, 158, 11, 0.13) 0%, rgba(217, 119, 6, 0.04) 45%, rgba(9, 9, 11, 0.98) 100%)",
            }}
          />

          {/* OS Top Menu Bar */}
          <header className="relative z-30 flex h-10 shrink-0 items-center justify-between border-b border-white/10 bg-[#0D0D11]/90 px-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <LogoMark size={20} withFrame={false} />
                <span className="text-xs font-bold tracking-tight text-[#F4F4F5]">
                  {siteConfig.brand.osName}
                </span>
              </div>

              <span className="hidden h-3.5 w-px bg-white/15 sm:block" />

              <nav
                aria-label="Menu do Arruda OS"
                className="hidden items-center gap-1 md:flex"
              >
                {APP_ORDER.map((id) => {
                  const isFocused = activeApp === id && windows[id].isOpen;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => openApp(id)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                        isFocused
                          ? "bg-[#F59E0B]/18 text-[#FBBF24]"
                          : "text-[#A1A1AA] hover:bg-white/6 hover:text-[#F4F4F5]"
                      }`}
                    >
                      {APP_META[id].shortLabel}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onScrollToTop}
                className="inline-flex items-center gap-1 rounded-md border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2 py-1 text-[11px] font-semibold text-[#FBBF24] transition hover:bg-[#F59E0B]/20"
              >
                <ArrowUp className="h-3 w-3" />
                <span className="hidden sm:inline">Voltar ao Lucas</span>
                <span className="sm:hidden">Topo</span>
              </button>

              <div className="hidden items-center gap-1.5 text-[11px] text-[#A1A1AA] sm:flex">
                <Wifi className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-mono-label text-[#E4E4E7]">{clock}</span>
              </div>
            </div>
          </header>

          {/* Desktop Workspace */}
          <div
            ref={desktopRef}
            className="relative flex-1 overflow-hidden"
          >
            {/* Desktop icons (visible on md+ screens) */}
            <div className="absolute top-4 left-3 z-10 hidden flex-col gap-3 md:flex">
              {APP_ORDER.map((id) => {
                const Icon = APP_META[id].icon;
                const isOpen = windows[id].isOpen && !windows[id].isMinimized;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openApp(id)}
                    className="group flex w-[84px] flex-col items-center gap-1.5 rounded-xl p-2 text-center transition hover:bg-white/[0.06]"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                        isOpen
                          ? "border-[#F59E0B]/55 bg-[#F59E0B]/18 text-[#FBBF24] shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                          : "border-white/12 bg-[#141418]/90 text-[#E4E4E7] group-hover:border-[#F59E0B]/40 group-hover:text-[#FBBF24]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] leading-tight font-medium text-[#E4E4E7] drop-shadow">
                      {APP_META[id].shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* DESKTOP WINDOW LAYER (md+) */}
            <div className="hidden h-full w-full md:block">
              {APP_ORDER.map((id) => {
                const win = windows[id];
                if (!win.isOpen || win.isMinimized) return null;
                const Icon = APP_META[id].icon;
                const isActive = activeApp === id;

                const style = win.isMaximized
                  ? {
                      left: 8,
                      top: 8,
                      right: 8,
                      bottom: 8,
                      zIndex: win.zIndex,
                    }
                  : {
                      left: win.x,
                      top: win.y,
                      width: `min(${win.width}px, calc(100% - 130px))`,
                      height: `min(${win.height}px, calc(100% - 28px))`,
                      zIndex: win.zIndex,
                    };

                return (
                  <section
                    key={id}
                    aria-label={win.title}
                    onPointerDown={() => focusApp(id)}
                    style={style}
                    className={`absolute flex flex-col overflow-hidden rounded-2xl border bg-[#0C0C0F]/95 backdrop-blur-xl transition-shadow ${
                      isActive
                        ? "border-[#F59E0B]/40 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_0_1px_rgba(245,158,11,0.12)]"
                        : "border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    {/* Draggable Window Titlebar */}
                    <div
                      onPointerDown={(e) => startDrag(id, e)}
                      className="flex h-10 shrink-0 cursor-grab items-center justify-between border-b border-white/10 bg-[#141419] px-3.5 select-none active:cursor-grabbing"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => closeApp(id)}
                            aria-label={`Fechar ${win.title}`}
                            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500/85 text-transparent transition hover:text-[#09090B]"
                          >
                            <X className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => minimizeApp(id)}
                            aria-label={`Minimizar ${win.title}`}
                            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400/85 text-transparent transition hover:text-[#09090B]"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleMaximizeApp(id)}
                            aria-label={`Maximizar ${win.title}`}
                            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-400/85 text-transparent transition hover:text-[#09090B]"
                          >
                            {win.isMaximized ? (
                              <Minimize2 className="h-2 w-2" />
                            ) : (
                              <Maximize2 className="h-2 w-2" />
                            )}
                          </button>
                        </div>

                        <div className="ml-2 flex items-center gap-1.5 text-xs font-semibold text-[#E4E4E7]">
                          <Icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                          <span>{win.title}</span>
                        </div>
                      </div>

                      <span className="font-mono-label text-[10px] text-[#71717A]">
                        arruda://os/{id}
                      </span>
                    </div>

                    {/* Scrollable Window Body (isolated from Lenis page scroll) */}
                    <div
                      data-lenis-prevent
                      className="min-h-0 flex-1 overflow-hidden overscroll-contain"
                    >
                      {renderAppContent(id)}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* MOBILE / TABLET FULLSCREEN APP LAYER (< md) */}
            <div
              data-lenis-prevent
              className="h-full w-full overflow-hidden overscroll-contain md:hidden"
            >
              {renderAppContent(activeApp)}
            </div>
          </div>

          {/* Bottom Frosted Dock */}
          <footer className="relative z-30 flex shrink-0 items-center justify-center border-t border-white/10 bg-[#0D0D11]/90 px-2 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-[#15151B]/95 px-2.5 py-1.5 shadow-lg sm:gap-2">
              {APP_ORDER.map((id) => {
                const Icon = APP_META[id].icon;
                const isOpen = windows[id].isOpen;
                const isFocused = activeApp === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openApp(id)}
                    title={APP_META[id].label}
                    className={`group relative flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all sm:px-3 ${
                      isFocused
                        ? "bg-[#F59E0B]/20 text-[#FBBF24]"
                        : "text-[#A1A1AA] hover:bg-white/8 hover:text-[#F4F4F5]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="hidden text-[11px] sm:inline">
                      {APP_META[id].shortLabel}
                    </span>
                    {isOpen && (
                      <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#F59E0B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </footer>
        </div>

        {/* Monitor Bottom Chin with ARRUDA LABS engraving & gold LED */}
        <div className="flex h-6 shrink-0 items-center justify-between px-4 pt-1 sm:h-7">
          <span className="font-mono-label text-[9px] tracking-[0.26em] text-[#71717A] uppercase">
            {siteConfig.brand.prefix} {siteConfig.brand.suffix}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono-label hidden text-[9px] text-[#52525B] sm:inline">
              GOLD-CORE OS
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.95)]" />
          </div>
        </div>
      </div>

      {/* Subtle hardware monitor stand silhouette below bezel */}
      <div
        aria-hidden="true"
        className="hidden flex-col items-center sm:flex"
      >
        <div className="h-5 w-24 bg-gradient-to-b from-[#23232A] to-[#141418] [clip-path:polygon(12%_0%,88%_0%,100%_100%,0%_100%)]" />
        <div className="h-1.5 w-52 rounded-full border-t border-[#F59E0B]/30 bg-gradient-to-r from-[#141418] via-[#2A2A32] to-[#141418] shadow-[0_6px_22px_rgba(0,0,0,0.9)]" />
      </div>
    </div>
  );
}
