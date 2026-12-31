import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#09090B] border-t border-[#27272A] py-12">
      <div className="max-w-[1220px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a href="#topo" aria-label="Voltar ao topo">
            <Logo />
          </a>
          <p className="mt-3 text-[14px] text-[#8E8E98] max-w-[360px]">
            {siteConfig.brand.tagline}
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-2.5 text-[14px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#D4D4D8]">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FBBF24] transition-colors font-medium"
            >
              {siteConfig.contact.whatsappDisplay}
            </a>
            <span className="text-[#3F3F46]">·</span>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FBBF24] transition-colors font-medium"
            >
              {siteConfig.contact.instagramHandle}
            </a>
            <span className="text-[#3F3F46]">·</span>
            <span className="text-[#A1A1AA]">
              {siteConfig.owner.shortLocation}
            </span>
          </div>

          <p className="text-[13px] text-[#71717A]">
            © {siteConfig.brand.year} {siteConfig.brand.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
