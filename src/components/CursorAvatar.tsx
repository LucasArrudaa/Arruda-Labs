import { useEffect, useRef, useState } from "react";

export function CursorAvatar() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<SVGGElement>(null);

  const target = useRef({ rx: 0, ry: 0, fx: 0, fy: 0 });
  const current = useRef({ rx: 0, ry: 0, fx: 0, fy: 0 });
  const rafRef = useRef<number | null>(null);

  const [active, setActive] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [popping, setPopping] = useState(false);

  // Smooth RAF interpolation so the geometric head & eyes track the cursor at 60/120fps
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const tick = () => {
      const c = current.current;
      const t = target.current;

      c.rx += (t.rx - c.rx) * 0.16;
      c.ry += (t.ry - c.ry) * 0.16;
      c.fx += (t.fx - c.fx) * 0.2;
      c.fy += (t.fy - c.fy) * 0.2;

      if (headRef.current) {
        headRef.current.style.transform = `perspective(260px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
      }
      if (faceRef.current) {
        faceRef.current.style.transform = `translate3d(${c.fx.toFixed(2)}px, ${c.fy.toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(t.rx - c.rx) < 0.05 &&
        Math.abs(t.ry - c.ry) < 0.05 &&
        Math.abs(t.fx - c.fx) < 0.03 &&
        Math.abs(t.fy - c.fy) < 0.03;

      if (!settled) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const ensureLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 260);
      const nx = (dx / dist) * strength;
      const ny = (dy / dist) * strength;

      target.current = {
        rx: -ny * 24,
        ry: nx * 24,
        fx: nx * 4.2,
        fy: ny * 3.8,
      };
      ensureLoop();
    };

    const handlePointerLeave = () => {
      target.current = { rx: 0, ry: 0, fx: 0, fy: 0 };
      ensureLoop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Subtle natural blink every few seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 4600);
    return () => window.clearInterval(interval);
  }, []);

  const handleClick = () => {
    setActive((prev) => !prev);
    setPopping(true);
    window.setTimeout(() => setPopping(false), 260);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        aria-label={
          active
            ? "Avatar interativo ativado — clique para alternar"
            : "Avatar interativo — clique para iluminar"
        }
        className={`group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border backdrop-blur-md transition-all duration-300 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${
          active
            ? "bg-[#F59E0B] border-[#FBBF24] text-[#09090B] shadow-[0_0_30px_rgba(245,158,11,0.55),0_12px_28px_rgba(0,0,0,0.5)]"
            : "bg-[#111116]/90 border-white/15 text-[#F4F4F5] hover:border-[#F59E0B]/60 hover:shadow-[0_0_24px_rgba(245,158,11,0.22),0_12px_28px_rgba(0,0,0,0.55)] shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
        } ${popping ? "scale-90" : "hover:scale-105"}`}
      >
        {/* Subtle outer pulse ring when lit in the site's amber color */}
        {active && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#F59E0B]/45 animate-ping opacity-40"
            style={{ animationDuration: "2.4s" }}
          />
        )}

        {/* Rotating geometric line-art head */}
        <div
          ref={headRef}
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-full"
          >
            {/* Minimalist geometric crown / signal dot */}
            <line
              x1="24"
              y1="6.5"
              x2="24"
              y2="10.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle
              cx="24"
              cy="5"
              r="1.6"
              fill={active ? "#09090B" : "#F59E0B"}
              className="transition-colors duration-300"
            />

            {/* Geometric minimalist head outline */}
            <rect
              x="10.5"
              y="11"
              width="27"
              height="26"
              rx="11"
              stroke="currentColor"
              strokeWidth="1.85"
            />

            {/* Minimalist side geometric nodes */}
            <line
              x1="7.5"
              y1="21.5"
              x2="7.5"
              y2="26.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              opacity="0.7"
            />
            <line
              x1="40.5"
              y1="21.5"
              x2="40.5"
              y2="26.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Inner facial features with extra cursor parallax */}
            <g ref={faceRef} className="will-change-transform">
              {/* Eyes: happy arcs when active, crisp geometric lines when idle */}
              {active ? (
                <>
                  <path
                    d="M17.2 22.8C17.8 21.1 19.8 21.1 20.4 22.8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27.6 22.8C28.2 21.1 30.2 21.1 30.8 22.8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <line
                    x1="18.8"
                    y1={blinking ? "22.3" : "20.2"}
                    x2="18.8"
                    y2={blinking ? "22.5" : "24.2"}
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <line
                    x1="29.2"
                    y1={blinking ? "22.3" : "20.2"}
                    x2="29.2"
                    y2={blinking ? "22.5" : "24.2"}
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Minimalist geometric smile */}
              <path
                d={
                  active
                    ? "M19.2 28.6C20.8 31.4 27.2 31.4 28.8 28.6"
                    : "M20.5 29.3C22 30.6 26 30.6 27.5 29.3"
                }
                stroke={active ? "#09090B" : "#F59E0B"}
                strokeWidth="1.85"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
}
