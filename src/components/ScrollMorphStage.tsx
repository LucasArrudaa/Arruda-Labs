import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowDown, Monitor } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { Logo } from "./Logo";
import { ArrudaOS } from "./os/ArrudaOS";

const GoldenMorphCanvas = lazy(() => import("./GoldenMorphCanvas"));

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function ScrollMorphStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / scrollable, 0, 1);
      progressRef.current = raw;
      setProgress(raw);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToOS = () => {
    const track = trackRef.current;
    if (!track) return;
    const targetY = track.offsetTop + track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Phase opacities and transforms driven smoothly by scroll progress
  const heroFade = 1 - clamp((progress - 0.03) / 0.19, 0, 1);
  const nameSpread = clamp(progress / 0.24, 0, 1);
  const photoOpacity = 1 - clamp((progress - 0.05) / 0.17, 0, 1);
  const photoScale = 1 + clamp(progress / 0.25, 0, 1) * 0.08;

  // Mid-morph whisper caption
  const morphPhaseOpacity =
    clamp((progress - 0.22) / 0.12, 0, 1) *
    (1 - clamp((progress - 0.66) / 0.12, 0, 1));

  const morphLabel =
    progress < 0.48
      ? "Dissolvendo em partículas douradas..."
      : "Montando workstation · Inicializando Arruda OS...";

  // Arruda OS reveal inside the computer
  const osReveal = clamp((progress - 0.74) / 0.20, 0, 1);
  const osScale = 0.88 + osReveal * 0.12;
  const isOsInteractive = osReveal > 0.65;

  return (
    <section
      ref={trackRef}
      id="topo"
      aria-label="Experiência interativa Lucas Arruda para Arruda OS"
      className="relative h-[340vh] w-full bg-[#09090B]"
    >
      {/* Sticky full-viewport cinematic stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ambient golden radial aura behind Lucas & computer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(245, 158, 11, 0.14) 0%, rgba(217, 119, 6, 0.04) 36%, rgba(9, 9, 11, 0) 70%)",
            opacity: 0.75 + Math.sin(progress * Math.PI) * 0.25,
          }}
        />

        {/* Minimal floating top navigation bar (fades out once inside OS) */}
        <header
          style={{ opacity: heroFade }}
          className={`fixed top-0 right-0 left-0 z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 ${
            heroFade > 0.1 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <a href="#topo" aria-label="Arruda Labs">
            <Logo />
          </a>

          <button
            type="button"
            onClick={scrollToOS}
            className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#141418]/80 px-4 py-2 text-xs font-semibold text-[#FEF3C7] backdrop-blur-md transition hover:border-[#F59E0B] hover:bg-[#F59E0B]/15"
          >
            <Monitor className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Entrar no Arruda OS</span>
          </button>
        </header>

        {/* Three.js Golden Particle Morph Canvas (Lucas Photo -> 3D Golden Computer) */}
        <Suspense fallback={null}>
          <GoldenMorphCanvas
            progressRef={progressRef}
            photoSrc={siteConfig.owner.photo}
          />
        </Suspense>

        {/* PHASE 1: Monumental Hero — LUCAS [FOTO] ARRUDA */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-8 ${
            heroFade > 0.12 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 md:gap-9 lg:gap-12">
            {/* Left word: LUCAS */}
            <h1
              style={{
                opacity: heroFade,
                transform: `translate3d(${-nameSpread * 90}px, 0, 0)`,
              }}
              className="text-center text-[clamp(2.9rem,8.4vw,7.4rem)] leading-none font-extrabold tracking-[-0.045em] text-[#F4F4F5] select-none will-change-transform"
            >
              {siteConfig.owner.firstName}
            </h1>

            {/* Center: Real Photo of Lucas right in the middle of his name */}
            <div
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                setTilt({ x: -ny * 7, y: nx * 7 });
              }}
              onPointerLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                opacity: photoOpacity,
                transform: `perspective(900px) scale(${photoScale}) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="group relative h-[210px] w-[158px] shrink-0 overflow-hidden rounded-[24px] border border-[#F59E0B]/45 bg-[#141418] shadow-[0_24px_75px_rgba(0,0,0,0.85),0_0_55px_rgba(245,158,11,0.18)] transition-transform duration-200 ease-out will-change-transform sm:h-[245px] sm:w-[184px] md:h-[290px] md:w-[218px] lg:h-[325px] lg:w-[244px]"
            >
              <img
                src={siteConfig.owner.photo}
                alt="Lucas Arruda"
                className="h-full w-full object-cover object-[50%_26%]"
              />
              {/* Subtle warm golden edge vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-[#FBBF24]/25"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(245,158,11,0.06) 0%, transparent 35%, rgba(9,9,11,0.45) 100%)",
                }}
              />
            </div>

            {/* Right word: ARRUDA */}
            <span
              aria-hidden="false"
              style={{
                opacity: heroFade,
                transform: `translate3d(${nameSpread * 90}px, 0, 0)`,
              }}
              className="text-center text-[clamp(2.9rem,8.4vw,7.4rem)] leading-none font-extrabold tracking-[-0.045em] text-[#F59E0B] select-none will-change-transform"
            >
              {siteConfig.owner.lastName}
            </span>
          </div>

          {/* Subtitle & Scroll Cue */}
          <div
            style={{
              opacity: heroFade,
              transform: `translate3d(0, ${nameSpread * 28}px, 0)`,
            }}
            className="mt-7 flex flex-col items-center text-center sm:mt-10"
          >
            <p className="max-w-md text-xs font-medium tracking-wide text-[#A1A1AA] sm:text-sm">
              {siteConfig.owner.role} · {siteConfig.owner.shortLocation}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-[#E4E4E7]">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F59E0B]" />
                <span>Role o scroll para entrar no computador</span>
              </div>
            </div>
          </div>
        </div>

        {/* PHASE 2: Subtle Mid-Morph Status Caption */}
        <div
          aria-live="polite"
          style={{ opacity: morphPhaseOpacity }}
          className="pointer-events-none absolute right-0 bottom-10 left-0 z-20 flex flex-col items-center px-4 text-center"
        >
          <span className="font-mono-label rounded-full border border-[#F59E0B]/30 bg-[#09090B]/75 px-4 py-1.5 text-[11px] tracking-[0.12em] text-[#FBBF24] backdrop-blur-md">
            {morphLabel}
          </span>
        </div>

        {/* PHASE 3: Interactive Computer Monitor running Arruda OS */}
        <div
          style={{
            opacity: osReveal,
            transform: `scale(${osScale})`,
            visibility: osReveal > 0.01 ? "visible" : "hidden",
          }}
          className="absolute inset-0 z-30 flex items-center justify-center will-change-transform"
        >
          <ArrudaOS
            isInteractive={isOsInteractive}
            onScrollToTop={scrollToTop}
          />
        </div>

        {/* Minimal golden scroll progress hairline at bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 h-[2px] bg-white/5"
        >
          <div
            className="h-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FEF3C7]"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
