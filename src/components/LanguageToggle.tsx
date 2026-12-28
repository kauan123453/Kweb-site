import type { Lang } from '../data/translations';

interface LanguageToggleProps {
  lang: Lang;
  onChange: (lang: Lang) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
}

export function LanguageToggle({
  lang,
  onChange,
  ariaLabel,
  size = 'sm',
}: LanguageToggleProps) {
  const pad = size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs';

  return (
    <div
      className="inline-flex items-center rounded-md bg-white/[0.04] border border-white/10 p-0.5 shrink-0"
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => onChange('pt')}
        aria-pressed={lang === 'pt'}
        className={`${pad} font-medium rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] ${
          lang === 'pt'
            ? 'bg-[#3BFF7A] text-[#06130A]'
            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
        }`}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`${pad} font-medium rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] ${
          lang === 'en'
            ? 'bg-[#3BFF7A] text-[#06130A]'
            : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
