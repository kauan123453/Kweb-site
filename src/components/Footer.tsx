import { Instagram, Mail, MessageCircle } from 'lucide-react';
import type { Lang, TranslationContent } from '../data/translations';
import { WHATSAPP_NUMBER } from '../data/translations';
import { legalCopy, type LegalTabId } from '../data/legal';
import { LanguageToggle } from './LanguageToggle';
import { KwebLogo } from './KwebLogo';

interface FooterProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  nav: TranslationContent['nav'];
  footer: TranslationContent['footer'];
  servicesList: TranslationContent['services']['catalog'];
  onOpenLegal: (tab: LegalTabId) => void;
}

export function Footer({
  lang,
  onLangChange,
  nav,
  footer,
  servicesList,
  onOpenLegal,
}: FooterProps) {
  const legal = legalCopy[lang];
  const legalTabs: LegalTabId[] = ['terms', 'privacy', 'cookies', 'disclaimer'];
  const links = [
    { href: '#servicos', label: nav.services },
    { href: '#projetos', label: nav.projects },
    { href: '#layouts', label: 'Layouts' },
    { href: '#como-funciona', label: nav.howItWorks },
    { href: '#orcamento', label: nav.quote },
    { href: '#faq', label: nav.faq },
  ];

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0B0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <a
              href="#topo"
              aria-label="Kweb"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-md"
            >
              <KwebLogo markSize={34} wordmarkClassName="text-2xl" />
            </a>
            <p className="mt-3 text-sm text-[#A1A1AA] max-w-xs leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5F5F7] mb-4">
              {footer.navTitle}
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#F5F5F7] mb-4">
              {footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.id}>
                  <a
                    href="#todos-servicos"
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors leading-snug block"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-semibold text-[#F5F5F7] mb-4">
                {footer.socialTitle}
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/25 transition-colors"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#3BFF7A] hover:border-[#3BFF7A]/40 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href="mailto:contato@kweb.studio"
                  aria-label="E-mail"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-white/25 transition-colors"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.8} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5F5F7] mb-2.5">
                {footer.languageTitle}
              </h3>
              <LanguageToggle
                lang={lang}
                onChange={onLangChange}
                ariaLabel={nav.langLabel}
                size="md"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.06] space-y-4">
          <p className="text-xs text-[#8B8B95] leading-relaxed max-w-3xl">
            {legal.footerDisclaimer}
          </p>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#8B8B95]">
            <p>{footer.rights}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalTabs.map((tabId) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => onOpenLegal(tabId)}
                  className="text-[#A1A1AA] hover:text-[#3BFF7A] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
                >
                  {legal.footerLabels[tabId]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
