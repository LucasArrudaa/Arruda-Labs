import { MapPin, Mail, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "../../data/siteConfig";

interface AboutAppProps {
  onOpenProjects: () => void;
  onOpenContact: () => void;
}

export function AboutApp({ onOpenProjects, onOpenContact }: AboutAppProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#0C0C0F] p-4 text-[#F4F4F5] md:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#F59E0B]/40 bg-[#141418] shadow-[0_0_28px_rgba(245,158,11,0.16)]">
          <img
            src={siteConfig.owner.photo}
            alt={siteConfig.owner.name}
            className="h-full w-full object-cover object-[50%_26%]"
          />
        </div>

        <div>
          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#FBBF24] uppercase">
            <Sparkles className="h-3 w-3" />
            {siteConfig.brand.osName} · {siteConfig.brand.osVersion}
          </span>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#F4F4F5]">
            {siteConfig.owner.name}
          </h3>
          <p className="text-xs text-[#D4D4D8] md:text-sm">
            {siteConfig.owner.role}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
            <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
            {siteConfig.owner.location}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="mt-5 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <h4 className="text-sm font-bold text-[#FBBF24]">
          {siteConfig.about.heading}
        </h4>
        {siteConfig.about.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-xs leading-relaxed text-[#D4D4D8] md:text-sm"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* System specs */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-white/8 bg-[#121216] p-3">
          <p className="font-mono-label text-[10px] text-[#71717A] uppercase">
            Especialidade
          </p>
          <p className="mt-1 text-xs font-semibold text-[#F4F4F5]">
            React, TypeScript & Sistemas Web
          </p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#121216] p-3">
          <p className="font-mono-label text-[10px] text-[#71717A] uppercase">
            Atendimento
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Direto com Lucas
          </p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#121216] p-3">
          <p className="font-mono-label text-[10px] text-[#71717A] uppercase">
            E-mail direto
          </p>
          <p className="font-mono-label mt-1 truncate text-[11px] text-[#FBBF24]">
            {siteConfig.contact.email}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onOpenProjects}
          className="rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#09090B] transition hover:bg-[#FBBF24]"
        >
          Ver sistemas construídos
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#F4F4F5] transition hover:bg-white/10"
        >
          Abrir canais de contato
        </button>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <a
          href={getMailtoUrl("Olá Lucas!")}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3.5 py-2 text-xs font-semibold text-[#FBBF24] transition hover:bg-[#F59E0B]/20"
        >
          <Mail className="h-3.5 w-3.5" />
          E-mail
        </a>
      </div>
    </div>
  );
}
