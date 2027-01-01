import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        el.classList.add("is-visible");
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      document
        .querySelectorAll<HTMLElement>("[data-blueprint-line]")
        .forEach((el) => {
          el.style.transform = "scaleX(1)";
        });
      document
        .querySelectorAll<SVGGeometryElement>("[data-blueprint-stroke]")
        .forEach((el) => {
          el.style.strokeDashoffset = "0";
        });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Blueprint 1px horizontal rules (scaleX)
      gsap.utils
        .toArray<HTMLElement>("[data-blueprint-line]")
        .forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: line,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

      // 2. Blueprint SVG stroke-dashoffset lines & crosshairs
      gsap.utils
        .toArray<SVGGeometryElement>("[data-blueprint-stroke]")
        .forEach((path) => {
          const length =
            typeof path.getTotalLength === "function"
              ? path.getTotalLength()
              : 120;
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: "power2.out",
            scrollTrigger: {
              trigger: path.closest("section") || path,
              start: "top 86%",
              once: true,
            },
          });
        });

      // 3. Staggered reveal groups (e.g. cards inside Services, Projects, Process, About)
      gsap.utils
        .toArray<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(".reveal-item");
          if (!items.length) return;

          gsap.fromTo(
            items,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.11,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: group,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

      // 4. Individual section headings / standalone .reveal blocks
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.82,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);
}
