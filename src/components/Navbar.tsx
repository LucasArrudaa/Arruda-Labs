import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";
import { setSmoothScrollPaused } from "../hooks/useSmoothScroll";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const navListRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = siteConfig.navLinks
        .map((link) => {
          const el = document.querySelector<HTMLElement>(link.href);
          if (!el) return null;
          return {
            href: link.href,
            top: el.offsetTop - 160,
          };
        })
        .filter(Boolean) as { href: string; top: number }[];

      let current = "";
      for (const item of offsets) {
        if (window.scrollY >= item.top) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const moveIndicatorTo = (href: string | null) => {
    if (!href || !navListRef.current || !linkRefs.current[href]) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const containerRect = navListRef.current.getBoundingClientRect();
    const linkRect = linkRefs.current[href]!.getBoundingClientRect();
    setIndicator({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  };

  useEffect(() => {
    moveIndicatorTo(activeSection || null);
    const onResize = () => moveIndicatorTo(activeSection || null);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeSection]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    setSmoothScrollPaused(menuOpen);
    return () => {
      document.body.style.overflow = "";
      setSmoothScrollPaused(false);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/95 border-b border-[#27272A] py-3.5"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-[1220px] mx-auto px-6 flex items-center justify-between gap-6">
          <a
            href="#topo"
            aria-label="Arruda Labs - Voltar ao início"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
          >
            <Logo />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-8"
          >
            <div
              ref={navListRef}
              className="relative flex items-center gap-7 py-1"
              onMouseLeave={() => moveIndicatorTo(activeSection || null)}
            >
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    ref={(el) => {
                      linkRefs.current[link.href] = el;
                    }}
                    href={link.href}
                    onMouseEnter={() => moveIndicatorTo(link.href)}
                    className={`text-[15px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#FBBF24]"
                        : "text-[#D4D4D8] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 h-[2px] rounded-full bg-[#F59E0B] transition-all duration-300 ease-out"
                style={{
                  left: `${indicator.left}px`,
                  width: `${indicator.width}px`,
                  opacity: indicator.opacity,
                }}
              />
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-shine inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-semibold ${
                scrolled
                  ? "bg-[#F59E0B] text-[#09090B] hover:bg-[#FBBF24]"
                  : "bg-[#09090B] text-[#F4F4F5] border border-[#27272A] hover:border-[#F59E0B]/60"
              }`}
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#27272A] bg-[#141418] text-[#F4F4F5] hover:border-[#F59E0B]/60 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#09090B]/98 lg:hidden transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-between h-full px-6 pt-28 pb-10">
          <nav className="flex flex-col gap-5">
            {siteConfig.navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: menuOpen ? `${idx * 55}ms` : "0ms",
                }}
                className={`text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] hover:text-[#F59E0B] transition-all duration-300 ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#27272A] pt-6">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-shine w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-4 text-base font-semibold text-[#09090B]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <p className="text-sm text-[#A1A1AA] text-center">
              {siteConfig.contact.whatsappDisplay} · {siteConfig.contact.instagramHandle}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
