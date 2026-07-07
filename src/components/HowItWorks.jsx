import React from 'react';
import { motion } from 'framer-motion';
import { Search, MousePointerClick, Wallet } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    { icon: Search, title: t.howItWorks.step1Title, text: t.howItWorks.step1Text },
    { icon: MousePointerClick, title: t.howItWorks.step2Title, text: t.howItWorks.step2Text },
    { icon: Wallet, title: t.howItWorks.step3Title, text: t.howItWorks.step3Text },
  ];

  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="font-rubik text-3xl font-bold text-text-primary md:text-4xl">
          {t.howItWorks.title}
        </h2>
        <p className="mt-3 text-lg text-text-secondary">{t.howItWorks.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
              className="rounded-card border border-app-border bg-white p-6 shadow-soft"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-control bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-text-primary">{step.title}</h3>
              <p className="text-sm text-text-secondary">{step.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
