interface LogoMarkProps {
  size?: number;
  withFrame?: boolean;
  className?: string;
}

export function LogoMark({
  size = 30,
  withFrame = true,
  className = "",
}: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={withFrame ? "0 0 36 36" : "4 4 28 28"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {withFrame && (
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill="#141418"
          stroke="#27272A"
          strokeWidth="1.5"
        />
      )}
      <path
        d="M18 7.5L28 28H23.4L21.3 23.4H14.7L12.6 28H8L18 7.5ZM18 14.3L16.2 18.8H19.8L18 14.3Z"
        fill="#F4F4F5"
      />
      <rect x="14.5" y="21" width="7" height="2.8" rx="1.2" fill="#F59E0B" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark size={30} withFrame />
      <span className="flex items-baseline gap-1.5 tracking-[-0.03em]">
        <span className="text-[19px] font-extrabold text-[#F4F4F5]">
          ARRUDA
        </span>
        <span className="font-mono-label text-[11px] font-semibold tracking-[0.18em] text-[#A1A1AA]">
          LABS
        </span>
      </span>
    </span>
  );
}
