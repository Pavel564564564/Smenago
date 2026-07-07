import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

// Простой переиспользуемый шаблон для страниц Terms/Privacy/Cookies.
// content — объект { title, updated, sections: [{ heading, body }] } для текущего языка.
export default function LegalPage({ content }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-app-bg">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <Link to="/" className="text-sm font-medium text-primary hover:underline">
          ← {t.nav.home}
        </Link>

        <h1 className="mt-6 font-rubik text-3xl font-bold text-text-primary md:text-4xl">
          {content.title}
        </h1>
        <p className="mt-2 text-sm text-text-secondary">{content.updated}</p>

        <div className="mt-10 flex flex-col gap-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-2 text-xl font-semibold text-text-primary">
                {section.heading}
              </h2>
              <p className="text-text-secondary">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
