import { useCallback, useEffect, useRef, useState } from "react";
import { Rotate3d, RotateCcw } from "lucide-react";
import { LogoMark } from "./Logo";

const DEPTH_SLICES = [-6, -4, -2, 0, 2, 4, 6];

export function InteractiveCard3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const backGlareRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  const rotation = useRef({ x: 4, y: -8 });
  const velocity = useRef({ x: 0, y: 0 });
  const target = useRef<{ x: number; y: number } | null>(null);
  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const [draggingUI, setDraggingUI] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const renderFrame = useCallback(() => {
    const { x, y } = rotation.current;

    if (cardRef.current) {
      cardRef.current.style.transform = `rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`;
    }

    // Dynamic specular highlight based on current 3D orientation
    const angle = 125 + y * 1.4 - x * 1.1;
    const glareOpacity = Math.min(
      0.32,
      Math.max(0.06, (Math.abs(Math.sin((y * Math.PI) / 180)) + Math.abs(Math.sin((x * Math.PI) / 180))) * 0.24)
    );
    const glareGradient = `linear-gradient(${angle.toFixed(1)}deg, rgba(255,255,255,0) 28%, rgba(255,255,255,${glareOpacity.toFixed(3)}) 50%, rgba(245,158,11,${(glareOpacity * 0.35).toFixed(3)}) 60%, rgba(255,255,255,0) 76%)`;

    if (glareRef.current) {
      glareRef.current.style.background = glareGradient;
    }
    if (backGlareRef.current) {
      backGlareRef.current.style.background = glareGradient;
    }

    if (shadowRef.current) {
      const shiftX = Math.sin((y * Math.PI) / 180) * -22;
      const scaleX = 0.72 + Math.abs(Math.cos((y * Math.PI) / 180)) * 0.28;
      shadowRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) scaleX(${scaleX.toFixed(3)})`;
    }
  }, []);

  const stepPhysics = useCallback(
    function tick() {
      let keepRunning = false;

      if (!isDragging.current) {
        if (target.current) {
          const dx = target.current.x - rotation.current.x;
          const dy = target.current.y - rotation.current.y;

          if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
            rotation.current.x = target.current.x;
            rotation.current.y = target.current.y;
            target.current = null;
          } else {
            rotation.current.x += dx * 0.11;
            rotation.current.y += dy * 0.11;
            keepRunning = true;
          }
        } else if (
          Math.abs(velocity.current.x) > 0.03 ||
          Math.abs(velocity.current.y) > 0.03
        ) {
          rotation.current.x += velocity.current.x;
          rotation.current.y += velocity.current.y;
          velocity.current.x *= 0.93;
          velocity.current.y *= 0.93;
          keepRunning = true;
        } else {
          velocity.current.x = 0;
          velocity.current.y = 0;
        }
      }

      renderFrame();

      if (keepRunning) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    },
    [renderFrame]
  );

  const ensureLoop = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepPhysics);
    }
  }, [stepPhysics]);

  useEffect(() => {
    renderFrame();
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [renderFrame]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDragging.current = true;
    target.current = null;
    velocity.current = { x: 0, y: 0 };
    lastPointer.current = { x: e.clientX, y: e.clientY };
    setDraggingUI(true);
    setHasInteracted(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) {
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      lastPointer.current = { x: e.clientX, y: e.clientY };

      const sensitivity = 0.55;
      const deltaY = dx * sensitivity;
      const deltaX = -dy * sensitivity;

      rotation.current.y += deltaY;
      rotation.current.x += deltaX;
      velocity.current = { x: deltaX * 0.85, y: deltaY * 0.85 };

      renderFrame();
      return;
    }

    // Subtle hover parallax before the user starts manually spinning
    if (e.pointerType === "mouse" && !hasInteracted && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.current = {
        x: -ny * 18,
        y: nx * 22,
      };
      ensureLoop();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDragging.current = false;
    setDraggingUI(false);
    ensureLoop();
  };

  const handleMouseLeave = () => {
    if (!isDragging.current && !hasInteracted) {
      target.current = { x: 4, y: -8 };
      ensureLoop();
    }
  };

  const handleReset = () => {
    velocity.current = { x: 0, y: 0 };
    // Normalize to closest equivalent of (4, -8) so reset doesn't unwind 10 spins
    const nearestTurnY = Math.round(rotation.current.y / 360) * 360;
    const nearestTurnX = Math.round(rotation.current.x / 360) * 360;
    target.current = { x: nearestTurnX + 4, y: nearestTurnY - 8 };
    setHasInteracted(false);
    ensureLoop();
  };

  const handleSpin360 = () => {
    velocity.current = { x: 0, y: 0 };
    setHasInteracted(true);
    target.current = {
      x: Math.round(rotation.current.x / 360) * 360 + 4,
      y: rotation.current.y + 360,
    };
    ensureLoop();
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* 3D Interactive Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={handleMouseLeave}
        onDoubleClick={handleReset}
        role="img"
        aria-label="Ilustração interativa em 3D Arruda Labs — arraste para girar em todas as direções"
        style={{ perspective: "1400px", touchAction: "none" }}
        className={`relative w-full py-6 sm:py-8 flex items-center justify-center select-none ${
          draggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Ambient spotlight behind the 3D slab */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 inset-y-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.22)_0%,rgba(245,158,11,0.05)_48%,transparent_72%)] blur-2xl"
        />

        {/* 3D Rotatable Slab */}
        <div
          ref={cardRef}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full aspect-[16/9] will-change-transform"
        >
          {/* Extruded metallic thickness layers so every edge & corner is solid in 3D */}
          {DEPTH_SLICES.map((z) => (
            <div
              key={z}
              aria-hidden="true"
              style={{ transform: `translateZ(${z}px)` }}
              className={`pointer-events-none absolute inset-0 rounded-2xl border ${
                z === 0
                  ? "bg-[#1A1A20] border-[#F59E0B]/45"
                  : "bg-[#131318] border-[#2C2C34]"
              }`}
            />
          ))}

          {/* Front Face — Crisp full-resolution artwork */}
          <div
            style={{
              transform: "translateZ(8px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="absolute inset-0 rounded-2xl overflow-hidden bg-[#09090B] border border-white/15 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)]"
          >
            <img
              src="/arruda-card.jpg"
              alt="Hello my name is Arruda — Senior Product Designer"
              draggable={false}
              decoding="sync"
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen"
            />
          </div>

          {/* Back Face — Signature Arruda Labs Studio Backplate */}
          <div
            style={{
              transform: "rotateY(180deg) translateZ(8px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="absolute inset-0 rounded-2xl overflow-hidden bg-[#0B0B0F] border border-[#F59E0B]/35 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] flex flex-col justify-between p-5 sm:p-7"
          >
            {/* Subtle radial glow & dot grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 45%, rgba(245,158,11,0.18) 0%, transparent 62%), radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 18px 18px",
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-label tracking-[0.16em] text-[#A1A1AA]">
              <span>ARRUDA LABS STUDIO</span>
              <span className="text-[#FBBF24]">EDITION #001</span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
              <div className="p-3 sm:p-4 rounded-2xl bg-[#14141A]/90 border border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.6)]">
                <LogoMark size={40} withFrame={false} />
              </div>
              <p className="mt-3 sm:mt-4 text-[18px] sm:text-[22px] font-extrabold tracking-[-0.03em] text-[#F4F4F5]">
                ARRUDA <span className="text-[#F59E0B]">LABS</span>
              </p>
              <p className="mt-1 font-mono-label text-[10px] sm:text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                Design · Código · Produto
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-label text-[#71717A] border-t border-white/10 pt-3">
              <span>CAMPINA GRANDE, PB</span>
              <span className="text-[#D4D4D8]">ARRUDALABS.DEV</span>
            </div>

            <div
              ref={backGlareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen"
            />
          </div>
        </div>
      </div>

      {/* Dynamic grounded shadow */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="w-[78%] h-5 -mt-2 rounded-full bg-black/75 blur-xl transition-opacity duration-300"
      />

      {/* Interactive controls bar */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-[12px]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#141418]/90 px-3.5 py-1.5 text-[#A1A1AA]">
          <Rotate3d className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Arraste para girar em 360°</span>
        </span>

        <button
          type="button"
          onClick={handleSpin360}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3.5 py-1.5 font-medium text-[#FBBF24] hover:bg-[#F59E0B]/20 transition-colors cursor-pointer"
        >
          <Rotate3d className="w-3.5 h-3.5" />
          <span>Girar 360°</span>
        </button>

        {hasInteracted && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#141418]/90 px-3.5 py-1.5 font-medium text-[#D4D4D8] hover:border-white/25 hover:text-[#F4F4F5] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Resetar</span>
          </button>
        )}
      </div>
    </div>
  );
}
