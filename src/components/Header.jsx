import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const LANGUAGES = [
  { code: 'he', label: 'עב' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

function LanguageSwitcher({ onSelect }) {
  const { currentLang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLabel = LANGUAGES.find((l) => l.code === currentLang)?.label;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 rounded-control border border-app-border bg-white px-3 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{currentLabel}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 w-24 overflow-hidden rounded-control border border-app-border bg-white shadow-soft rtl:right-auto rtl:left-0"
        >
          {LANGUAGES.map(({ code, label }) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={currentLang === code}
                onClick={() => {
                  setLang(code);
                  setIsOpen(false);
                  onSelect?.();
                }}
                className={`w-full px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-primary/5 hover:text-primary rtl:text-right ${
                  currentLang === code ? 'text-primary' : 'text-text-primary'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { key: 'home', label: t.nav.home, href: '/#home' },
    { key: 'howItWorks', label: t.nav.howItWorks, href: '/#how-it-works' },
    { key: 'install', label: t.nav.install, href: '/#pwa-instruction' },
  ];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-app-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="text-lg font-semibold text-text-primary">SmenaGo</a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <button
            type="button"
            className="rounded-control bg-primary px-5 py-2.5 font-medium text-white shadow-soft transition-all hover:bg-primary-dark"
          >
            {t.cta.openApp}
          </button>
        </div>

        {/* Кнопка бургер-меню — только на мобилке */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="flex items-center justify-center rounded-control p-2 text-text-primary transition-colors hover:bg-black/5 md:hidden"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Мобильная панель */}
      {isMobileMenuOpen && (
        <div className="border-t border-app-border bg-white px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={closeMobileMenu}
                className="text-base font-medium text-text-primary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-4">
            <LanguageSwitcher onSelect={closeMobileMenu} />
            <button
              type="button"
              onClick={closeMobileMenu}
              className="w-full rounded-control bg-primary px-5 py-2.5 font-medium text-white shadow-soft transition-all hover:bg-primary-dark"
            >
              {t.cta.openApp}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
