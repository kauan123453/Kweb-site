import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Gauge,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  LifeBuoy,
  MapPin,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  Scissors,
  ShoppingBag,
  UtensilsCrossed,
  Wrench,
  X,
} from 'lucide-react';
import {
  PROJECT_IMAGES,
  WHATSAPP_NUMBER,
  translations,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
  type SiteTypeKey,
} from './data/translations';
import { Header } from './components/Header';
import { ImageWithFallback } from './components/ImageWithFallback';
import { ShowcaseModal } from './components/ShowcaseModal';
import {
  LayoutPlayground,
  type SelectedLayoutPayload,
} from './components/LayoutPlayground';
import { QuoteSection, type QuotePrefill } from './components/QuoteSection';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import type { LegalTabId } from './data/legal';
import { useReveal } from './hooks/useReveal';

const STORAGE_KEY = 'kweb_lang';

const NICHE_ICONS = [Scissors, UtensilsCrossed, ShoppingBag, Briefcase] as const;
const SERVICE_ICONS = [LayoutTemplate, MessageCircle, Gauge, MapPin] as const;
const CATALOG_ICONS = [
  Globe,
  Megaphone,
  ImageIcon,
  PenTool,
  Palette,
  Wrench,
  LifeBuoy,
  Layers,
] as const;

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'pt';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'pt';
  });
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabId | null>(null);
  const [prefill, setPrefill] = useState<QuotePrefill | null>(null);

  const t = translations[lang];

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const nichesReveal = useReveal<HTMLElement>(0.1);
  const servicesReveal = useReveal<HTMLElement>(0.1);
  const projectsReveal = useReveal<HTMLElement>(0.08);
  const processReveal = useReveal<HTMLElement>(0.1);
  const comparisonReveal = useReveal<HTMLElement>(0.1);
  const finalCtaReveal = useReveal<HTMLElement>(0.12);

  const filteredProjects =
    projectFilter === 'all'
      ? t.projects.items
      : t.projects.items.filter((item) => item.id === projectFilter);

  const handleSelectProjectStyle = (project: ProjectItem) => {
    setSelectedProject(null);
    setPrefill({
      segment: project.recommendedSegment,
      siteType: project.recommendedSiteType,
      referenceTitle: project.title,
      nonce: Date.now(),
    });
    const el = document.getElementById('orcamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUseCustomLayout = (payload: SelectedLayoutPayload) => {
    setPrefill({
      segment: payload.segment,
      siteType: payload.siteType,
      businessName: payload.businessName,
      customSummary: payload.summary,
      nonce: Date.now(),
    });
    const el = document.getElementById('orcamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestService = (title: string, siteType: SiteTypeKey) => {
    setPrefill({
      segment: 'other',
      siteType,
      customSummary:
        lang === 'pt'
          ? `Interesse no serviço: ${title}`
          : `Interested in service: ${title}`,
      nonce: Date.now(),
    });
    const el = document.getElementById('orcamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappDirectHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.quote.whatsappIntro
  )}`;

  // Keep open modal text synced when switching language
  const activeModalProject = selectedProject
    ? t.projects.items.find((item) => item.id === selectedProject.id) ?? null
    : null;

  return (
    <div id="topo" className="min-h-screen bg-[#0B0B0D] text-[#F5F5F7]">
      <Header lang={lang} onLangChange={setLang} t={t.nav} />

      <main>
        {/* 2. Hero Section */}
        <section className="pt-28 sm:pt-36 pb-20 sm:pb-28 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(59,255,122,0.08)_0%,rgba(11,11,13,0)_70%)]"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.03em] mb-5">
                  {t.hero.kicker}
                </p>

                <h1 className="font-display font-semibold tracking-[-0.03em] text-[#F5F5F7] leading-[1.06] text-[clamp(2.25rem,4.5vw,3.95rem)] max-w-3xl">
                  {t.hero.title}
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
                  {t.hero.subtitle}
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href="#orcamento"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                  <a
                    href="#projetos"
                    className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-white/15 text-[#F5F5F7] text-sm font-medium hover:bg-white/[0.05] hover:border-white/30 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>

                <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A1A1AA]">
                  {t.hero.metaPoints.map((point, idx) => (
                    <span key={point} className="inline-flex items-center gap-4">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                      )}
                      <span>{point}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="rounded-xl overflow-hidden border border-white/10 bg-[#121216]">
                  <ImageWithFallback
                    src={PROJECT_IMAGES.hero}
                    alt={t.hero.imageAlt}
                    fallbackTitle="Kweb Studio"
                    className="w-full aspect-[16/11] lg:aspect-[4/3] object-cover"
                  />
                  <figcaption className="px-4 py-3 border-t border-white/[0.06] text-xs text-[#A1A1AA]">
                    {t.hero.imageCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Para quem é (Niches) */}
        <section
          ref={nichesReveal.ref}
          className="py-24 sm:py-28 border-t border-white/[0.06] bg-[#0E0E12]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className={`max-w-2xl reveal ${nichesReveal.visible ? 'is-visible' : ''}`}
            >
              <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                {t.niches.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
                {t.niches.title}
              </h2>
              <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
                {t.niches.subtitle}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.niches.items.map((item, idx) => {
                const Icon = NICHE_ICONS[idx % NICHE_ICONS.length];
                return (
                  <article
                    key={item.id}
                    className={`rounded-xl bg-[#121216] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-white/20 reveal reveal-delay-${
                      idx > 3 ? 3 : idx
                    } ${nichesReveal.visible ? 'is-visible' : ''}`}
                  >
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/[0.04] border border-white/10 text-[#3BFF7A] mb-6">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#F5F5F7] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-6 pt-4 border-t border-white/[0.06] text-xs text-[#8B8B95]">
                      {item.examples}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. O que está incluso (Services) */}
        <section
          id="servicos"
          ref={servicesReveal.ref}
          className="py-24 sm:py-32 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/[0.08] reveal ${
                servicesReveal.visible ? 'is-visible' : ''
              }`}
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                  {t.services.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
                  {t.services.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-md">
                {t.services.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {t.services.items.map((item, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <article
                    key={item.number}
                    className={`rounded-xl bg-[#121216] border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/20 reveal reveal-delay-${
                      idx % 2 === 0 ? 1 : 2
                    } ${servicesReveal.visible ? 'is-visible' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <span className="font-mono text-xs text-[#3BFF7A] tabular-nums">
                          {item.number}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#8B8B95]"
                          strokeWidth={1.6}
                        />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-lg">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-7 pt-4 border-t border-white/[0.06] text-xs text-[#8B8B95]">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Expanded Full Service Catalog */}
            <div
              id="todos-servicos"
              className="mt-20 pt-16 border-t border-white/[0.08] scroll-mt-24"
            >
              <div
                className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal ${
                  servicesReveal.visible ? 'is-visible' : ''
                }`}
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                    {t.services.catalogEyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.15]">
                    {t.services.catalogTitle}
                  </h3>
                </div>
                <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md">
                  {t.services.catalogSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.services.catalog.map((service, idx) => {
                  const CatalogIcon = CATALOG_ICONS[idx % CATALOG_ICONS.length];
                  return (
                    <article
                      key={service.id}
                      className={`group rounded-xl bg-[#121216] border border-white/[0.08] p-6 flex flex-col justify-between transition-colors duration-200 hover:border-white/20 reveal reveal-delay-${
                        idx % 4
                      } ${servicesReveal.visible ? 'is-visible' : ''}`}
                    >
                      <div>
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/[0.04] border border-white/10 text-[#3BFF7A] mb-5">
                          <CatalogIcon className="h-4 w-4" strokeWidth={1.7} />
                        </div>
                        <h4 className="font-display text-base sm:text-lg font-semibold text-[#F5F5F7] tracking-tight leading-snug">
                          {service.title}
                        </h4>
                        <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/[0.06]">
                        <button
                          type="button"
                          onClick={() =>
                            handleRequestService(service.title, service.siteType)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] group-hover:text-[#3BFF7A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
                        >
                          <span>{t.services.catalogCta}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Projetos / Exemplos */}
        <section
          id="projetos"
          ref={projectsReveal.ref}
          className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#0E0E12]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 reveal ${
                projectsReveal.visible ? 'is-visible' : ''
              }`}
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                  {t.projects.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
                  {t.projects.title}
                </h2>
                <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
                  {t.projects.subtitle}
                </p>
              </div>

              {/* Interactive filter control */}
              <div
                className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 w-fit"
                role="group"
                aria-label={t.projects.eyebrow}
              >
                {t.projects.filters.map((filter) => {
                  const active = projectFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setProjectFilter(filter.key)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] ${
                        active
                          ? 'bg-[#3BFF7A] text-[#06130A]'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className={`group rounded-xl overflow-hidden bg-[#121216] border border-white/[0.08] hover:border-white/25 transition-colors duration-200 flex flex-col reveal reveal-delay-${
                    idx % 2 === 0 ? 1 : 2
                  } ${projectsReveal.visible ? 'is-visible' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3BFF7A] cursor-pointer"
                  >
                    <div className="overflow-hidden bg-[#0B0B0D] aspect-[4/3]">
                      <ImageWithFallback
                        src={project.image}
                        alt={`${project.title} — ${project.segment}`}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center flex-wrap gap-2 text-xs text-[#A1A1AA]">
                        <span>{project.segment}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#3BFF7A]">{project.deliveryTag}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.metric}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                      <span className="text-xs font-mono text-[#8B8B95] truncate">
                        {project.demoDomain}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F7] hover:text-[#3BFF7A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
                      >
                        <span>{t.projects.inspectLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="#layouts"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F7] hover:text-[#3BFF7A] transition-colors border-b border-white/20 hover:border-[#3BFF7A] pb-1"
              >
                <span>
                  {lang === 'pt'
                    ? 'Quer testar e personalizar um modelo ao vivo?'
                    : 'Want to try and customize a live template?'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#3BFF7A]" strokeWidth={2} />
              </a>
            </div>
          </div>
        </section>

        {/* 5.5 Demonstrador Interativo de Layouts Predefinidos */}
        <LayoutPlayground lang={lang} onUseLayout={handleUseCustomLayout} />

        {/* 6. Como funciona (4 steps) */}
        <section
          id="como-funciona"
          ref={processReveal.ref}
          className="py-24 sm:py-32 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className={`max-w-2xl reveal ${
                processReveal.visible ? 'is-visible' : ''
              }`}
            >
              <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                {t.process.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.15] break-words">
                {t.process.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {t.process.subtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              {t.process.steps.map((step, idx) => (
                <article
                  key={step.number}
                  className={`rounded-xl bg-[#121216] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between min-w-0 transition-colors duration-200 hover:border-white/20 reveal reveal-delay-${
                    idx % 2 === 0 ? 1 : 2
                  } ${processReveal.visible ? 'is-visible' : ''}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span className="font-mono text-2xl font-medium text-[#3BFF7A] tabular-nums">
                        {step.number}
                      </span>
                      <span className="text-xs font-medium text-[#A1A1AA]">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F7] tracking-tight leading-snug break-words">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Por que ter um site próprio? (Comparison) */}
        <section
          ref={comparisonReveal.ref}
          className="py-24 sm:py-32 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className={`max-w-2xl reveal ${
                comparisonReveal.visible ? 'is-visible' : ''
              }`}
            >
              <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
                {t.comparison.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
                {t.comparison.title}
              </h2>
              <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
                {t.comparison.subtitle}
              </p>
            </div>

            <div
              className={`mt-12 rounded-xl overflow-hidden border border-white/[0.08] bg-[#121216] reveal reveal-delay-1 ${
                comparisonReveal.visible ? 'is-visible' : ''
              }`}
            >
              <div className="hidden md:grid md:grid-cols-12 border-b border-white/[0.08] bg-white/[0.02]">
                <div className="md:col-span-3 px-6 py-4 text-xs font-semibold text-[#8B8B95]" />
                <div className="md:col-span-4 px-6 py-4 text-xs font-semibold text-[#A1A1AA] border-l border-white/[0.08]">
                  {t.comparison.withoutTitle}
                </div>
                <div className="md:col-span-5 px-6 py-4 text-xs font-semibold text-[#3BFF7A] border-l border-white/[0.08]">
                  {t.comparison.withTitle}
                </div>
              </div>

              {t.comparison.rows.map((row, idx) => (
                <div
                  key={row.aspect}
                  className={`grid grid-cols-1 md:grid-cols-12 ${
                    idx > 0 ? 'border-t border-white/[0.08]' : ''
                  }`}
                >
                  <div className="md:col-span-3 px-6 pt-6 pb-2 md:py-6">
                    <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                      {row.aspect}
                    </h3>
                  </div>

                  <div className="md:col-span-4 px-6 py-3 md:py-6 md:border-l md:border-white/[0.08]">
                    <span className="md:hidden block text-xs font-medium text-[#8B8B95] mb-1">
                      {t.comparison.withoutTitle}
                    </span>
                    <div className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      <X
                        className="h-4 w-4 text-[#787882] mt-0.5 shrink-0"
                        strokeWidth={1.8}
                      />
                      <span>{row.without}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5 px-6 pt-2 pb-6 md:py-6 md:border-l md:border-white/[0.08] bg-[#3BFF7A]/[0.025]">
                    <span className="md:hidden block text-xs font-medium text-[#3BFF7A] mb-1">
                      {t.comparison.withTitle}
                    </span>
                    <div className="flex items-start gap-2.5 text-sm text-[#F5F5F7] leading-relaxed">
                      <Check
                        className="h-4 w-4 text-[#3BFF7A] mt-0.5 shrink-0"
                        strokeWidth={2}
                      />
                      <span>{row.withSite}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Solicite seu Orçamento (Form) */}
        <QuoteSection
          lang={lang}
          t={t.quote}
          prefill={prefill}
          onOpenLegal={setActiveLegalTab}
        />

        {/* 9. FAQ */}
        <FaqAccordion t={t.faq} />

        {/* 10. CTA Final */}
        <section
          ref={finalCtaReveal.ref}
          className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#0E0E12] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(59,255,122,0.09)_0%,rgba(14,14,18,0)_70%)]"
          />
          <div
            className={`relative max-w-4xl mx-auto px-5 sm:px-8 text-center reveal ${
              finalCtaReveal.visible ? 'is-visible' : ''
            }`}
          >
            <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
              {t.finalCta.eyebrow}
            </p>
            <h2 className="mt-4 font-display font-semibold tracking-[-0.025em] text-[#F5F5F7] leading-[1.08] text-[clamp(2rem,4vw,3.35rem)]">
              {t.finalCta.title}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl mx-auto">
              {t.finalCta.subtitle}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <a
                href="#orcamento"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E12]"
              >
                <span>{t.finalCta.primaryBtn}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-md border border-white/15 text-[#F5F5F7] text-sm font-medium hover:bg-white/[0.05] hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
              >
                <MessageCircle className="h-4 w-4 text-[#3BFF7A]" strokeWidth={1.8} />
                <span>{t.finalCta.secondaryBtn}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer
        lang={lang}
        onLangChange={setLang}
        nav={t.nav}
        footer={t.footer}
        servicesList={t.services.catalog}
        onOpenLegal={setActiveLegalTab}
      />

      <ShowcaseModal
        project={activeModalProject}
        t={t.projects}
        onClose={() => setSelectedProject(null)}
        onSelectStyle={handleSelectProjectStyle}
      />

      <LegalModal
        lang={lang}
        activeTab={activeLegalTab}
        onTabChange={setActiveLegalTab}
        onClose={() => setActiveLegalTab(null)}
      />

      <CookieBanner lang={lang} onOpenLegal={setActiveLegalTab} />
    </div>
  );
}
