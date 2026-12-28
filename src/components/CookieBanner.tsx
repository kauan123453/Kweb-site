import { useEffect, useState } from 'react';
import { legalCopy, type LegalTabId } from '../data/legal';
import type { Lang } from '../data/translations';

const COOKIE_KEY = 'kweb_cookie_consent';

interface CookieBannerProps {
  lang: Lang;
  onOpenLegal: (tab: LegalTabId) => void;
}

export function CookieBanner({ lang, onOpenLegal }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(COOKIE_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'essential' | 'accepted') => {
    window.localStorage.setItem(COOKIE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  const t = legalCopy[lang].cookieBanner;

  return (
    <div
      role="region"
      aria-label={legalCopy[lang].footerLabels.cookies}
      className="fixed bottom-4 inset-x-4 z-40 max-w-4xl mx-auto"
    >
      <div className="rounded-lg bg-[#121216]/95 backdrop-blur-md border border-white/12 shadow-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#D4D4D8] leading-snug">
          {t.text}{' '}
          <button
            type="button"
            onClick={() => onOpenLegal('cookies')}
            className="text-[#3BFF7A] hover:underline underline-offset-2 font-medium cursor-pointer"
          >
            {t.learnMore}
          </button>
          .
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3 py-1.5 rounded-md border border-white/12 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.essentialOnly}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-3.5 py-1.5 rounded-md bg-[#3BFF7A] text-[#06130A] text-xs font-semibold hover:bg-[#62FF94] transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
