import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, Zap } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  const scrollToInstruction = () => {
    document.getElementById('pwa-instruction')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24"
    >
      {/* Текстовый блок */}
      <div className="flex flex-col gap-6">
        <h1 className="font-rubik text-4xl font-bold leading-tight text-text-primary md:text-5xl lg:text-6xl">
          {t.hero.title}
        </h1>
        <p className="text-lg text-text-secondary md:text-xl">
          {t.hero.subtitle}
        </p>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            className="rounded-control bg-primary px-8 py-3.5 font-semibold text-white shadow-soft transition-all hover:bg-primary-dark"
          >
            {t.hero.ctaPrimary}
          </button>
          <button
            type="button"
            onClick={scrollToInstruction}
            className="rounded-control border border-app-border px-8 py-3.5 font-semibold text-text-primary transition-all hover:border-primary hover:text-primary"
          >
            {t.hero.ctaSecondary}
          </button>
        </div>
      </div>

      {/* Интерактивный блок: карточка вакансии */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        className="rounded-card border border-app-border bg-white p-6 shadow-soft"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="bg-urgent-gradient inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white">
            <Zap className="h-3.5 w-3.5" />
            {t.hero.urgentBadge}
          </span>
        </div>

        <h3 className="mb-3 text-xl font-bold text-text-primary">
          {t.hero.cardTitle}
        </h3>

        <div className="mb-2 flex items-center gap-2 text-sm text-text-secondary">
          <MapPin className="h-4 w-4 shrink-0 text-primary" />
          <span>{t.hero.cardLocation}</span>
        </div>

        <div className="mb-2 text-2xl font-bold text-text-primary">
          {t.hero.cardRate}
        </div>

        <div className="mb-6 flex items-center gap-2 text-sm text-text-secondary">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
          <span>{t.hero.cardPayout}</span>
        </div>

        <button
          type="button"
          className="w-full rounded-control bg-primary px-6 py-3 font-semibold text-white shadow-soft transition-all hover:bg-primary-dark"
        >
          {t.hero.cardCta}
        </button>
      </motion.div>
    </motion.section>
  );
}
