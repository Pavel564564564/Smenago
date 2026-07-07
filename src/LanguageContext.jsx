import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext(undefined);

const RTL_LANGS = ['he'];

const translations = {
  he: {
    nav: {
      home: 'הבית',
      howItWorks: 'איך זה עובד',
      install: 'התקנה',
    },
    cta: {
      openApp: 'פתח אפליקציה',
    },
    hero: {
      title: 'מצאו משמרת תוך 5 דקות',
      subtitle: 'SmenaGo עוזר לכם למצוא משמרות קרובות אליכם — בלי קורות חיים ובלי ראיונות.',
      ctaPrimary: 'צפו במשמרות',
      ctaSecondary: 'איך מתקינים',
      urgentBadge: 'דחוף',
      cardTitle: 'מלקט/ת במחסן',
      cardLocation: 'תל אביב, במרחק 2.3 ק״מ',
      cardRate: '₪45 לשעה',
      cardPayout: 'תשלום באותו היום',
      cardCta: 'הגישו מועמדות',
    },
    howItWorks: {
      title: 'איך זה עובד',
      subtitle: 'שלושה צעדים למשמרת הראשונה שלכם',
      step1Title: 'בחרו משמרת',
      step1Text: 'עיינו במשמרות פנויות קרובות אליכם, עם תעריף ולו״ז מוצגים מראש',
      step2Title: 'הגישו מועמדות בלחיצה אחת',
      step2Text: 'בלי קורות חיים — פשוט לוחצים על "הגשת מועמדות" וממתינים לאישור',
      step3Title: 'עבדו וקבלו תשלום',
      step3Text: 'השלימו את המשמרת וקבלו תשלום באותו היום',
    },
    footer: {
      tagline: 'מוצאים משמרות מהר יותר משאתם מספיקים להתחרט.',
      legalTitle: 'מידע משפטי',
      terms: 'תנאי שימוש',
      privacy: 'מדיניות פרטיות',
      cookies: 'מדיניות עוגיות',
      contactsTitle: 'צור קשר',
      email: 'support@smenago.com',
      phone: '+972-50-000-0000',
      whatsapp: 'כתבו לנו בוואטסאפ',
      whatsappLink: 'https://wa.me/972500000000',
      rights: '© 2026 SmenaGo. כל הזכויות שמורות.',
    },
    cookie: {
      text: 'אנחנו משתמשים בעוגיות כדי שהאתר יעבוד מהר ונוח יותר עבורכם.',
      accept: 'אישור',
      decline: 'דחייה',
    },
    notFound: {
      title: '404',
      text: 'הדף הזה לא קיים',
      cta: 'חזרה לדף הבית',
    },
  },

  ru: {
    nav: {
      home: 'Главная',
      howItWorks: 'Как это работает',
      install: 'Установка',
    },
    cta: {
      openApp: 'Открыть приложение',
    },
    hero: {
      title: 'Найди смену за 5 минут',
      subtitle: 'SmenaGo — приложение для быстрого поиска подработок и смен рядом с тобой. Без резюме и собеседований.',
      ctaPrimary: 'Смотреть смены',
      ctaSecondary: 'Как установить',
      urgentBadge: 'Срочно',
      cardTitle: 'Комплектовщик на склад',
      cardLocation: 'Тель-Авив, 2.3 км от вас',
      cardRate: '₪45 / час',
      cardPayout: 'Выплата в тот же день',
      cardCta: 'Откликнуться',
    },
    howItWorks: {
      title: 'Как это работает',
      subtitle: 'Три шага между тобой и первой сменой',
      step1Title: 'Выбери смену',
      step1Text: 'Смотри актуальные смены рядом с домом со ставкой и графиком',
      step2Title: 'Откликнись в один клик',
      step2Text: 'Никаких резюме — просто нажми «Откликнуться» и жди подтверждения',
      step3Title: 'Выходи и получай оплату',
      step3Text: 'Отработай смену и получи оплату в тот же день на карту',
    },
    footer: {
      tagline: 'Находим смены быстрее, чем ты успеваешь передумать.',
      legalTitle: 'Информация',
      terms: 'Условия использования',
      privacy: 'Политика конфиденциальности',
      cookies: 'Cookie-файлы',
      contactsTitle: 'Контакты',
      email: 'support@smenago.com',
      phone: '+972-50-000-0000',
      whatsapp: 'Написать в WhatsApp',
      whatsappLink: 'https://wa.me/972500000000',
      rights: '© 2026 SmenaGo. Все права защищены.',
    },
    cookie: {
      text: 'Мы используем cookie-файлы, чтобы сайт работал быстрее и удобнее для вас.',
      accept: 'Принять',
      decline: 'Отклонить',
    },
    notFound: {
      title: '404',
      text: 'Такой страницы не существует',
      cta: 'На главную',
    },
  },

  en: {
    nav: {
      home: 'Home',
      howItWorks: 'How it works',
      install: 'Install',
    },
    cta: {
      openApp: 'Open App',
    },
    hero: {
      title: 'Find a shift in 5 minutes',
      subtitle: 'SmenaGo helps you find gig shifts near you — no resume, no interviews.',
      ctaPrimary: 'Browse shifts',
      ctaSecondary: 'How to install',
      urgentBadge: 'Urgent',
      cardTitle: 'Warehouse Picker',
      cardLocation: 'Tel Aviv, 2.3 km away',
      cardRate: '₪45 / hour',
      cardPayout: 'Same-day payout',
      cardCta: 'Apply now',
    },
    howItWorks: {
      title: 'How it works',
      subtitle: 'Three steps to your first shift',
      step1Title: 'Pick a shift',
      step1Text: 'Browse open shifts near you with pay rate and schedule shown upfront',
      step2Title: 'Apply in one tap',
      step2Text: 'No resume needed — just tap Apply and wait for confirmation',
      step3Title: 'Work and get paid',
      step3Text: 'Complete the shift and get paid the same day',
    },
    footer: {
      tagline: 'Finding shifts faster than you can change your mind.',
      legalTitle: 'Legal',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      contactsTitle: 'Contact',
      email: 'support@smenago.com',
      phone: '+972-50-000-0000',
      whatsapp: 'Message on WhatsApp',
      whatsappLink: 'https://wa.me/972500000000',
      rights: '© 2026 SmenaGo. All rights reserved.',
    },
    cookie: {
      text: 'We use cookies to make the site faster and more convenient for you.',
      accept: 'Accept',
      decline: 'Decline',
    },
    notFound: {
      title: '404',
      text: "This page doesn't exist",
      cta: 'Back to home',
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      howItWorks: 'Comment ça marche',
      install: 'Installation',
    },
    cta: {
      openApp: "Ouvrir l'application",
    },
    hero: {
      title: 'Trouvez une mission en 5 minutes',
      subtitle: "SmenaGo vous aide à trouver des missions près de chez vous — sans CV ni entretien.",
      ctaPrimary: 'Voir les missions',
      ctaSecondary: 'Comment installer',
      urgentBadge: 'Urgent',
      cardTitle: 'Préparateur de commandes',
      cardLocation: 'Tel-Aviv, à 2,3 km',
      cardRate: '45 ₪ / heure',
      cardPayout: 'Paiement le jour même',
      cardCta: 'Postuler',
    },
    howItWorks: {
      title: 'Comment ça marche',
      subtitle: 'Trois étapes avant votre première mission',
      step1Title: 'Choisissez une mission',
      step1Text: "Parcourez les missions disponibles près de chez vous, taux horaire et horaire affichés",
      step2Title: 'Postulez en un clic',
      step2Text: 'Pas besoin de CV — appuyez sur "Postuler" et attendez la confirmation',
      step3Title: 'Travaillez et soyez payé',
      step3Text: 'Effectuez la mission et recevez votre paiement le jour même',
    },
    footer: {
      tagline: "On trouve des missions plus vite que vous ne changez d'avis.",
      legalTitle: 'Informations légales',
      terms: "Conditions d'utilisation",
      privacy: 'Politique de confidentialité',
      cookies: 'Politique de cookies',
      contactsTitle: 'Contact',
      email: 'support@smenago.com',
      phone: '+972-50-000-0000',
      whatsapp: 'Écrire sur WhatsApp',
      whatsappLink: 'https://wa.me/972500000000',
      rights: '© 2026 SmenaGo. Tous droits réservés.',
    },
    cookie: {
      text: 'Nous utilisons des cookies pour rendre le site plus rapide et pratique.',
      accept: 'Accepter',
      decline: 'Refuser',
    },
    notFound: {
      title: '404',
      text: "Cette page n'existe pas",
      cta: "Retour à l'accueil",
    },
  },
};

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLang] = useState('he');

  useEffect(() => {
    const dir = RTL_LANGS.includes(currentLang) ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', currentLang);
    document.body.setAttribute('dir', dir);
  }, [currentLang]);

  const setLang = (lang) => {
    if (translations[lang]) {
      setCurrentLang(lang);
    }
  };

  const value = {
    currentLang,
    setLang,
    t: translations[currentLang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage должен использоваться внутри LanguageProvider');
  }
  return context;
}
