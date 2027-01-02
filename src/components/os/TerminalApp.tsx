import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "../../data/siteConfig";
import type { OsAppId } from "./osTypes";

interface TerminalLine {
  type: "input" | "output" | "accent";
  text: string;
}

interface TerminalAppProps {
  onOpenApp: (appId: OsAppId, projectId?: string) => void;
}

const INITIAL_LINES: TerminalLine[] = [
  { type: "accent", text: "Arruda OS [Versão 2.0 Gold] — Terminal Interativo" },
  {
    type: "output",
    text: 'Digite "ajuda" para ver os comandos (ex: jogar, projetos, bits lucas, contato).',
  },
];

export function TerminalApp({ onOpenApp }: TerminalAppProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const [firstWord = "", ...rest] = trimmed.split(/\s+/);
    const cmd = firstWord.toLowerCase();
    const arg = rest.join(" ");
    const next: TerminalLine[] = [...lines, { type: "input", text: raw }];

    if (!cmd) {
      setLines(next);
      return;
    }

    if (cmd === "clear" || cmd === "cls" || cmd === "limpar") {
      setLines([]);
      return;
    }

    if (cmd === "help" || cmd === "ajuda") {
      next.push(
        { type: "accent", text: "Comandos disponíveis:" },
        { type: "output", text: "  jogar          — Abre o mini-game Caça-bits (cobrinha dourada)" },
        { type: "output", text: "  bits <texto>   — Converte texto em binário (ex: bits lucas)" },
        { type: "output", text: "  projetos       — Lista e abre os sistemas desenvolvidos" },
        { type: "output", text: "  mstore         — Inspeciona o sistema M.store" },
        { type: "output", text: "  planilha       — Inspeciona o sistema Planilha Arruda" },
        { type: "output", text: "  air            — Inspeciona o projeto Air Strings" },
        { type: "output", text: "  contato        — Exibe WhatsApp, e-mail, Instagram e GitHub" },
        { type: "output", text: "  sobre          — Abre o perfil de Lucas Arruda" },
        { type: "output", text: "  sudo contratar — Atalho especial de orçamento" },
        { type: "output", text: "  limpar         — Limpa o terminal" }
      );
    } else if (
      cmd === "jogar" ||
      cmd === "game" ||
      cmd === "snake" ||
      cmd === "caca-bits" ||
      (cmd === "bits" && !arg)
    ) {
      next.push({
        type: "accent",
        text: "Iniciando Caça-bits... Coma 8 bits dourados para decodificar cada letra de ARRUDA LABS!",
      });
      onOpenApp("bits");
    } else if (cmd === "bits" && arg) {
      const bin = [...new TextEncoder().encode(arg.slice(0, 64))]
        .map((b) => b.toString(2).padStart(8, "0"))
        .join(" ");
      next.push({ type: "accent", text: bin });
    } else if (cmd === "projetos" || cmd === "ls") {
      siteConfig.projects.items.forEach((p) => {
        next.push({
          type: "output",
          text: `  • ${p.name} [${p.category}] -> https://${p.displayUrl}`,
        });
      });
      next.push({ type: "accent", text: "Abrindo janela Meus Sistemas..." });
      onOpenApp("projects");
    } else if (cmd === "mstore") {
      next.push({ type: "accent", text: "Abrindo detalhes da M.store..." });
      onOpenApp("projects", "mstore");
    } else if (cmd === "planilha") {
      next.push({ type: "accent", text: "Abrindo detalhes da Planilha Arruda..." });
      onOpenApp("projects", "planilha-arruda");
    } else if (cmd === "air" || cmd === "air-strings") {
      next.push({ type: "accent", text: "Abrindo detalhes do Air Strings..." });
      onOpenApp("projects", "air-strings");
    } else if (cmd === "contato" || cmd === "email" || cmd === "whatsapp") {
      next.push(
        { type: "accent", text: "Canais diretos de Lucas Arruda:" },
        { type: "output", text: `  WhatsApp : ${siteConfig.contact.whatsappDisplay}` },
        { type: "output", text: `  E-mail   : ${siteConfig.contact.email}` },
        { type: "output", text: `  Instagram: ${siteConfig.contact.instagramHandle}` },
        { type: "output", text: `  GitHub   : ${siteConfig.contact.githubUrl}` }
      );
      onOpenApp("contact");
    } else if (cmd === "sobre" || cmd === "quem" || cmd === "whoami") {
      next.push({
        type: "output",
        text: `${siteConfig.owner.name} — ${siteConfig.owner.role} (${siteConfig.owner.location})`,
      });
      onOpenApp("about");
    } else if (cmd === "sudo") {
      if (/contratar/i.test(arg)) {
        next.push({
          type: "accent",
          text: "Permissão concedida. Abrindo Contato & Orçamento...",
        });
        onOpenApp("contact");
      } else {
        next.push({
          type: "output",
          text: "Aqui o sudo só serve para uma coisa: sudo contratar lucas",
        });
      }
    } else {
      next.push({
        type: "output",
        text: `Comando não reconhecido: "${raw}". Digite "ajuda" para ver os comandos.`,
      });
    }

    setLines(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="font-mono-label flex h-full flex-col bg-[#08080A] p-4 text-xs text-[#E4E4E7]">
      <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {lines.map((line, i) => (
          <div key={i} className="leading-relaxed whitespace-pre-wrap break-words">
            {line.type === "input" ? (
              <span>
                <span className="text-[#F59E0B]">lucas@arruda-os</span>
                <span className="text-[#71717A]">:~$ </span>
                <span className="text-[#F4F4F5]">{line.text}</span>
              </span>
            ) : line.type === "accent" ? (
              <span className="text-[#FBBF24]">{line.text}</span>
            ) : (
              <span className="text-[#A1A1AA]">{line.text}</span>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5"
      >
        <span className="shrink-0 text-[#F59E0B]">lucas@arruda-os:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ajuda, jogar, projetos, contato..."
          aria-label="Comando do terminal"
          className="w-full bg-transparent text-[#F4F4F5] placeholder-[#52525B] outline-none"
        />
      </form>
    </div>
  );
}
