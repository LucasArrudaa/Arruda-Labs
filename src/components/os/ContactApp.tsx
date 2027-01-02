import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  getMailtoUrl,
  getWhatsAppUrl,
  siteConfig,
} from "../../data/siteConfig";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ContactAppProps {
  prefillProject?: string;
}

export function ContactApp({ prefillProject }: ContactAppProps) {
  const { contact } = siteConfig;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState(contact.projectTypes[1]);
  const [message, setMessage] = useState(
    prefillProject
      ? `Olá Lucas! Vi o projeto ${prefillProject} no Arruda OS e gostaria de conversar sobre um sistema parecido.`
      : ""
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const buildComposedText = () => {
    const intro = name.trim()
      ? `Olá Lucas! Meu nome é ${name.trim()}.`
      : "Olá Lucas!";
    const details = message.trim()
      ? `\n\nDetalhes: ${message.trim()}`
      : "";
    return `${intro} Tenho interesse em: ${projectType}.${details}`;
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(getWhatsAppUrl(buildComposedText()), "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = () => {
    const subject = `Novo projeto — ${projectType}`;
    window.location.href = getMailtoUrl(subject, buildComposedText());
  };

  return (
    <div className="h-full overflow-y-auto bg-[#0C0C0F] p-4 text-[#F4F4F5] md:p-6">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#F59E0B] uppercase">
          Canais diretos · Sem intermediários
        </p>
        <h3 className="mt-1 text-xl font-bold tracking-tight md:text-2xl">
          {contact.heading}
        </h3>
        <p className="mt-1 text-xs text-[#A1A1AA] md:text-sm">
          Escolha o canal que preferir ou monte sua mensagem abaixo.
        </p>
      </div>

      {/* Direct communication channels */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {/* WhatsApp */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-3.5 transition hover:border-emerald-400/50 hover:bg-emerald-500/[0.12]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#F4F4F5]">WhatsApp</p>
              <p className="font-mono-label text-xs text-emerald-300">
                {contact.whatsappDisplay}
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-emerald-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Email with copy */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#F59E0B]/25 bg-[#F59E0B]/[0.07] p-3.5">
          <a
            href={getMailtoUrl("Contato via Arruda OS")}
            className="flex min-w-0 items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#FBBF24]">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#F4F4F5]">E-mail</p>
              <p className="font-mono-label text-[11px] break-all text-[#FBBF24]">
                {contact.email}
              </p>
            </div>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Copiar e-mail"
            aria-label="Copiar e-mail"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#E4E4E7] transition hover:border-[#F59E0B]/40 hover:bg-white/10"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Instagram */}
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.06]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#F4F4F5]">
              <InstagramIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#F4F4F5]">Instagram</p>
              <p className="font-mono-label text-xs text-[#A1A1AA]">
                {contact.instagramHandle}
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition group-hover:text-[#F4F4F5]" />
        </a>

        {/* GitHub */}
        <a
          href={contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.06]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#F4F4F5]">
              <GithubIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#F4F4F5]">GitHub</p>
              <p className="font-mono-label text-xs text-[#A1A1AA]">
                github.com/{contact.githubHandle}
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition group-hover:text-[#F4F4F5]" />
        </a>
      </div>

      {/* Quick message composer */}
      <form
        onSubmit={handleWhatsAppSubmit}
        className="mt-5 rounded-xl border border-white/10 bg-[#121216] p-4"
      >
        <p className="font-mono-label text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
          Mensagem rápida
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="os-contact-name"
              className="mb-1 block text-xs font-medium text-[#D4D4D8]"
            >
              Seu nome
            </label>
            <input
              id="os-contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full rounded-lg border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-[#F4F4F5] placeholder-[#52525B] outline-none focus:border-[#F59E0B]/60"
            />
          </div>

          <div>
            <label
              htmlFor="os-contact-type"
              className="mb-1 block text-xs font-medium text-[#D4D4D8]"
            >
              O que você precisa?
            </label>
            <select
              id="os-contact-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-[#F4F4F5] outline-none focus:border-[#F59E0B]/60"
            >
              {contact.projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3">
          <label
            htmlFor="os-contact-msg"
            className="mb-1 block text-xs font-medium text-[#D4D4D8]"
          >
            Conte um pouco sobre sua ideia
          </label>
          <textarea
            id="os-contact-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Descreva o sistema, site ou problema que quer resolver..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-[#F4F4F5] placeholder-[#52525B] outline-none focus:border-[#F59E0B]/60"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#09090B] transition hover:bg-[#FBBF24]"
          >
            <Send className="h-3.5 w-3.5" />
            Enviar no WhatsApp
          </button>
          <button
            type="button"
            onClick={handleEmailSubmit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#F4F4F5] transition hover:bg-white/10"
          >
            <Mail className="h-3.5 w-3.5" />
            Abrir no E-mail
          </button>
        </div>
      </form>
    </div>
  );
}
