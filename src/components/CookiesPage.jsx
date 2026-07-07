import React from 'react';
import { useLanguage } from '../LanguageContext';
import { legalContent } from '../legalContent';
import LegalPage from './LegalPage';

export default function CookiesPage() {
  const { currentLang } = useLanguage();
  return <LegalPage content={legalContent[currentLang].cookies} />;
}
