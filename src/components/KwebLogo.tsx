interface KwebLogoProps {
  className?: string;
  markSize?: number;
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

export function KwebLogo({
  className = '',
  markSize = 28,
  showWordmark = true,
  wordmarkClassName = 'text-xl',
}: KwebLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal obsidian rounded square frame */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#121216"
          stroke="rgba(245,245,247,0.14)"
          strokeWidth="1.5"
        />
        {/* Crisp vertical stem of the K */}
        <path
          d="M11 9.5H15V26.5H11V9.5Z"
          fill="#F5F5F7"
        />
        {/* Upper angled wing — electric green growth/arrow accent */}
        <path
          d="M16.2 18L23.4 9.5H27.8L20.1 18.6L16.2 18Z"
          fill="#3BFF7A"
        />
        {/* Lower angled leg */}
        <path
          d="M16.2 18L20.5 17.6L27.8 26.5H23.1L16.2 18Z"
          fill="#F5F5F7"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-[-0.03em] text-[#F5F5F7] leading-none ${wordmarkClassName}`}
        >
          Kweb<span className="text-[#3BFF7A]">.</span>
        </span>
      )}
    </span>
  );
}
