import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowUp,
  Briefcase,
  FolderKanban,
  Gamepad2,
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
import { BitsGameApp } from "./BitsGameApp";
import { ContactApp } from "./ContactApp";
import { ProcessApp } from "./ProcessApp";
import { ProjectsApp } from "./ProjectsApp";
import { TerminalApp } from "./TerminalApp";
import type { OsAppId, OsWindowState } from "./osTypes";

interface ArrudaOSProps {
  isPoweredOn: boolean;
  bootProgress: number;
  requestedApp?: OsAppId | null;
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
  bits: {
    label: "Caça-bits · Mini-game",
    shortLabel: "Caça-bits",
    icon: Gamepad2,
  },
};

const APP_ORDER: OsAppId[] = [
  "projects",
  "process",
  "contact",
  "about",
  "terminal",
  "bits",
];

const BOOT_LINES = [
  "ARRUDA-BIOS v2.0 GOLD · CAMPINA GRANDE, PB",
  "CPU: LUCAS ARRUDA FULL-STACK CORE @ 100%",
  "MEM: 72,000 GOLDEN PARTICLES ............ OK",
  "MNT: /sistemas/mstore ................... OK",
  "MNT: /sistemas/planilha-arruda .......... OK",
  "MNT: /sistemas/air-strings .............. OK",
  "NET: WHATSAPP + EMAIL + GITHUB .......... READY",
  "BOOT: INICIALIZANDO ARRUDA OS 2.0 GOLD...",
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
      x: 124,
      y: 18,
      width: 860,
      height: 540,
    },
    process: {
      id: "process",
      title: APP_META.process.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 9,
      x: 152,
      y: 26,
      width: 810,
      height: 520,
    },
    contact: {
      id: "contact",
      title: APP_META.contact.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 8,
      x: 176,
      y: 34,
      width: 770,
      height: 520,
    },
    about: {
      id: "about",
      title: APP_META.about.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 7,
      x: 196,
      y: 42,
      width: 710,
      height: 495,
    },
    terminal: {
      id: "terminal",
      title: APP_META.terminal.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 6,
      x: 220,
      y: 52,
      width: 660,
      height: 430,
    },
    bits: {
      id: "bits",
      title: APP_META.bits.label,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 5,
      x: 260,
      y: 24,
      width: 500,
      height: 560,
    },
  };
}

export function ArrudaOS({
  isPoweredOn,
  bootProgress,
  requestedApp,
  onScrollToTop,
}: ArrudaOSProps) {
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

  useEffect(() => {
    if (requestedApp) {
      openApp(requestedApp);
    }
  }, [requestedApp]);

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
      case "bits":
        return <BitsGameApp />;
    }
  };

  const visibleBootLines = Math.max(
    1,
    Math.min(BOOT_LINES.length, Math.ceil(bootProgress * BOOT_LINES.length))
  );

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden transition-colors duration-500 ${
        isPoweredOn
          ? "pointer-events-auto bg-[#09090B]/45"
          : "pointer-events-none bg-[#0D0B07]"
      }`}
    >
      {/* GOLDEN BOOT SCREEN (visible locked in 3D perspective on the monitor while zooming in!) */}
      <div
        aria-hidden={isPoweredOn}
        className={`absolute inset-0 z-40 flex flex-col justify-between border-2 border-[#F59E0B]/60 bg-[#0B0905] p-6 transition-opacity duration-500 sm:p-12 ${
          isPoweredOn ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-3 pb-2">
            <LogoMark size={30} withFrame />
            <span className="font-mono-label text-xl font-bold tracking-[0.12em] text-[#FBBF24] sm:text-3xl">
              ARRUDA OS 2.0 GOLD
            </span>
          </div>

          <pre className="font-mono-label text-xs leading-relaxed font-medium whitespace-pre-wrap text-[#F59E0B] sm:text-lg">
            {BOOT_LINES.slice(0, visibleBootLines).join("\n")}
          </pre>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-[#FDE68A] uppercase">
            <span className="font-mono-label">Carregando sistemas</span>
            <span className="font-mono-label">
              {Math.round(bootProgress * 100)}%
            </span>
          </div>
          <div className="h-5 w-full border-2 border-[#F59E0B] p-1 sm:h-7">
            <div
              className="h-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FEF3C7] transition-transform duration-75"
              style={{
                transformOrigin: "0 0",
                transform: `scaleX(${Math.max(0.04, bootProgress)})`,
              }}
            />
          </div>
        </div>
      </div>

      {/* LIVE INTERACTIVE DESKTOP (floats over the undulating 3D golden particle floor!) */}
      <div
        className={`relative flex h-full w-full flex-col transition-opacity duration-500 ${
          isPoweredOn ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Top OS Menu Bar */}
        <header className="relative z-30 flex h-11 shrink-0 items-center justify-between border-b border-[#F59E0B]/20 bg-[#0C0B09]/80 px-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <LogoMark size={22} withFrame={false} />
              <span className="text-xs font-bold tracking-tight text-[#FEF3C7] sm:text-sm">
                {siteConfig.brand.osName}
              </span>
            </div>

            <span className="hidden h-3.5 w-px bg-[#F59E0B]/25 sm:block" />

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
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                      isFocused
                        ? "bg-[#F59E0B]/20 text-[#FBBF24]"
                        : "text-[#A1A1AA] hover:bg-white/6 hover:text-[#F4F4F5]"
                    }`}
                  >
                    {APP_META[id].shortLabel}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onScrollToTop}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/12 px-2.5 py-1 text-xs font-semibold text-[#FBBF24] transition hover:bg-[#F59E0B] hover:text-[#09090B]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Voltar ao Lucas</span>
              <span className="sm:hidden">Topo</span>
            </button>

            <div className="hidden items-center gap-2 text-xs text-[#A1A1AA] sm:flex">
              <Wifi className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span className="font-mono-label text-[#FEF3C7]">{clock}</span>
            </div>
          </div>
        </header>

        {/* Desktop Workspace */}
        <div ref={desktopRef} className="relative flex-1 overflow-hidden">
          {/* Desktop icons (md+) */}
          <div className="absolute top-5 left-4 z-10 hidden flex-col gap-3 md:flex">
            {APP_ORDER.map((id) => {
              const Icon = APP_META[id].icon;
              const isOpen = windows[id].isOpen && !windows[id].isMinimized;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openApp(id)}
                  className="group flex w-[88px] flex-col items-center gap-1.5 rounded-xl p-2 text-center transition hover:bg-[#F59E0B]/10"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-md transition ${
                      isOpen
                        ? "border-[#F59E0B]/60 bg-[#F59E0B]/22 text-[#FEF3C7] shadow-[0_0_24px_rgba(245,158,11,0.28)]"
                        : "border-[#F59E0B]/20 bg-[#12110E]/85 text-[#F4F4F5] group-hover:border-[#F59E0B]/55 group-hover:text-[#FBBF24]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] leading-tight font-semibold text-[#FEF3C7] drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                    {APP_META[id].shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* DESKTOP DRAGGABLE WINDOWS (md+) */}
          <div className="hidden h-full w-full md:block">
            {APP_ORDER.map((id) => {
              const win = windows[id];
              if (!win.isOpen || win.isMinimized) return null;
              const Icon = APP_META[id].icon;
              const isActive = activeApp === id;

              const style = win.isMaximized
                ? {
                    left: 10,
                    top: 10,
                    right: 10,
                    bottom: 10,
                    zIndex: win.zIndex,
                  }
                : {
                    left: win.x,
                    top: win.y,
                    width: `min(${win.width}px, calc(100% - 140px))`,
                    height: `min(${win.height}px, calc(100% - 28px))`,
                    zIndex: win.zIndex,
                  };

              return (
                <section
                  key={id}
                  aria-label={win.title}
                  onPointerDown={() => focusApp(id)}
                  style={style}
                  className={`absolute flex flex-col overflow-hidden rounded-2xl border bg-[#0C0C0F]/92 backdrop-blur-xl transition-shadow ${
                    isActive
                      ? "border-[#F59E0B]/50 shadow-[0_28px_80px_rgba(0,0,0,0.88),0_0_30px_rgba(245,158,11,0.12)]"
                      : "border-white/12 shadow-[0_16px_45px_rgba(0,0,0,0.7)]"
                  }`}
                >
                  <div
                    onPointerDown={(e) => startDrag(id, e)}
                    className="flex h-10 shrink-0 cursor-grab items-center justify-between border-b border-[#F59E0B]/15 bg-[#151310]/95 px-3.5 select-none active:cursor-grabbing"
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
                          className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400/90 text-transparent transition hover:text-[#09090B]"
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

                      <div className="ml-2 flex items-center gap-1.5 text-xs font-semibold text-[#FEF3C7]">
                        <Icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                        <span>{win.title}</span>
                      </div>
                    </div>

                    <span className="font-mono-label text-[10px] text-[#A1A1AA]">
                      arruda://os/{id}
                    </span>
                  </div>

                  <div className="min-h-0 flex-1 overflow-hidden overscroll-contain">
                    {renderAppContent(id)}
                  </div>
                </section>
              );
            })}
          </div>

          {/* MOBILE / TABLET FULLSCREEN APP LAYER (< md) */}
          <div className="h-full w-full overflow-hidden overscroll-contain md:hidden">
            {renderAppContent(activeApp)}
          </div>
        </div>

        {/* Bottom Frosted Gold Dock */}
        <footer className="relative z-30 flex shrink-0 items-center justify-center border-t border-[#F59E0B]/18 bg-[#0C0B09]/82 px-3 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5 rounded-2xl border border-[#F59E0B]/25 bg-[#151310]/90 px-3 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.75)] sm:gap-2">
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
                  className={`group relative flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all sm:px-3.5 ${
                    isFocused
                      ? "bg-[#F59E0B]/22 text-[#FBBF24]"
                      : "text-[#A1A1AA] hover:bg-white/8 hover:text-[#FEF3C7]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden text-xs sm:inline">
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
    </div>
  );
}
