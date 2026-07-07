import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const STORAGE_KEY = 'smenago_cookie_consent';

export default function CookieConsent() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setIsVisible(true);
      }
    } catch {
      // localStorage недоступен (приватный режим и т.п.) — просто не показываем баннер повторно в рамках сессии
      setIsVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // игнорируем, если localStorage недоступен
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-app-border bg-white/95 backdrop-blur-md shadow-soft"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-text-secondary">{t.cookie.text}</p>
        </div>

        <div className="flex w-full shrink-0 gap-3 md:w-auto">
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className="flex-1 rounded-control border border-app-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary md:flex-none"
          >
            {t.cookie.decline}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="flex-1 rounded-control bg-primary px-4 py-2 text-sm font-medium text-white shadow-soft transition-all hover:bg-primary-dark md:flex-none"
          >
            {t.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
