import { useCallback, useEffect, useRef, useState } from "react";
import { getWhatsAppUrl } from "../data/siteConfig";
import { createGoldenSceneEngine } from "../engine/goldenSceneEngine";
import { Logo } from "./Logo";
import { ArrudaOS } from "./os/ArrudaOS";
import type { OsAppId } from "./os/osTypes";

const FIM = 0.972;

const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lin = (a: number, b: number, x: number) => lim((x - a) / (b - a));
const sua = (a: number, b: number, x: number) => {
  const t = lin(a, b, x);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const CALLOUTS = [
  {
    id: "fala-1",
    align: "left" as const,
    de: 0.425,
    ate: 0.56,
    title: "Você fala direto com quem constrói",
    body: "Sem intermediário, sem fila de atendimento e sem termo técnico complicado só para parecer difícil.",
  },
  {
    id: "fala-2",
    align: "right" as const,
    de: 0.62,
    ate: 0.745,
    title: "Design e código saem da mesma cabeça",
    body: "Interface bem pensada e implementação limpa andam lado a lado desde o primeiro rascunho.",
  },
  {
    id: "fala-3",
    align: "top" as const,
    de: 0.82,
    ate: 0.89,
    title: "Tudo isso cabe num sistema. Pode entrar.",
    body: "",
  },
];

export function ScrollMorphStage() {
  const trilhoRef = useRef<HTMLElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const aberturaRef = useRef<HTMLElement>(null);
  const osWrapRef = useRef<HTMLDivElement>(null);
  const falaRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorLightRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);
  const [noWebGL, setNoWebGL] = useState(false);
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [requestedApp, setRequestedApp] = useState<OsAppId | null>(null);
  const [bitsText, setBitsText] = useState("01001100");

  const viajeRef = useRef<number>(0);
  const calmoRef = useRef(false);

  const viajar = useCallback((targetY: number, ms: number) => {
    cancelAnimationFrame(viajeRef.current);
    if (calmoRef.current) {
      window.scrollTo(0, targetY);
      return;
    }
    const y0 = window.scrollY;
    const start = performance.now();
    const passo = (now: number) => {
      const k = lim((now - start) / ms);
      const s = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      window.scrollTo({ top: y0 + (targetY - y0) * s, behavior: "instant" });
      if (k < 1) {
        viajeRef.current = requestAnimationFrame(passo);
      }
    };
    viajeRef.current = requestAnimationFrame(passo);
  }, []);

  const entrarNoSistema = useCallback(
    (app?: OsAppId) => {
      if (app) setRequestedApp(app);
      const trilho = trilhoRef.current;
      const palco = palcoRef.current;
      if (!trilho || !palco) return;
      const fundo = trilho.offsetHeight - palco.offsetHeight;
      viajar(fundo, 3000);
    },
    [viajar]
  );

  const voltarAoTopo = useCallback(() => {
    viajar(0, 3200);
  }, [viajar]);

  // 8-bit binary cycle spelling L-U-C-A-S in gold
  useEffect(() => {
    let idx = 0;
    const timer = window.setInterval(() => {
      if (!isPoweredOn) {
        setBitsText("LUCAS".charCodeAt(idx++ % 5).toString(2).padStart(8, "0"));
      }
    }, 900);
    return () => window.clearInterval(timer);
  }, [isPoweredOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const trilho = trilhoRef.current;
    const palco = palcoRef.current;
    if (!canvas || !trilho || !palco) return;

    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    calmoRef.current = calmo;

    const engine = createGoldenSceneEngine();
    let semGL = false;
    let disposed = false;
    let rafId = 0;

    let p = 0;
    let ligado = false;
    let lastBootBucket = -1;
    let t0 = performance.now();
    let ant = t0;
    let media = 16;
    let lentos = 0;

    const mouse = {
      x: 0,
      y: 0,
      ax: 0,
      ay: 0,
      px: -200,
      py: -200,
      apx: -200,
      apy: -200,
      vivo: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!mouse.vivo) {
        mouse.px = e.clientX;
        mouse.py = e.clientY;
      }
      mouse.vivo = true;
      mouse.apx = e.clientX;
      mouse.apy = e.clientY;
      mouse.ax = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ay = 1 - (e.clientY / window.innerHeight) * 2;
    };

    const onPointerLeave = () => {
      mouse.vivo = false;
    };

    const cancelFlight = () => cancelAnimationFrame(viajeRef.current);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("wheel", cancelFlight, { passive: true });
    window.addEventListener("touchstart", cancelFlight, { passive: true });

    const alvo = () => {
      const curso = Math.max(1, trilho.offsetHeight - palco.offsetHeight * 1.5);
      const a = lim(window.scrollY / curso);
      return calmo ? (a < 0.35 ? 0 : 1) : a;
    };

    const quadro = (agora: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(quadro);

      const bruto = agora - ant;
      if (bruto < 120) {
        media += (bruto - media) * 0.05;
        if (media > 25 && ++lentos > 45) {
          if (!semGL) engine.aliviar();
          lentos = 0;
          media = 16;
        }
      }

      const dt = Math.min(0.05, bruto / 1000);
      const t = (agora - t0) / 1000;
      ant = agora;

      const q = alvo();
      p = calmo ? q : p + (q - p) * (1 - Math.exp(-dt * 7));
      if (Math.abs(q - p) < 0.0002) p = q;

      const asp = engine.asp;
      const sh = engine.sh;
      const D = engine.D;
      const vert = asp < 1.15;

      mouse.x += (mouse.ax - mouse.x) * (1 - Math.exp(-dt * 8));
      mouse.y += (mouse.ay - mouse.y) * (1 - Math.exp(-dt * 8));
      mouse.px += (mouse.apx - mouse.px) * (1 - Math.exp(-dt * 18));
      mouse.py += (mouse.apy - mouse.py) * (1 - Math.exp(-dt * 18));

      // Fine golden light following cursor
      const lightEl = cursorLightRef.current;
      if (lightEl) {
        lightEl.style.opacity = mouse.vivo ? "1" : "0";
        lightEl.style.transform = `translate3d(${mouse.px}px, ${mouse.py}px, 0)`;
      }

      const zoom0 = calmo ? 1 : 1 + 0.1 * sua(0, 0.24, p);

      // Hero overlay fade
      const abertura = aberturaRef.current;
      if (abertura) {
        const some = sua(0.02, 0.09, p);
        abertura.style.opacity = String(1 - some);
        abertura.style.visibility = some >= 1 ? "hidden" : "visible";
        abertura.style.transform = `translateY(${-some * 40}px)`;
        abertura.style.pointerEvents = some > 0.5 ? "none" : "auto";
      }

      // 3 choreographed editorial callouts
      CALLOUTS.forEach((f, idx) => {
        const el = falaRefs.current[idx];
        if (!el) return;
        const a =
          sua(f.de, f.de + 0.025, p) * (1 - sua(f.ate - 0.02, f.ate, p));
        const d = (p - (f.de + f.ate) / 2) * -900;
        el.style.opacity = String(a);
        el.style.visibility = a < 0.01 ? "hidden" : "visible";
        el.style.setProperty("--dy", `${d}px`);
        el.style.setProperty(
          "--corte",
          `${(1 - sua(f.de, f.de + 0.03, p)) * 100}%`
        );
      });

      // 3D Golden Computer choreography (right -> left -> center -> zoom into screen)
      const troca = sua(0.555, 0.625, p);
      const centro = sua(0.73, 0.83, p);
      const zoom = sua(0.885, FIM, p);
      const fora = 1 - centro;

      const giroPC: [number, number] = [
        mix(0.2, 0, sua(0.8, 0.9, p)),
        (mix(-0.62, 0.62, troca) + Math.sin(t * 0.5) * 0.04) * fora +
          0.9 * (1 - sua(0.24, 0.46, p)) * -1,
      ];
      const pcx = vert ? 0 : asp * mix(0.37, -0.37, troca) * fora;
      const pcy = vert ? mix(0.24, 0, centro) : mix(0.1, 0, zoom);
      const pcz = mix(vert ? -0.5 : mix(-0.05, -0.45, fora), D * (1 - sh), zoom);

      if (!semGL) {
        engine.desenhar({
          uT: t,
          uZoom: zoom0,
          uWave: lin(0.03, 0.27, p),
          uPC: sua(0.17, 0.37, p),
          uGiro: p * 9 + t * 0.12,
          uPCRot: giroPC,
          uPCPos: [pcx, pcy, pcz],
          uMouse: [mouse.x * asp, mouse.y],
          uToque: mouse.vivo ? 1 : 0,
          uWall: ligado ? 1 : 0,
        });
      }

      // Lock the OS DOM container in exact 3D perspective inside the golden monitor screen!
      const osWrap = osWrapRef.current;
      if (osWrap) {
        const visivel = sua(0.33, 0.4, p);
        osWrap.style.visibility = visivel > 0 ? "visible" : "hidden";
        osWrap.style.opacity = String(visivel);

        if (p < FIM && !calmo) {
          const m = palco.offsetHeight / 2;
          osWrap.style.transform = `perspective(${D * m}px) translate3d(${pcx * m}px,${-pcy * m}px,${pcz * m}px) rotateX(${giroPC[0]}rad) rotateY(${giroPC[1]}rad) scale(${sh})`;
          const bp = lin(0.42, FIM - 0.015, p);
          const bucket = Math.round(bp * 25);
          if (bucket !== lastBootBucket) {
            lastBootBucket = bucket;
            setBootProgress(bp);
          }
        } else {
          osWrap.style.transform = "none";
          if (lastBootBucket !== 25) {
            lastBootBucket = 25;
            setBootProgress(1);
          }
        }
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.round(p * 100)}%`;
      }

      const nextLigado = p >= FIM;
      if (nextLigado !== ligado) {
        ligado = nextLigado;
        setIsPoweredOn(nextLigado);
      }
    };

    let resizeTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!semGL && !disposed) engine.medir();
      }, 120);
    });
    ro.observe(palco);

    engine
      .iniciar(canvas, { foto: "/lucas.jpg", mapa: "/lucas-mapa.png" })
      .catch((err) => {
        console.warn("WebGL2 cena indisponível:", err);
        semGL = true;
        setNoWebGL(true);
      })
      .finally(() => {
        if (disposed) return;
        setReady(true);
        t0 = ant = performance.now();
        rafId = requestAnimationFrame(quadro);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(viajeRef.current);
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("wheel", cancelFlight);
      window.removeEventListener("touchstart", cancelFlight);
      engine.destruir();
    };
  }, []);

  return (
    <section
      ref={trilhoRef}
      id="topo"
      aria-label="Experiência interativa Lucas Arruda para Arruda OS"
      className="relative h-[850vh] w-full bg-[#09090B]"
    >
      <div
        ref={palcoRef}
        className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden bg-[#09090B]"
        style={
          noWebGL
            ? {
                backgroundImage:
                  "linear-gradient(transparent 40%, #09090B), url(/lucas.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {/* Fullscreen WebGL2 Golden Scene Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            ready && !noWebGL ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* ACT 1 OVERLAY: Top nav + bottom editorial intro & golden bit decoder */}
        <section
          ref={aberturaRef}
          className="absolute inset-0 z-20 flex flex-col justify-between px-5 pt-6 pb-8 sm:px-10 sm:pt-7 sm:pb-10"
        >
          <h1 className="sr-only">
            Lucas Arruda — Arruda Labs · Sites e sistemas sob medida
          </h1>

          <header className="flex items-center justify-between gap-4">
            <a href="#topo" aria-label="Arruda Labs">
              <Logo />
            </a>

            <nav aria-label="Atalhos" className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => entrarNoSistema("projects")}
                className="hidden rounded-md px-3 py-2 text-sm font-medium text-[#FEF3C7] drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] transition hover:text-[#FBBF24] md:inline-flex"
              >
                Sistemas
              </button>
              <button
                type="button"
                onClick={() => entrarNoSistema("process")}
                className="hidden rounded-md px-3 py-2 text-sm font-medium text-[#FEF3C7] drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] transition hover:text-[#FBBF24] md:inline-flex"
              >
                Processo
              </button>
              <button
                type="button"
                onClick={() => entrarNoSistema("contact")}
                className="hidden rounded-md px-3 py-2 text-sm font-medium text-[#FEF3C7] drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] transition hover:text-[#FBBF24] md:inline-flex"
              >
                Contato
              </button>
              <button
                type="button"
                onClick={() => entrarNoSistema()}
                className="rounded-lg border border-[#F59E0B]/55 bg-[#09090B]/85 px-4 py-2 text-xs font-bold tracking-wide text-[#FBBF24] backdrop-blur-md transition hover:bg-[#F59E0B] hover:text-[#09090B] sm:text-sm"
              >
                Ir para o sistema
              </button>
            </nav>
          </header>

          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-md space-y-4">
              <p className="text-sm leading-relaxed font-medium text-[#FEF3C7]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
                Eu crio sites, catálogos e sistemas sob medida. Você conversa
                direto comigo, do primeiro rascunho ao projeto no ar.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#F59E0B] px-5 text-sm font-bold text-[#09090B] shadow-[0_8px_28px_rgba(245,158,11,0.32)] transition hover:bg-[#FBBF24]"
                >
                  Pedir orçamento
                </a>
                <button
                  type="button"
                  onClick={() => entrarNoSistema("projects")}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#F59E0B]/35 bg-[#09090B]/70 px-4 text-sm font-semibold text-[#FEF3C7] backdrop-blur-md transition hover:border-[#F59E0B] hover:bg-[#F59E0B]/15"
                >
                  Explorar projetos
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
              <span
                aria-hidden="true"
                className="font-mono-label text-2xl leading-none font-bold tracking-[0.14em] text-[#FBBF24] drop-shadow-[0_0_16px_rgba(245,158,11,0.5)] sm:text-3xl"
              >
                {bitsText}
              </span>
              <span className="text-xs font-medium tracking-wide text-[#FEF3C7]/85 sm:text-sm">
                Role para decodificar
              </span>
            </div>
          </div>
        </section>

        {/* ACT 2 & 3 CHOREOGRAPHED EDITORIAL CALLOUTS */}
        {CALLOUTS.map((f, idx) => (
          <section
            key={f.id}
            ref={(el) => {
              falaRefs.current[idx] = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className={`pointer-events-none absolute z-20 ${
              f.align === "top"
                ? "top-[7%] right-0 left-0 px-6 text-center"
                : f.align === "left"
                  ? "right-6 bottom-8 left-6 max-w-[460px] md:top-1/2 md:right-auto md:bottom-auto md:left-12 md:-translate-y-1/2"
                  : "right-6 bottom-8 left-6 max-w-[460px] md:top-1/2 md:right-12 md:bottom-auto md:left-auto md:-translate-y-1/2"
            }`}
          >
            <h2
              className={`font-extrabold tracking-[-0.03em] text-[#FEF3C7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] ${
                f.align === "top"
                  ? "text-3xl leading-tight sm:text-5xl"
                  : "text-3xl leading-[1.04] sm:text-5xl lg:text-[56px]"
              }`}
              style={{
                clipPath: "inset(0 0 var(--corte, 0%) 0)",
                transform:
                  f.align === "top"
                    ? "none"
                    : "translateY(var(--dy, 0px))",
              }}
            >
              {f.title}
            </h2>
            {f.body && (
              <p
                className="mt-4 text-sm leading-relaxed text-[#FDE68A]/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-lg"
                style={{
                  transform: "translateY(var(--dy, 0px))",
                }}
              >
                {f.body}
              </p>
            )}
          </section>
        ))}

        {/* ACT 3 -> ACT 4: 3D Perspective-Locked Monitor Screen running Arruda OS */}
        <div
          ref={osWrapRef}
          style={{
            opacity: 0,
            visibility: "hidden",
            transformOrigin: "50% 50%",
          }}
          className="absolute inset-0 z-30 overflow-hidden will-change-transform"
        >
          <ArrudaOS
            isPoweredOn={isPoweredOn}
            bootProgress={bootProgress}
            requestedApp={requestedApp}
            onScrollToTop={voltarAoTopo}
          />
        </div>

        {/* Fine golden light following cursor */}
        <div
          ref={cursorLightRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            transform: "translate3d(-200px, -200px, 0)",
          }}
          className="pointer-events-none fixed top-0 left-0 z-50 -mt-24 -ml-24 hidden h-48 w-48 items-center justify-center transition-opacity duration-300 will-change-transform md:flex"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(254, 243, 199, 0.22) 0%, rgba(245, 158, 11, 0.10) 24%, rgba(245, 158, 11, 0.02) 55%, transparent 72%)",
            }}
          />
          <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FEF3C7] shadow-[0_0_12px_3px_rgba(245,158,11,0.75)]" />
        </div>

        {/* Thin golden scroll progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 h-[2px] bg-white/5"
        >
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#B45309] via-[#F59E0B] to-[#FEF3C7]"
            style={{ width: "0%" }}
          />
        </div>
      </div>
    </section>
  );
}
