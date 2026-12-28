import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { ProjectItem, TranslationContent } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';

interface ShowcaseModalProps {
  project: ProjectItem | null;
  t: TranslationContent['projects'];
  onClose: () => void;
  onSelectStyle: (project: ProjectItem) => void;
}

export function ShowcaseModal({
  project,
  t,
  onClose,
  onSelectStyle,
}: ShowcaseModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#121216] border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#121216]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA] min-w-0">
            <span className="truncate font-mono">{project.demoDomain}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0">{t.modalSampleNote}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modalClose}
            className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/5 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 bg-[#0E0E11] border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              fallbackTitle={project.title}
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center flex-wrap gap-2 text-xs text-[#A1A1AA]">
                <span>{project.segment}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#3BFF7A]">{project.deliveryTag}</span>
              </div>

              <h3
                id="showcase-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {project.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <h4 className="text-xs font-semibold text-[#F5F5F7] tracking-[0.01em] mb-3">
                  {t.modalHighlightsTitle}
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8] leading-snug"
                    >
                      <Check
                        className="h-4 w-4 text-[#3BFF7A] mt-0.5 shrink-0"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectStyle(project)}
              className="inline-flex w-full items-center justify-center gap-2 min-h-[46px] px-5 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
            >
              <span>{t.modalCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
