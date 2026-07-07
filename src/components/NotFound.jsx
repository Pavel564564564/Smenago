import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

// Подключено в src/App.jsx как маршрут "*" (перехватывает любой несуществующий путь)
export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-app-bg px-6 text-center">
      <span className="font-rubik text-6xl font-bold text-primary">{t.notFound.title}</span>
      <p className="max-w-md text-lg text-text-secondary">{t.notFound.text}</p>
      <Link
        to="/"
        className="rounded-control bg-primary px-6 py-3 font-semibold text-white shadow-soft transition-all hover:bg-primary-dark"
      >
        {t.notFound.cta}
      </Link>
    </div>
  );
}
