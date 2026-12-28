import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface FaqAccordionProps {
  t: TranslationContent['faq'];
}

export function FaqAccordion({ t }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="faq"
      ref={ref}
      className="py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
              {t.title}
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-white/[0.08]">
            {t.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const btnId = `faq-button-${index}`;

              return (
                <div
                  key={item.question}
                  className="border-b border-white/[0.08]"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#F5F5F7] group-hover:text-[#3BFF7A] transition-colors">
                      {item.question}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] group-hover:border-[#3BFF7A]/40 group-hover:text-[#3BFF7A] transition-colors">
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.8} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.8} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pr-12 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
