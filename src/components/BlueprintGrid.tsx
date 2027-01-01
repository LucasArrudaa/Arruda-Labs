import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function BlueprintGrid() {
  const rootRef = useRef<HTMLDivElement>(null);
  const gridLayerRef = useRef<HTMLDivElement>(null);
  const railLeftRef = useRef<HTMLDivElement>(null);
  const railRightRef = useRef<HTMLDivElement>(null);
  const railCenterRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      if (gridLayerRef.current) gridLayerRef.current.style.opacity = "1";
      [railLeftRef.current, railRightRef.current, railCenterRef.current].forEach(
        (el) => {
          if (el) el.style.transform = "scaleY(1)";
        }
      );
      return;
    }

    const heroEl = document.getElementById("topo");
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl || document.body,
          start: "30% top",
          end: heroEl ? "bottom top" : "+=600",
          scrub: 0.4,
        },
      });

      if (gridLayerRef.current) {
        tl.fromTo(
          gridLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: "none", duration: 1 },
          0
        );
      }

      const rails = [
        railLeftRef.current,
        railRightRef.current,
        railCenterRef.current,
      ].filter(Boolean);

      if (rails.length) {
        tl.fromTo(
          rails,
          { scaleY: 0, transformOrigin: "top center" },
          { scaleY: 1, stagger: 0.08, ease: "none", duration: 0.9 },
          0.05
        );
      }

      if (svgRef.current) {
        const strokes = svgRef.current.querySelectorAll<SVGGeometryElement>(
          "[data-grid-stroke]"
        );
        strokes.forEach((stroke, idx) => {
          const len =
            typeof stroke.getTotalLength === "function"
              ? stroke.getTotalLength()
              : 1400;
          gsap.set(stroke, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          tl.to(
            stroke,
            {
              strokeDashoffset: 0,
              ease: "none",
              duration: 0.85,
            },
            0.1 + idx * 0.06
          );
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle 1px blueprint coordinate grid */}
      <div
        ref={gridLayerRef}
        className="absolute inset-0 opacity-0 blueprint-grid-pattern"
      />

      {/* Vertical 1px architectural guide rails aligned to max-w-[1220px] container */}
      <div className="relative h-full max-w-[1220px] mx-auto px-6">
        <div
          ref={railLeftRef}
          className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent origin-top scale-y-0"
        />
        <div
          ref={railCenterRef}
          className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/[0.035] to-transparent origin-top scale-y-0"
        />
        <div
          ref={railRightRef}
          className="absolute top-0 bottom-0 right-6 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent origin-top scale-y-0"
        />
      </div>

      {/* SVG blueprint horizontal registration rules & corner crosshairs */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <line
          data-grid-stroke
          x1="0"
          y1="88"
          x2="1440"
          y2="88"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          data-grid-stroke
          x1="0"
          y1="820"
          x2="1440"
          y2="820"
          stroke="rgba(245,158,11,0.07)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Subtle technical corner ticks */}
        <path
          data-grid-stroke
          d="M 48 112 L 48 88 L 72 88"
          stroke="rgba(245,158,11,0.22)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          data-grid-stroke
          d="M 1392 112 L 1392 88 L 1368 88"
          stroke="rgba(245,158,11,0.22)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
