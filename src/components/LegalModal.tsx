import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { legalCopy, type LegalTabId } from '../data/legal';
import type { Lang } from '../data/translations';

interface LegalModalProps {
  lang: Lang;
  activeTab: LegalTabId | null;
  onTabChange: (tab: LegalTabId) => void;
  onClose: () => void;
}

const TAB_ORDER: LegalTabId[] = ['terms', 'privacy', 'cookies', 'disclaimer'];

export function LegalModal({
  lang,
  activeTab,
  onTabChange,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  const bundle = legalCopy[lang];
  const doc = bundle.docs[activeTab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-xl bg-[#121216] border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/[0.08] bg-[#121216] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="h-4 w-4 text-[#3BFF7A] shrink-0" strokeWidth={1.8} />
            <span className="font-display text-sm font-semibold text-[#F5F5F7] truncate">
              Kweb · {doc.tabLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bundle.modalClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/5 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div
          className="flex items-center gap-1 overflow-x-auto px-5 sm:px-7 py-3 border-b border-white/[0.06] bg-[#0E0E12] shrink-0"
          role="tablist"
          aria-label="Documentos legais"
        >
          {TAB_ORDER.map((tabId) => {
            const active = tabId === activeTab;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tabId)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] ${
                  active
                    ? 'bg-[#3BFF7A] text-[#06130A]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04]'
                }`}
              >
                {bundle.docs[tabId].tabLabel}
              </button>
            );
          })}
        </div>

        {/* Scrollable Document Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-6 sm:py-8 space-y-6">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tracking-tight"
            >
              {doc.title}
            </h2>
            <p className="mt-1.5 text-xs text-[#8B8B95]">{doc.updatedAt}</p>
            <p className="mt-4 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              {doc.intro}
            </p>
          </div>

          <div className="space-y-6 pt-2 border-t border-white/[0.08]">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F5F7]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-sm text-[#A1A1AA] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-1.5 pt-1 pl-4 list-disc marker:text-[#3BFF7A] text-sm text-[#A1A1AA] leading-relaxed">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/[0.08] text-xs text-[#8B8B95] leading-relaxed">
            {bundle.lawyerNote}
          </div>
        </div>
      </div>
    </div>
  );
}
