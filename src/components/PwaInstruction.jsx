import React from 'react';
import { Download, Share, PlusSquare } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

// Простая секция-инструкция по установке PWA.
// При желании можно заменить на пошаговый гид с картинками под iOS/Android.
export default function PwaInstruction() {
  const { t } = useLanguage();

  return (
    <section
      id="pwa-instruction"
      className="mx-auto max-w-3xl px-6 py-16 text-center md:py-24"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-card bg-primary/10 text-primary">
        <Download className="h-8 w-8" />
      </div>

      <h2 className="mt-6 font-rubik text-3xl font-bold text-text-primary">
        {t.nav.install}
      </h2>
      <p className="mt-3 text-text-secondary">{t.hero.ctaSecondary}</p>

      <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
        <div className="rounded-card border border-app-border bg-white p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Share className="h-5 w-5" />
            <span className="font-semibold text-text-primary">iOS (Safari)</span>
          </div>
          <p className="text-sm text-text-secondary">
            Нажмите «Поделиться», затем «На экран «Домой»».
          </p>
        </div>

        <div className="rounded-card border border-app-border bg-white p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <PlusSquare className="h-5 w-5" />
            <span className="font-semibold text-text-primary">Android (Chrome)</span>
          </div>
          <p className="text-sm text-text-secondary">
            Откройте меню (⋮) и выберите «Установить приложение».
          </p>
        </div>
      </div>
    </section>
  );
}
