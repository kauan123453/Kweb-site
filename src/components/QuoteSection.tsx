import { useEffect, useState } from 'react';
import { Check, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import type {
  SegmentKey,
  SiteTypeKey,
  TranslationContent,
} from '../data/translations';
import { WHATSAPP_NUMBER, type Lang } from '../data/translations';
import { legalCopy, type LegalTabId } from '../data/legal';
import { useReveal } from '../hooks/useReveal';

export interface QuotePrefill {
  segment: SegmentKey;
  siteType: SiteTypeKey;
  referenceTitle?: string;
  businessName?: string;
  customSummary?: string;
  nonce: number;
}

interface QuoteSectionProps {
  lang: Lang;
  t: TranslationContent['quote'];
  prefill: QuotePrefill | null;
  onOpenLegal: (tab: LegalTabId) => void;
}

interface FormState {
  name: string;
  business: string;
  segment: '' | SegmentKey;
  contact: string;
  siteType: '' | SiteTypeKey;
  message: string;
}

type FormErrors = Partial<
  Record<'name' | 'business' | 'segment' | 'contact' | 'siteType' | 'consent', string>
>;

const INITIAL_FORM: FormState = {
  name: '',
  business: '',
  segment: '',
  contact: '',
  siteType: '',
  message: '',
};

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  const isPhone = digits.length >= 8;
  return isEmail || isPhone;
}

export function QuoteSection({ lang, t, prefill, onOpenLegal }: QuoteSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [acceptedLegal, setAcceptedLegal] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const { ref, visible } = useReveal<HTMLElement>(0.08);
  const legal = legalCopy[lang];

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(null);
    setForm((prev) => ({
      ...prev,
      business: prefill.businessName || prev.business,
      segment: prefill.segment,
      siteType: prefill.siteType,
      message: prefill.customSummary
        ? prefill.customSummary
        : prefill.referenceTitle
        ? `Ref: ${prefill.referenceTitle}`
        : prev.message,
    }));
    setErrors((prev) => ({
      ...prev,
      business: prefill.businessName ? undefined : prev.business,
      segment: undefined,
      siteType: undefined,
    }));
  }, [prefill]);

  const buildWhatsappUrl = (data: FormState) => {
    const segmentLabel =
      t.segments.find((s) => s.value === data.segment)?.label ?? '-';
    const siteTypeLabel =
      t.siteTypes.find((s) => s.value === data.siteType)?.label ?? '-';

    const lines = [
      t.whatsappIntro,
      '',
      data.name.trim() ? `• ${t.fields.name}: ${data.name.trim()}` : '',
      data.business.trim() ? `• ${t.fields.business}: ${data.business.trim()}` : '',
      data.segment ? `• ${t.fields.segment}: ${segmentLabel}` : '',
      data.contact.trim() ? `• ${t.fields.contact}: ${data.contact.trim()}` : '',
      data.siteType ? `• ${t.fields.siteType}: ${siteTypeLabel}` : '',
      data.message.trim() ? `• ${t.fields.message}: ${data.message.trim()}` : '',
    ].filter((line, idx, arr) => {
      if (idx <= 1) return true;
      return line !== '' || arr[idx - 1] !== '';
    });

    const text = encodeURIComponent(lines.join('\n').trim());
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = t.errors.name;
    if (!form.business.trim()) nextErrors.business = t.errors.business;
    if (!form.segment) nextErrors.segment = t.errors.segment;
    if (!form.contact.trim()) {
      nextErrors.contact = t.errors.contact;
    } else if (!isValidContact(form.contact)) {
      nextErrors.contact = t.errors.contactInvalid;
    }
    if (!form.siteType) nextErrors.siteType = t.errors.siteType;
    if (!acceptedLegal) nextErrors.consent = legal.consentError;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted({ ...form });
  };

  const inputBase =
    'w-full min-h-[46px] px-3.5 rounded-md bg-[#0B0B0D] border text-sm text-[#F5F5F7] placeholder:text-[#6E6E78] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3BFF7A]/70 focus:border-[#3BFF7A]';

  const getBorder = (hasError?: string) =>
    hasError ? 'border-red-400/80' : 'border-white/12 hover:border-white/25';

  const getSegmentLabel = (val: string) =>
    t.segments.find((s) => s.value === val)?.label ?? val;
  const getSiteTypeLabel = (val: string) =>
    t.siteTypes.find((s) => s.value === val)?.label ?? val;

  return (
    <section
      id="orcamento"
      ref={ref}
      className="py-24 sm:py-32 border-t border-white/[0.06] bg-[#0E0E12]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#3BFF7A] tracking-[0.02em]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
              {t.title}
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed max-w-md">
              {t.subtitle}
            </p>

            <div className="mt-10 pt-8 border-t border-white/[0.08]">
              <h3 className="text-sm font-semibold text-[#F5F5F7] mb-4">
                {t.benefitsTitle}
              </h3>
              <ul className="space-y-3">
                {t.benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#D4D4D8] leading-snug"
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

            <div className="mt-10 pt-8 border-t border-white/[0.08]">
              <p className="text-xs text-[#A1A1AA] mb-3">{t.directContactLabel}</p>
              <a
                href={buildWhatsappUrl(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F7] hover:text-[#3BFF7A] transition-colors border-b border-white/20 hover:border-[#3BFF7A] pb-1"
              >
                <MessageCircle className="h-4 w-4 text-[#3BFF7A]" strokeWidth={1.8} />
                <span>{t.directWhatsappText}</span>
              </a>
            </div>
          </div>

          {/* Right interactive form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#121216] border border-white/10 p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#3BFF7A]/12 text-[#3BFF7A] mb-5">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tracking-tight">
                    {t.success.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
                    {t.success.message}
                  </p>

                  <div className="mt-7 pt-6 border-t border-white/[0.08]">
                    <p className="text-xs font-medium text-[#A1A1AA] mb-4">
                      {t.success.summaryLabel}
                    </p>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#8B8B95]">{t.fields.name}</dt>
                        <dd className="text-[#F5F5F7] mt-0.5 font-medium">
                          {submitted.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#8B8B95]">{t.fields.business}</dt>
                        <dd className="text-[#F5F5F7] mt-0.5 font-medium">
                          {submitted.business}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#8B8B95]">{t.fields.segment}</dt>
                        <dd className="text-[#F5F5F7] mt-0.5 font-medium">
                          {getSegmentLabel(submitted.segment)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#8B8B95]">{t.fields.siteType}</dt>
                        <dd className="text-[#F5F5F7] mt-0.5 font-medium">
                          {getSiteTypeLabel(submitted.siteType)}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#8B8B95]">{t.fields.contact}</dt>
                        <dd className="text-[#F5F5F7] mt-0.5 font-medium">
                          {submitted.contact}
                        </dd>
                      </div>
                      {submitted.message.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#8B8B95]">{t.fields.message}</dt>
                          <dd className="text-[#D4D4D8] mt-0.5 leading-relaxed">
                            {submitted.message}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsappUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                      <span>{t.success.whatsappFollowUp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_FORM);
                        setErrors({});
                      }}
                      className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-md border border-white/15 text-sm font-medium text-[#F5F5F7] hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.success.newRequestBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="kweb-name"
                        className="block text-xs font-medium text-[#D4D4D8] mb-2"
                      >
                        {t.fields.name} <span className="text-[#3BFF7A]">*</span>
                      </label>
                      <input
                        id="kweb-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={t.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={`${inputBase} ${getBorder(errors.name)}`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="kweb-business"
                        className="block text-xs font-medium text-[#D4D4D8] mb-2"
                      >
                        {t.fields.business} <span className="text-[#3BFF7A]">*</span>
                      </label>
                      <input
                        id="kweb-business"
                        type="text"
                        autoComplete="organization"
                        value={form.business}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, business: e.target.value }));
                          if (errors.business)
                            setErrors((p) => ({ ...p, business: undefined }));
                        }}
                        placeholder={t.fields.businessPlaceholder}
                        aria-invalid={Boolean(errors.business)}
                        className={`${inputBase} ${getBorder(errors.business)}`}
                      />
                      {errors.business && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.business}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="kweb-segment"
                        className="block text-xs font-medium text-[#D4D4D8] mb-2"
                      >
                        {t.fields.segment} <span className="text-[#3BFF7A]">*</span>
                      </label>
                      <select
                        id="kweb-segment"
                        value={form.segment}
                        onChange={(e) => {
                          setForm((p) => ({
                            ...p,
                            segment: e.target.value as FormState['segment'],
                          }));
                          if (errors.segment)
                            setErrors((p) => ({ ...p, segment: undefined }));
                        }}
                        aria-invalid={Boolean(errors.segment)}
                        className={`${inputBase} ${getBorder(errors.segment)} ${
                          form.segment === '' ? 'text-[#6E6E78]' : 'text-[#F5F5F7]'
                        } cursor-pointer`}
                      >
                        <option value="" disabled className="bg-[#121216] text-[#6E6E78]">
                          {t.fields.segmentPlaceholder}
                        </option>
                        {t.segments.map((seg) => (
                          <option
                            key={seg.value}
                            value={seg.value}
                            className="bg-[#121216] text-[#F5F5F7]"
                          >
                            {seg.label}
                          </option>
                        ))}
                      </select>
                      {errors.segment && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.segment}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="kweb-site-type"
                        className="block text-xs font-medium text-[#D4D4D8] mb-2"
                      >
                        {t.fields.siteType} <span className="text-[#3BFF7A]">*</span>
                      </label>
                      <select
                        id="kweb-site-type"
                        value={form.siteType}
                        onChange={(e) => {
                          setForm((p) => ({
                            ...p,
                            siteType: e.target.value as FormState['siteType'],
                          }));
                          if (errors.siteType)
                            setErrors((p) => ({ ...p, siteType: undefined }));
                        }}
                        aria-invalid={Boolean(errors.siteType)}
                        className={`${inputBase} ${getBorder(errors.siteType)} ${
                          form.siteType === '' ? 'text-[#6E6E78]' : 'text-[#F5F5F7]'
                        } cursor-pointer`}
                      >
                        <option value="" disabled className="bg-[#121216] text-[#6E6E78]">
                          {t.fields.siteTypePlaceholder}
                        </option>
                        {t.siteTypes.map((st) => (
                          <option
                            key={st.value}
                            value={st.value}
                            className="bg-[#121216] text-[#F5F5F7]"
                          >
                            {st.label}
                          </option>
                        ))}
                      </select>
                      {errors.siteType && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.siteType}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kweb-contact"
                      className="block text-xs font-medium text-[#D4D4D8] mb-2"
                    >
                      {t.fields.contact} <span className="text-[#3BFF7A]">*</span>
                    </label>
                    <input
                      id="kweb-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, contact: e.target.value }));
                        if (errors.contact)
                          setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder={t.fields.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      className={`${inputBase} ${getBorder(errors.contact)}`}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.contact}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="kweb-message"
                      className="block text-xs font-medium text-[#D4D4D8] mb-2"
                    >
                      {t.fields.message}
                    </label>
                    <textarea
                      id="kweb-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder={t.fields.messagePlaceholder}
                      className={`${inputBase} py-3 resize-y min-h-[112px] border-white/12 hover:border-white/25`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kweb-consent"
                      className="flex items-start gap-3 cursor-pointer text-xs text-[#A1A1AA] leading-relaxed select-none"
                    >
                      <input
                        id="kweb-consent"
                        type="checkbox"
                        checked={acceptedLegal}
                        onChange={(e) => {
                          setAcceptedLegal(e.target.checked);
                          if (errors.consent)
                            setErrors((p) => ({ ...p, consent: undefined }));
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#0B0B0D] accent-[#3BFF7A] shrink-0 cursor-pointer"
                      />
                      <span>
                        {legal.consentPrefix}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenLegal('terms');
                          }}
                          className="text-[#F5F5F7] underline underline-offset-2 hover:text-[#3BFF7A] transition-colors cursor-pointer"
                        >
                          {legal.consentTerms}
                        </button>
                        {legal.consentAnd}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenLegal('privacy');
                          }}
                          className="text-[#F5F5F7] underline underline-offset-2 hover:text-[#3BFF7A] transition-colors cursor-pointer"
                        >
                          {legal.consentPrivacy}
                        </button>
                        {legal.consentSuffix}
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.consent}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 min-h-[48px] px-6 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121216]"
                    >
                      <Send className="h-4 w-4" strokeWidth={2} />
                      <span>{t.submitBtn}</span>
                    </button>

                    <a
                      href={buildWhatsappUrl(form)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-md border border-white/15 bg-transparent text-sm font-medium text-[#F5F5F7] hover:bg-white/[0.05] hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#3BFF7A]" strokeWidth={1.8} />
                      <span>{t.whatsappBtn}</span>
                    </a>
                  </div>

                  <p className="text-xs text-[#8B8B95] pt-1">{t.helperNote}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
