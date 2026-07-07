import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const legalLinks = [
    { key: 'terms', label: t.footer.terms, to: '/terms' },
    { key: 'privacy', label: t.footer.privacy, to: '/privacy' },
    { key: 'cookies', label: t.footer.cookies, to: '/cookies' },
  ];

  return (
    <footer className="bg-footerBg py-12 text-white/80">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Бренд и слоган */}
          <div className="flex flex-col gap-3">
            <span className="text-lg font-semibold text-white">SmenaGo</span>
            <p className="max-w-xs text-sm text-white/60">{t.footer.tagline}</p>
          </div>

          {/* Правовая информация */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-white/50">
              {t.footer.legalTitle}
            </span>
            <nav className="flex flex-col gap-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.to}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Контакты + WhatsApp */}
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-white/50">
              {t.footer.contactsTitle}
            </span>
            <a
              href={`mailto:${t.footer.email}`}
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{t.footer.email}</span>
            </a>
            <a
              href={`tel:${t.footer.phone}`}
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>{t.footer.phone}</span>
            </a>

            <a
              href={t.footer.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-control bg-[#25D366] px-5 py-2.5 font-semibold text-white shadow-soft transition-all hover:bg-[#1ebc59]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              {t.footer.whatsapp}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40 md:text-left">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
