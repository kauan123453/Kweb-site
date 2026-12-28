import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Monitor,
  Moon,
  RotateCcw,
  Smartphone,
  Star,
  Sun,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  FONT_OPTIONS,
  layoutPlaygroundCopy,
  type LayoutPresetContent,
  type LayoutPresetId,
  type LayoutSectionToggles,
  type PreviewDevice,
  type PreviewFontId,
  type PreviewTheme,
} from '../data/layouts';
import {
  WHATSAPP_NUMBER,
  type Lang,
  type SegmentKey,
  type SiteTypeKey,
} from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { useReveal } from '../hooks/useReveal';

export interface SelectedLayoutPayload {
  segment: SegmentKey;
  siteType: SiteTypeKey;
  businessName: string;
  summary: string;
}

interface LayoutPlaygroundProps {
  lang: Lang;
  onUseLayout: (payload: SelectedLayoutPayload) => void;
}

const DEFAULT_TOGGLES: LayoutSectionToggles = {
  heroImage: true,
  services: true,
  reviews: true,
  location: true,
  floatingWhatsapp: true,
};

function slugifyDomain(name: string): string {
  const cleaned = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 26);
  return cleaned || 'suaempresa';
}

export function LayoutPlayground({ lang, onUseLayout }: LayoutPlaygroundProps) {
  const copy = layoutPlaygroundCopy[lang];
  const { ref, visible } = useReveal<HTMLElement>(0.06);

  const [presetId, setPresetId] = useState<LayoutPresetId>('tattoo');
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const [theme, setTheme] = useState<PreviewTheme>('dark');
  const [accentId, setAccentId] = useState<string>('neon');
  const [fontId, setFontId] = useState<PreviewFontId>('modern');
  const [toggles, setToggles] = useState<LayoutSectionToggles>(DEFAULT_TOGGLES);

  // User overrides (empty means use active preset's localized default)
  const [customBusiness, setCustomBusiness] = useState('');
  const [customHeadline, setCustomHeadline] = useState('');
  const [customSubtitle, setCustomSubtitle] = useState('');
  const [customCta, setCustomCta] = useState('');

  // Interactive simulated click feedback inside the preview frame
  const [activeFeedback, setActiveFeedback] = useState<string | null>(null);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number | null>(null);

  const preset: LayoutPresetContent = useMemo(
    () => copy.presets.find((p) => p.id === presetId) ?? copy.presets[0],
    [copy.presets, presetId]
  );

  // Reset feedback when switching presets or languages
  useEffect(() => {
    setActiveFeedback(null);
    setSelectedServiceIdx(null);
  }, [presetId, lang]);

  const handleSelectPreset = (nextId: LayoutPresetId) => {
    const nextPreset = copy.presets.find((p) => p.id === nextId);
    if (!nextPreset) return;
    setPresetId(nextId);
    setTheme(nextPreset.defaultTheme);
    setAccentId(nextPreset.defaultAccentId);
    setFontId(nextPreset.defaultFont);
    setCustomHeadline('');
    setCustomSubtitle('');
    setCustomCta('');
    setToggles(DEFAULT_TOGGLES);
  };

  const handleReset = () => {
    setTheme(preset.defaultTheme);
    setAccentId(preset.defaultAccentId);
    setFontId(preset.defaultFont);
    setCustomBusiness('');
    setCustomHeadline('');
    setCustomSubtitle('');
    setCustomCta('');
    setToggles(DEFAULT_TOGGLES);
    setActiveFeedback(null);
    setSelectedServiceIdx(null);
  };

  const accentSwatch =
    ACCENT_SWATCHES.find((s) => s.id === accentId) ?? ACCENT_SWATCHES[0];

  // Ensure crisp contrast if monochrome white swatch is chosen on light theme
  const effectiveAccentBg =
    theme === 'light' && accentSwatch.id === 'mono'
      ? '#111114'
      : accentSwatch.hex;
  const effectiveAccentInk =
    theme === 'light' && accentSwatch.id === 'mono'
      ? '#FAFAFA'
      : accentSwatch.inkHex;
  const effectiveAccentTextOnSurface =
    theme === 'light' && (accentSwatch.id === 'mono' || accentSwatch.id === 'neon')
      ? theme === 'light' && accentSwatch.id === 'neon'
        ? '#0E7C38'
        : '#111114'
      : accentSwatch.hex;

  const fontOption =
    FONT_OPTIONS.find((f) => f.id === fontId) ?? FONT_OPTIONS[0];

  const businessName = customBusiness.trim() || preset.businessName;
  const headline = customHeadline.trim() || preset.headline;
  const subtitle = customSubtitle.trim() || preset.subtitle;
  const ctaText = customCta.trim() || preset.ctaText;
  const domain = `${slugifyDomain(businessName)}.com.br`;

  const isDark = theme === 'dark';
  const surfaceStyles = isDark
    ? {
        canvas: 'bg-[#0E0E11] text-[#F5F5F7]',
        card: 'bg-[#15151A] border-white/10',
        muted: 'text-[#A1A1AA]',
        border: 'border-white/[0.08]',
        subtleBg: 'bg-white/[0.04]',
        headerBg: 'bg-[#0E0E11]/95',
      }
    : {
        canvas: 'bg-[#FAFAFA] text-[#111114]',
        card: 'bg-white border-black/[0.08]',
        muted: 'text-[#52525B]',
        border: 'border-black/[0.08]',
        subtleBg: 'bg-black/[0.03]',
        headerBg: 'bg-[#FAFAFA]/95',
      };

  const buildLayoutSummary = () => {
    const themeLabel = isDark ? copy.darkLabel : copy.lightLabel;
    const accentLabel = lang === 'pt' ? accentSwatch.labelPt : accentSwatch.labelEn;
    const fontLabel = lang === 'pt' ? fontOption.labelPt : fontOption.labelEn;

    const activeSections = (Object.keys(toggles) as Array<keyof LayoutSectionToggles>)
      .filter((key) => toggles[key])
      .map((key) => copy.toggles[key])
      .join(', ');

    return `${copy.summaryPrefix}: ${preset.tabLabel} (${preset.categoryLabel}) · ${copy.themeSummaryLabel}: ${themeLabel} · ${copy.accentSummaryLabel}: ${accentLabel} · ${copy.fontSummaryLabel}: ${fontLabel}${
      activeSections ? ` · ${activeSections}` : ''
    }`;
  };

  const whatsappShareHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `${
      lang === 'pt'
        ? 'Olá, Kweb! Testei um layout no site e gostei desta configuração:'
        : 'Hi Kweb! I tried a layout on your site and liked this setup:'
    }\n\n• ${copy.businessNameLabel}: ${businessName}\n• ${buildLayoutSummary()}`
  )}`;

  const handleUseLayout = () => {
    onUseLayout({
      segment: preset.recommendedSegment,
      siteType: preset.recommendedSiteType,
      businessName: customBusiness.trim() ? businessName : '',
      summary: buildLayoutSummary(),
    });
  };

  const triggerPreviewAction = (detail: string) => {
    setActiveFeedback(detail);
  };

  const isMobilePreview = device === 'mobile';

  return (
    <section
      id="layouts"
      ref={ref}
      className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#0B0B0D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
              {copy.title}
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Preset switcher bar */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 w-fit"
            role="tablist"
            aria-label={copy.presetLabel}
          >
            {copy.presets.map((item) => {
              const active = item.id === presetId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectPreset(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] ${
                    active
                      ? 'bg-[#3BFF7A] text-[#06130A]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Playground Grid */}
        <div
          className={`mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start reveal reveal-delay-1 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left Control Panel */}
          <div className="lg:col-span-4 rounded-xl bg-[#121216] border border-white/10 p-5 sm:p-6 space-y-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  {copy.controlsTitle}
                </h3>
                <p className="text-xs text-[#8B8B95] mt-0.5">{preset.categoryLabel}</p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{copy.resetBtn}</span>
              </button>
            </div>

            {/* Viewport & Theme row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="block text-xs font-medium text-[#D4D4D8] mb-2">
                  {copy.deviceLabel}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-[#0B0B0D] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setDevice('desktop')}
                    aria-pressed={device === 'desktop'}
                    className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                      device === 'desktop'
                        ? 'bg-white/12 text-[#F5F5F7]'
                        : 'text-[#8B8B95] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span className="hidden sm:inline">{copy.desktopLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice('mobile')}
                    aria-pressed={device === 'mobile'}
                    className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                      device === 'mobile'
                        ? 'bg-white/12 text-[#F5F5F7]'
                        : 'text-[#8B8B95] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span className="hidden sm:inline">{copy.mobileLabel}</span>
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#D4D4D8] mb-2">
                  {copy.themeLabel}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-[#0B0B0D] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    aria-pressed={theme === 'dark'}
                    className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-white/12 text-[#F5F5F7]'
                        : 'text-[#8B8B95] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span className="hidden sm:inline">{copy.darkLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    aria-pressed={theme === 'light'}
                    className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                      theme === 'light'
                        ? 'bg-white/12 text-[#F5F5F7]'
                        : 'text-[#8B8B95] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span className="hidden sm:inline">{copy.lightLabel}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Accent Color Swatches */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#D4D4D8]">
                  {copy.accentLabel}
                </span>
                <span className="text-xs text-[#8B8B95]">
                  {lang === 'pt' ? accentSwatch.labelPt : accentSwatch.labelEn}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {ACCENT_SWATCHES.map((swatch) => {
                  const selected = swatch.id === accentId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setAccentId(swatch.id)}
                      aria-label={lang === 'pt' ? swatch.labelPt : swatch.labelEn}
                      aria-pressed={selected}
                      style={{ backgroundColor: swatch.hex }}
                      className={`h-8 w-8 rounded-md transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121216] focus-visible:ring-[#3BFF7A] ${
                        selected
                          ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#121216]'
                          : 'opacity-85 hover:opacity-100 hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Typography Selector */}
            <div>
              <span className="block text-xs font-medium text-[#D4D4D8] mb-2">
                {copy.fontLabel}
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-md bg-[#0B0B0D] border border-white/10">
                {FONT_OPTIONS.map((opt) => {
                  const selected = opt.id === fontId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFontId(opt.id)}
                      aria-pressed={selected}
                      className={`py-1.5 px-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-white/12 text-[#F5F5F7]'
                          : 'text-[#8B8B95] hover:text-[#F5F5F7]'
                      } ${opt.className}`}
                    >
                      {lang === 'pt' ? opt.labelPt : opt.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable Live Text Fields */}
            <div className="pt-4 border-t border-white/[0.08] space-y-3.5">
              <span className="block text-xs font-semibold text-[#F5F5F7]">
                {copy.contentLabel}
              </span>

              <div>
                <label
                  htmlFor="pg-business"
                  className="block text-xs text-[#A1A1AA] mb-1.5"
                >
                  {copy.businessNameLabel}
                </label>
                <input
                  id="pg-business"
                  type="text"
                  maxLength={40}
                  value={customBusiness}
                  onChange={(e) => setCustomBusiness(e.target.value)}
                  placeholder={preset.businessName}
                  className="w-full h-10 px-3 rounded-md bg-[#0B0B0D] border border-white/12 text-xs text-[#F5F5F7] placeholder:text-[#6E6E78] focus:outline-none focus:ring-2 focus:ring-[#3BFF7A]/70 focus:border-[#3BFF7A]"
                />
              </div>

              <div>
                <label
                  htmlFor="pg-headline"
                  className="block text-xs text-[#A1A1AA] mb-1.5"
                >
                  {copy.headlineLabel}
                </label>
                <input
                  id="pg-headline"
                  type="text"
                  maxLength={90}
                  value={customHeadline}
                  onChange={(e) => setCustomHeadline(e.target.value)}
                  placeholder={preset.headline}
                  className="w-full h-10 px-3 rounded-md bg-[#0B0B0D] border border-white/12 text-xs text-[#F5F5F7] placeholder:text-[#6E6E78] focus:outline-none focus:ring-2 focus:ring-[#3BFF7A]/70 focus:border-[#3BFF7A]"
                />
              </div>

              <div>
                <label
                  htmlFor="pg-subtitle"
                  className="block text-xs text-[#A1A1AA] mb-1.5"
                >
                  {copy.subtitleLabel}
                </label>
                <textarea
                  id="pg-subtitle"
                  rows={2}
                  maxLength={140}
                  value={customSubtitle}
                  onChange={(e) => setCustomSubtitle(e.target.value)}
                  placeholder={preset.subtitle}
                  className="w-full px-3 py-2 rounded-md bg-[#0B0B0D] border border-white/12 text-xs text-[#F5F5F7] placeholder:text-[#6E6E78] resize-none focus:outline-none focus:ring-2 focus:ring-[#3BFF7A]/70 focus:border-[#3BFF7A]"
                />
              </div>

              <div>
                <label
                  htmlFor="pg-cta"
                  className="block text-xs text-[#A1A1AA] mb-1.5"
                >
                  {copy.ctaLabel}
                </label>
                <input
                  id="pg-cta"
                  type="text"
                  maxLength={32}
                  value={customCta}
                  onChange={(e) => setCustomCta(e.target.value)}
                  placeholder={preset.ctaText}
                  className="w-full h-10 px-3 rounded-md bg-[#0B0B0D] border border-white/12 text-xs text-[#F5F5F7] placeholder:text-[#6E6E78] focus:outline-none focus:ring-2 focus:ring-[#3BFF7A]/70 focus:border-[#3BFF7A]"
                />
              </div>
            </div>

            {/* Section Visibility Toggles */}
            <div className="pt-4 border-t border-white/[0.08]">
              <span className="block text-xs font-semibold text-[#F5F5F7] mb-3">
                {copy.sectionsLabel}
              </span>
              <div className="space-y-2.5">
                {(Object.keys(toggles) as Array<keyof LayoutSectionToggles>).map(
                  (key) => {
                    const checked = toggles[key];
                    return (
                      <label
                        key={key}
                        className="flex items-center justify-between gap-3 cursor-pointer text-xs text-[#D4D4D8] hover:text-[#F5F5F7] select-none"
                      >
                        <span>{copy.toggles[key]}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setToggles((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="h-4 w-4 rounded border-white/20 bg-[#0B0B0D] accent-[#3BFF7A] cursor-pointer"
                        />
                      </label>
                    );
                  }
                )}
              </div>
            </div>
          </div>

          {/* Right Live Preview Stage */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="rounded-xl border border-white/10 bg-[#0E0E12] p-3 sm:p-5 flex flex-col items-center">
              {/* Helper hint */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/[0.06] text-xs text-[#8B8B95]">
                <span>{copy.previewClickHint}</span>
                <span className="font-mono text-[#A1A1AA]">{copy.previewBadge}</span>
              </div>

              {/* Resizable Browser / Phone Frame */}
              <div
                className={`w-full transition-all duration-300 ease-out rounded-xl overflow-hidden border border-white/15 shadow-2xl ${
                  isMobilePreview ? 'max-w-[390px]' : 'max-w-full'
                }`}
              >
                {/* Chrome / URL bar */}
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#19191F] border-b border-white/10">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded bg-[#0B0B0D] border border-white/[0.08] text-center text-[11px] font-mono text-[#A1A1AA] truncate">
                    {domain}
                  </div>
                  <span className="text-[11px] text-[#8B8B95] whitespace-nowrap shrink-0 hidden sm:inline">
                    {isMobilePreview ? '390px' : '100%'}
                  </span>
                </div>

                {/* Live Mini-Website Canvas */}
                <div
                  className={`relative min-h-[520px] max-h-[680px] overflow-y-auto transition-colors duration-200 ${surfaceStyles.canvas}`}
                >
                  {/* Simulated Website Header */}
                  <div
                    className={`sticky top-0 z-10 px-5 py-3.5 border-b backdrop-blur-md flex items-center justify-between gap-4 ${surfaceStyles.headerBg} ${surfaceStyles.border}`}
                  >
                    <span
                      className={`${fontOption.className} text-sm sm:text-base font-bold tracking-tight truncate`}
                    >
                      {businessName}
                    </span>

                    {!isMobilePreview && (
                      <div className={`hidden sm:flex items-center gap-4 text-xs ${surfaceStyles.muted}`}>
                        {preset.navItems.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() =>
                              triggerPreviewAction(
                                lang === 'pt'
                                  ? `Navegação clicada: "${item}" — rolaria direto para a seção correspondente.`
                                  : `Navigation clicked: "${item}" — scrolls straight to that section.`
                              )
                            }
                            className="hover:opacity-100 opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        triggerPreviewAction(
                          `${preset.whatsappGreeting} (${businessName})`
                        )
                      }
                      style={{
                        backgroundColor: effectiveAccentBg,
                        color: effectiveAccentInk,
                      }}
                      className="px-3 py-1.5 rounded text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      {ctaText}
                    </button>
                  </div>

                  {/* Simulated Hero */}
                  <div className="px-5 sm:px-8 pt-8 pb-8">
                    <div
                      className={`grid gap-6 items-center ${
                        !isMobilePreview && toggles.heroImage
                          ? 'grid-cols-1 md:grid-cols-12'
                          : 'grid-cols-1'
                      }`}
                    >
                      <div
                        className={
                          !isMobilePreview && toggles.heroImage
                            ? 'md:col-span-7'
                            : 'max-w-xl'
                        }
                      >
                        <p
                          style={{ color: effectiveAccentTextOnSurface }}
                          className="text-xs font-medium mb-2.5"
                        >
                          {preset.tagline}
                        </p>
                        <h4
                          className={`${fontOption.className} font-semibold tracking-tight leading-[1.12] ${
                            isMobilePreview
                              ? 'text-2xl'
                              : 'text-2xl sm:text-3xl'
                          }`}
                        >
                          {headline}
                        </h4>
                        <p
                          className={`mt-3 text-xs sm:text-sm leading-relaxed ${surfaceStyles.muted}`}
                        >
                          {subtitle}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              triggerPreviewAction(
                                `${preset.whatsappGreeting} (${businessName})`
                              )
                            }
                            style={{
                              backgroundColor: effectiveAccentBg,
                              color: effectiveAccentInk,
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                            <span>{ctaText}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              triggerPreviewAction(
                                lang === 'pt'
                                  ? `Botão secundário "${preset.secondaryText}" clicado — abre os detalhes logo abaixo.`
                                  : `Secondary button "${preset.secondaryText}" clicked — opens details below.`
                              )
                            }
                            className={`px-4 py-2.5 rounded-md text-xs font-medium border cursor-pointer transition-opacity hover:opacity-80 whitespace-nowrap ${surfaceStyles.border}`}
                          >
                            {preset.secondaryText}
                          </button>
                        </div>
                      </div>

                      {toggles.heroImage && (
                        <div
                          className={
                            !isMobilePreview ? 'md:col-span-5' : 'mt-2'
                          }
                        >
                          <div
                            className={`rounded-lg overflow-hidden border ${surfaceStyles.border}`}
                          >
                            <ImageWithFallback
                              src={preset.image}
                              alt={businessName}
                              fallbackTitle={businessName}
                              className="w-full aspect-[4/3] object-cover"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Simulated Services / Menu Section */}
                  {toggles.services && (
                    <div
                      className={`px-5 sm:px-8 py-7 border-t ${surfaceStyles.border}`}
                    >
                      <h5
                        className={`${fontOption.className} text-base sm:text-lg font-semibold mb-4`}
                      >
                        {preset.servicesHeading}
                      </h5>
                      <div
                        className={`grid gap-3 ${
                          isMobilePreview
                            ? 'grid-cols-1'
                            : 'grid-cols-1 sm:grid-cols-3'
                        }`}
                      >
                        {preset.services.map((srv, idx) => {
                          const isSelected = selectedServiceIdx === idx;
                          return (
                            <button
                              key={srv.title}
                              type="button"
                              onClick={() => {
                                setSelectedServiceIdx(idx);
                                triggerPreviewAction(
                                  lang === 'pt'
                                    ? `Mensagem pronta para WhatsApp: "Olá, ${businessName}! Tenho interesse em ${srv.title} (${srv.price})."`
                                    : `Prefilled WhatsApp message: "Hi ${businessName}! I'm interested in ${srv.title} (${srv.price})."`
                                );
                              }}
                              style={
                                isSelected
                                  ? { borderColor: effectiveAccentTextOnSurface }
                                  : undefined
                              }
                              className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${surfaceStyles.card}`}
                            >
                              <p className="text-xs font-semibold leading-snug">
                                {srv.title}
                              </p>
                              <p
                                className={`mt-1 text-[11px] leading-snug ${surfaceStyles.muted}`}
                              >
                                {srv.detail}
                              </p>
                              <p
                                style={{ color: effectiveAccentTextOnSurface }}
                                className="mt-3 text-[11px] font-medium tabular-nums"
                              >
                                {srv.price}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Simulated Reviews */}
                  {toggles.reviews && (
                    <div
                      className={`px-5 sm:px-8 py-7 border-t ${surfaceStyles.border} ${surfaceStyles.subtleBg}`}
                    >
                      <h5
                        className={`${fontOption.className} text-base font-semibold mb-4`}
                      >
                        {preset.reviewsHeading}
                      </h5>
                      <div
                        className={`grid gap-3 ${
                          isMobilePreview ? 'grid-cols-1' : 'grid-cols-2'
                        }`}
                      >
                        {preset.reviews.map((rev) => (
                          <div
                            key={rev.author}
                            className={`p-4 rounded-lg border ${surfaceStyles.card}`}
                          >
                            <div
                              style={{ color: effectiveAccentTextOnSurface }}
                              className="flex items-center gap-0.5 mb-2"
                              aria-hidden="true"
                            >
                              {[0, 1, 2, 3, 4].map((starIdx) => (
                                <Star
                                  key={starIdx}
                                  className="h-3 w-3 fill-current"
                                />
                              ))}
                            </div>
                            <p className={`text-xs leading-relaxed ${surfaceStyles.muted}`}>
                              “{rev.text}”
                            </p>
                            <p className="mt-2.5 text-[11px] font-semibold">
                              {rev.author}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Simulated Location & Hours */}
                  {toggles.location && (
                    <div
                      className={`px-5 sm:px-8 py-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${surfaceStyles.border} ${surfaceStyles.muted}`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: effectiveAccentTextOnSurface }}
                        />
                        <span>{preset.address}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <Clock
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: effectiveAccentTextOnSurface }}
                        />
                        <span>{preset.hours}</span>
                      </span>
                    </div>
                  )}

                  {/* Simulated Floating WhatsApp Button inside preview */}
                  {toggles.floatingWhatsapp && (
                    <div className="sticky bottom-3 flex justify-end px-4 pointer-events-none">
                      <button
                        type="button"
                        onClick={() =>
                          triggerPreviewAction(
                            `${preset.whatsappGreeting} (${businessName})`
                          )
                        }
                        aria-label="WhatsApp"
                        style={{
                          backgroundColor: effectiveAccentBg,
                          color: effectiveAccentInk,
                        }}
                        className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
                      >
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  )}

                  {/* Interactive simulation toast banner */}
                  {activeFeedback && (
                    <div
                      className={`sticky bottom-3 mx-4 mb-3 p-3.5 rounded-lg border shadow-xl flex items-start justify-between gap-3 ${
                        isDark
                          ? 'bg-[#1C1C22] border-white/15 text-[#F5F5F7]'
                          : 'bg-white border-black/15 text-[#111114]'
                      }`}
                      role="status"
                    >
                      <div className="text-xs leading-relaxed">
                        <span
                          style={{ color: effectiveAccentTextOnSurface }}
                          className="block font-semibold mb-0.5"
                        >
                          {copy.previewFeedbackTitle}
                        </span>
                        <span className={surfaceStyles.muted}>{activeFeedback}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveFeedback(null)}
                        aria-label={copy.previewFeedbackClose}
                        className="p-1 opacity-70 hover:opacity-100 cursor-pointer shrink-0"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <p className="mt-3 text-xs text-[#8B8B95] text-center">
                {copy.deviceSummaryNote}
              </p>
            </div>

            {/* Bottom Conversion Bar */}
            <div className="rounded-xl bg-[#121216] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="text-xs text-[#A1A1AA] min-w-0">
                <span className="font-semibold text-[#F5F5F7] block mb-0.5">
                  {preset.tabLabel} · {isDark ? copy.darkLabel : copy.lightLabel} ·{' '}
                  {lang === 'pt' ? accentSwatch.labelPt : accentSwatch.labelEn}
                </span>
                <span className="truncate block">
                  {businessName} — {lang === 'pt' ? fontOption.labelPt : fontOption.labelEn}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleUseLayout}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-md bg-[#3BFF7A] text-[#06130A] text-xs font-semibold hover:bg-[#62FF94] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
                >
                  <span>{copy.useLayoutBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-md border border-white/15 text-xs font-medium text-[#F5F5F7] hover:bg-white/[0.05] hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#3BFF7A]" strokeWidth={1.8} />
                  <span>{copy.sendWhatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
