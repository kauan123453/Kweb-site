import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, TranslationContent } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';
import { KwebLogo } from './KwebLogo';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: TranslationContent['nav'];
}

export function Header({ lang, onLangChange, t }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const links = [
    { href: '#servicos', label: t.services },
    { href: '#projetos', label: t.projects },
    { href: '#como-funciona', label: t.howItWorks },
    { href: '#orcamento', label: t.quote },
    { href: '#faq', label: t.faq },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#0B0B0D]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0B0B0D]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean Brand Logo */}
        <a
          href="#topo"
          aria-label="Kweb"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-md"
        >
          <KwebLogo markSize={30} wordmarkClassName="text-xl" />
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label={lang === 'pt' ? 'Navegação principal' : 'Primary navigation'}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#3BFF7A]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <LanguageToggle
            lang={lang}
            onChange={onLangChange}
            ariaLabel={t.langLabel}
          />
          <a
            href="#orcamento"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-md bg-[#3BFF7A] text-[#06130A] text-xs font-semibold tracking-[0.01em] hover:bg-[#62FF94] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
          >
            {t.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-white/10 text-[#F5F5F7] hover:bg-white/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3BFF7A]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/[0.08] bg-[#0B0B0D] px-5 pt-4 pb-6">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] text-base font-medium text-[#D4D4D8] hover:text-[#F5F5F7] border-b border-white/[0.06] last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#orcamento"
            onClick={() => setMenuOpen(false)}
            className="mt-5 inline-flex w-full items-center justify-center min-h-[46px] px-5 rounded-md bg-[#3BFF7A] text-[#06130A] text-sm font-semibold hover:bg-[#62FF94] transition-colors"
          >
            {t.cta}
          </a>
        </div>
      )}
    </header>
  );
}
