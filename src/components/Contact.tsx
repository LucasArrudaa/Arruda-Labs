import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "../data/siteConfig";

export function Contact() {
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<{ name?: string; projectType?: string }>(
    {}
  );
  const [shakeKey, setShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: { name?: string; projectType?: string } = {};
    if (!name.trim()) {
      nextErrors.name = "Informe seu nome para continuarmos.";
    }
    if (!projectType) {
      nextErrors.projectType = "Escolha o tipo de projeto ou ideia.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrors({});
    setSubmitted(true);

    const lines = [
      `Olá Lucas! Meu nome é ${name.trim()}.`,
      `Tenho interesse em: ${projectType}.`,
    ];
    if (details.trim()) {
      lines.push(`Detalhes da ideia: ${details.trim()}`);
    }

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(195deg, #FBBF24 0%, #F59E0B 45%, #D97706 100%)",
      }}
    >
      {/* Subtle geometric A watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute -right-12 -bottom-16 w-[420px] h-[420px] opacity-[0.09] text-[#09090B]"
      >
        <path
          d="M200 30L365 370H295L260 296H140L105 370H35L200 30ZM200 135L168 205H232L200 135Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative z-10 max-w-[1220px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 reveal">
            <h2 className="text-[40px] sm:text-[54px] lg:text-[64px] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#09090B] text-balance">
              {siteConfig.contact.heading}
            </h2>

            <p className="mt-5 text-[18px] sm:text-[20px] leading-[1.55] text-[#09090B]/80 max-w-[480px] font-medium">
              {siteConfig.contact.subtitle}
            </p>

            <div className="mt-9">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-3 rounded-xl bg-[#09090B] px-7 py-4 text-[16px] font-bold text-[#F4F4F5] hover:bg-[#18181B] shadow-[0_16px_38px_-10px_rgba(9,9,11,0.5)]"
              >
                <MessageCircle className="w-5 h-5 text-[#F59E0B]" />
                <span>{siteConfig.contact.directCta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#FBBF24]" />
              </a>
            </div>
          </div>

          {/* Right column: Dark obsidian lead form */}
          <div className="lg:col-span-6 reveal">
            <form
              key={shakeKey}
              onSubmit={handleSubmit}
              noValidate
              className={`rounded-3xl bg-[#09090B] p-7 sm:p-9 border border-[#27272A] shadow-[0_28px_60px_-14px_rgba(9,9,11,0.55)] ${
                shakeKey > 0 && Object.keys(errors).length > 0
                  ? "animate-shake"
                  : ""
              }`}
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-[14px] font-semibold text-[#F4F4F5] mb-2"
                  >
                    Seu nome
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Como posso te chamar?"
                    className={`w-full rounded-xl bg-[#141418] px-4 py-3.5 text-[15px] text-[#F4F4F5] placeholder-[#71717A] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60 ${
                      errors.name
                        ? "border-[#FF8A7A]"
                        : "border-[#2E2E35] focus:border-[#F59E0B]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[13px] text-[#FFB4A8]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-type"
                    className="block text-[14px] font-semibold text-[#F4F4F5] mb-2"
                  >
                    O que você precisa?
                  </label>
                  <select
                    id="lead-type"
                    value={projectType}
                    onChange={(e) => {
                      setProjectType(e.target.value);
                      if (errors.projectType)
                        setErrors((p) => ({ ...p, projectType: undefined }));
                    }}
                    className={`w-full rounded-xl bg-[#141418] px-4 py-3.5 text-[15px] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60 ${
                      projectType ? "text-[#F4F4F5]" : "text-[#71717A]"
                    } ${
                      errors.projectType
                        ? "border-[#FF8A7A]"
                        : "border-[#2E2E35] focus:border-[#F59E0B]"
                    }`}
                  >
                    <option value="" disabled>
                      Selecione uma opção
                    </option>
                    {siteConfig.contact.projectTypes.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#141418] text-[#F4F4F5]"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-[13px] text-[#FFB4A8]">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-details"
                    className="block text-[14px] font-semibold text-[#F4F4F5] mb-2"
                  >
                    Conte um pouco{" "}
                    <span className="font-normal text-[#71717A]">(opcional)</span>
                  </label>
                  <textarea
                    id="lead-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ex: Preciso de um sistema para controlar pedidos e clientes da minha loja..."
                    className="w-full rounded-xl bg-[#141418] px-4 py-3.5 text-[15px] text-[#F4F4F5] placeholder-[#71717A] border border-[#2E2E35] transition-colors focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/60 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shine w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F59E0B] px-6 py-4 text-[16px] font-bold text-[#09090B] hover:bg-[#FBBF24] cursor-pointer"
                >
                  <span>Continuar no WhatsApp</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>

                {submitted && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-[#F59E0B]/12 border border-[#F59E0B]/30 px-4 py-3 text-[14px] text-[#FEF3C7]">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>
                      Mensagem pronta! Abrindo conversa no WhatsApp com Lucas.
                    </span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
