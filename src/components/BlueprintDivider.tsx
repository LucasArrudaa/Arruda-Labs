interface BlueprintDividerProps {
  index: string;
  label: string;
}

export function BlueprintDivider({ index, label }: BlueprintDividerProps) {
  return (
    <div className="relative mb-10 flex items-center gap-4">
      {/* Animated SVG crosshair */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-[#F59E0B]/70"
      >
        <path
          data-blueprint-stroke
          d="M8 1V15M1 8H15"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
      </svg>

      {/* Monospace blueprint tag */}
      <span className="font-mono-label text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#A1A1AA] shrink-0">
        <span className="text-[#F59E0B]">[</span> {index}{" "}
        <span className="text-[#52525B]">//</span>{" "}
        <span className="text-[#E4E4E7]">{label}</span>{" "}
        <span className="text-[#F59E0B]">]</span>
      </span>

      {/* 1px horizontal blueprint line drawn via scaleX */}
      <div
        data-blueprint-line
        aria-hidden="true"
        className="h-px flex-1 bg-gradient-to-r from-[#F59E0B]/45 via-[#27272A] to-transparent origin-left"
      />

      {/* Right end tick */}
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        className="hidden sm:block shrink-0 text-[#52525B]"
      >
        <path
          data-blueprint-stroke
          d="M1 1H11V11"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
