// Черновик юридических текстов для SmenaGo.
// Это НЕ юридическая консультация — перед публикацией отдайте эти тексты
// юристу для проверки под вашу юрисдикцию (Израиль/ЕС/СНГ и т.д.),
// особенно разделы про обработку персональных данных и оплату труда.

export const legalContent = {
  ru: {
    terms: {
      title: 'Условия использования',
      updated: 'Черновик — требует проверки юристом. Последнее обновление: июль 2026.',
      sections: [
        {
          heading: '1. О сервисе',
          body: 'SmenaGo — платформа, которая соединяет людей, ищущих подработку или смены, с работодателями, которым нужны сотрудники на короткий срок. Мы не являемся работодателем и не гарантируем предоставление работы.',
        },
        {
          heading: '2. Регистрация и отклики',
          body: 'Откликаясь на смену через приложение, вы подтверждаете, что предоставленные вами данные (имя, контакты, опыт) достоверны. Окончательное решение о найме принимает работодатель, разместивший вакансию.',
        },
        {
          heading: '3. Оплата труда',
          body: 'Условия оплаты (ставка, периодичность, способ выплаты) устанавливает работодатель и указывает их в описании смены. SmenaGo не удерживает и не переводит заработную плату от своего имени, если иное не указано отдельно для конкретной смены.',
        },
        {
          heading: '4. Ответственность',
          body: 'SmenaGo прилагает усилия для проверки объявлений, но не несёт ответственности за действия работодателей или соискателей вне платформы. Мы рекомендуем проявлять разумную осторожность при личных встречах и передаче документов.',
        },
        {
          heading: '5. Изменения условий',
          body: 'Мы можем обновлять эти условия по мере развития сервиса. О существенных изменениях мы сообщим в приложении или по email, указанному в вашем профиле.',
        },
      ],
    },
    privacy: {
      title: 'Политика конфиденциальности',
      updated: 'Черновик — требует проверки юристом. Последнее обновление: июль 2026.',
      sections: [
        {
          heading: '1. Какие данные мы собираем',
          body: 'Имя, номер телефона, email, город/геолокацию (для показа смен рядом с вами), а также данные об откликах на смены и историю выполненных смен.',
        },
        {
          heading: '2. Как мы используем данные',
          body: 'Данные используются, чтобы подбирать релевантные смены, связывать вас с работодателем после отклика, присылать уведомления о статусе отклика и улучшать работу сервиса.',
        },
        {
          heading: '3. С кем мы делимся данными',
          body: 'Контактные данные передаются работодателю только после того, как вы откликнулись на его смену. Мы не продаём персональные данные третьим лицам.',
        },
        {
          heading: '4. Хранение и удаление',
          body: 'Вы можете запросить удаление своего аккаунта и связанных данных, написав в поддержку через WhatsApp или email, указанные в футере сайта.',
        },
        {
          heading: '5. Cookie-файлы',
          body: 'Мы используем cookie для базовой аналитики и запоминания выбора языка. Подробности — в Политике cookie-файлов.',
        },
      ],
    },
    cookies: {
      title: 'Политика cookie-файлов',
      updated: 'Черновик — требует проверки юристом. Последнее обновление: июль 2026.',
      sections: [
        {
          heading: '1. Зачем нужны cookie',
          body: 'Cookie-файлы помогают сайту запоминать выбранный язык, показывать корректную версию интерфейса и собирать обезличенную статистику посещений.',
        },
        {
          heading: '2. Какие cookie мы используем',
          body: 'Технически необходимые (язык интерфейса, согласие на cookie) и, при вашем согласии, аналитические (для понимания того, какие страницы полезны пользователям).',
        },
        {
          heading: '3. Управление cookie',
          body: 'Вы можете изменить решение о cookie в любой момент через настройки браузера, очистив локальные данные сайта, или повторно увидев баннер согласия после очистки.',
        },
      ],
    },
  },

  en: {
    terms: {
      title: 'Terms of Service',
      updated: 'Draft — requires legal review. Last updated: July 2026.',
      sections: [
        {
          heading: '1. About the service',
          body: "SmenaGo connects people looking for gig work or shifts with employers who need short-term staff. We are not an employer and don't guarantee that work will be offered.",
        },
        {
          heading: '2. Applications',
          body: 'By applying to a shift through the app, you confirm the information you provide (name, contact details, experience) is accurate. The employer who posted the listing makes the final hiring decision.',
        },
        {
          heading: '3. Pay',
          body: 'Pay terms (rate, frequency, payout method) are set by the employer and shown in the shift listing. SmenaGo does not hold or transfer wages on its own behalf unless stated otherwise for a specific shift.',
        },
        {
          heading: '4. Liability',
          body: 'SmenaGo makes reasonable efforts to review listings but is not responsible for the actions of employers or applicants outside the platform. Use reasonable caution at in-person meetings and when sharing documents.',
        },
        {
          heading: '5. Changes',
          body: 'We may update these terms as the service evolves. We will notify you of material changes in the app or by email on file.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Draft — requires legal review. Last updated: July 2026.',
      sections: [
        {
          heading: '1. Data we collect',
          body: 'Name, phone number, email, city/location (to show nearby shifts), plus your applications and completed shift history.',
        },
        {
          heading: '2. How we use it',
          body: 'To match you with relevant shifts, connect you with an employer after you apply, send status notifications, and improve the service.',
        },
        {
          heading: '3. Who we share it with',
          body: 'Your contact details are shared with an employer only after you apply to their shift. We do not sell personal data to third parties.',
        },
        {
          heading: '4. Retention and deletion',
          body: 'You can request deletion of your account and associated data by contacting support via WhatsApp or email listed in the footer.',
        },
        {
          heading: '5. Cookies',
          body: 'We use cookies for basic analytics and to remember your language choice. See the Cookie Policy for details.',
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      updated: 'Draft — requires legal review. Last updated: July 2026.',
      sections: [
        {
          heading: '1. Why we use cookies',
          body: 'Cookies help the site remember your language choice, show the correct interface, and gather anonymized visit statistics.',
        },
        {
          heading: '2. Cookies we use',
          body: 'Strictly necessary cookies (language, cookie consent) and, with your consent, analytics cookies to understand which pages are useful.',
        },
        {
          heading: '3. Managing cookies',
          body: 'You can change your cookie choice at any time through your browser settings, or by clearing site data to see the consent banner again.',
        },
      ],
    },
  },

  fr: {
    terms: {
      title: "Conditions d'utilisation",
      updated: 'Brouillon — nécessite une revue juridique. Dernière mise à jour : juillet 2026.',
      sections: [
        {
          heading: '1. À propos du service',
          body: "SmenaGo met en relation des personnes cherchant une mission ou une vacation avec des employeurs ayant besoin de personnel à court terme. Nous ne sommes pas un employeur et ne garantissons aucune offre de travail.",
        },
        {
          heading: '2. Candidatures',
          body: "En postulant à une mission via l'application, vous confirmez que les informations fournies (nom, coordonnées, expérience) sont exactes. La décision finale d'embauche appartient à l'employeur ayant publié l'annonce.",
        },
        {
          heading: '3. Rémunération',
          body: "Les conditions de paiement (taux, fréquence, mode de versement) sont fixées par l'employeur et indiquées dans l'annonce. SmenaGo ne détient ni ne transfère de salaire en son nom, sauf mention contraire pour une mission donnée.",
        },
        {
          heading: '4. Responsabilité',
          body: "SmenaGo s'efforce de vérifier les annonces mais n'est pas responsable des actions des employeurs ou candidats en dehors de la plateforme. Restez prudent lors des rencontres en personne et du partage de documents.",
        },
        {
          heading: '5. Modifications',
          body: "Nous pouvons mettre à jour ces conditions à mesure que le service évolue. Nous vous informerons de tout changement important dans l'application ou par email.",
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      updated: 'Brouillon — nécessite une revue juridique. Dernière mise à jour : juillet 2026.',
      sections: [
        {
          heading: '1. Données collectées',
          body: "Nom, numéro de téléphone, email, ville/localisation (pour afficher les missions proches), ainsi que vos candidatures et l'historique des missions effectuées.",
        },
        {
          heading: '2. Utilisation des données',
          body: "Pour vous proposer des missions pertinentes, vous mettre en relation avec un employeur après candidature, vous notifier du statut de votre candidature, et améliorer le service.",
        },
        {
          heading: '3. Partage des données',
          body: "Vos coordonnées ne sont partagées avec un employeur qu'après votre candidature à sa mission. Nous ne vendons pas vos données personnelles à des tiers.",
        },
        {
          heading: '4. Conservation et suppression',
          body: "Vous pouvez demander la suppression de votre compte et des données associées en contactant le support via WhatsApp ou l'email indiqué en pied de page.",
        },
        {
          heading: '5. Cookies',
          body: "Nous utilisons des cookies pour une analyse de base et pour mémoriser votre choix de langue. Voir la Politique de cookies pour plus de détails.",
        },
      ],
    },
    cookies: {
      title: 'Politique de cookies',
      updated: 'Brouillon — nécessite une revue juridique. Dernière mise à jour : juillet 2026.',
      sections: [
        {
          heading: '1. Pourquoi des cookies',
          body: "Les cookies permettent au site de mémoriser votre langue, d'afficher la bonne version de l'interface et de recueillir des statistiques de visite anonymisées.",
        },
        {
          heading: '2. Cookies utilisés',
          body: "Cookies strictement nécessaires (langue, consentement) et, avec votre accord, cookies analytiques pour comprendre quelles pages sont utiles.",
        },
        {
          heading: '3. Gestion des cookies',
          body: "Vous pouvez modifier votre choix à tout moment via les paramètres de votre navigateur, ou en effaçant les données du site pour revoir la bannière de consentement.",
        },
      ],
    },
  },

  he: {
    terms: {
      title: 'תנאי שימוש',
      updated: 'טיוטה — דורשת בדיקה משפטית. עדכון אחרון: יולי 2026.',
      sections: [
        {
          heading: '1. על השירות',
          body: 'SmenaGo מחברת בין אנשים המחפשים משמרות או עבודה זמנית לבין מעסיקים הזקוקים לכוח אדם לטווח קצר. איננו מעסיקים ואיננו מבטיחים הצעת עבודה.',
        },
        {
          heading: '2. הגשת מועמדות',
          body: 'בהגשת מועמדות למשמרת דרך האפליקציה, אתם מאשרים כי הפרטים שסיפקתם (שם, פרטי קשר, ניסיון) מדויקים. ההחלטה הסופית על גיוס נתונה למעסיק שפרסם את המשרה.',
        },
        {
          heading: '3. תשלום',
          body: 'תנאי התשלום (תעריף, תדירות, אופן התשלום) נקבעים על ידי המעסיק ומוצגים בתיאור המשמרת. SmenaGo אינה מחזיקה או מעבירה שכר בשמה, אלא אם צוין אחרת עבור משמרת מסוימת.',
        },
        {
          heading: '4. אחריות',
          body: 'SmenaGo פועלת לבדוק את המודעות אך אינה אחראית לפעולות מעסיקים או מועמדים מחוץ לפלטפורמה. מומלץ לנהוג בזהירות סבירה במפגשים אישיים ובשיתוף מסמכים.',
        },
        {
          heading: '5. שינויים בתנאים',
          body: 'אנו עשויים לעדכן תנאים אלה ככל שהשירות מתפתח. על שינויים מהותיים נודיע באפליקציה או בדוא"ל הרשום בפרופיל שלכם.',
        },
      ],
    },
    privacy: {
      title: 'מדיניות פרטיות',
      updated: 'טיוטה — דורשת בדיקה משפטית. עדכון אחרון: יולי 2026.',
      sections: [
        {
          heading: '1. אילו נתונים אנו אוספים',
          body: 'שם, מספר טלפון, דוא"ל, עיר/מיקום (כדי להציג משמרות קרובות), וכן מועמדויות והיסטוריית משמרות שהושלמו.',
        },
        {
          heading: '2. כיצד אנו משתמשים בנתונים',
          body: 'כדי להתאים לכם משמרות רלוונטיות, לחבר אתכם עם מעסיק לאחר הגשת מועמדות, לשלוח עדכוני סטטוס ולשפר את השירות.',
        },
        {
          heading: '3. עם מי אנו משתפים נתונים',
          body: 'פרטי הקשר שלכם משותפים עם מעסיק רק לאחר שהגשתם מועמדות למשמרת שלו. איננו מוכרים מידע אישי לצדדים שלישיים.',
        },
        {
          heading: '4. שמירה ומחיקה',
          body: 'תוכלו לבקש מחיקת חשבון והנתונים הנלווים אליו על ידי פנייה לתמיכה בוואטסאפ או בדוא"ל המופיעים בתחתית האתר.',
        },
        {
          heading: '5. עוגיות',
          body: 'אנו משתמשים בעוגיות לצורך אנליטיקה בסיסית ולזכירת בחירת השפה שלכם. פרטים נוספים במדיניות העוגיות.',
        },
      ],
    },
    cookies: {
      title: 'מדיניות עוגיות',
      updated: 'טיוטה — דורשת בדיקה משפטית. עדכון אחרון: יולי 2026.',
      sections: [
        {
          heading: '1. למה אנחנו משתמשים בעוגיות',
          body: 'עוגיות מסייעות לאתר לזכור את השפה שבחרתם, להציג את גרסת הממשק הנכונה ולאסוף נתוני ביקור אנונימיים.',
        },
        {
          heading: '2. אילו עוגיות בשימוש',
          body: 'עוגיות חיוניות (שפה, הסכמה לעוגיות) ובכפוף להסכמתכם — עוגיות אנליטיות להבנת אילו עמודים שימושיים.',
        },
        {
          heading: '3. ניהול עוגיות',
          body: 'תוכלו לשנות את בחירתכם בכל עת דרך הגדרות הדפדפן, או על ידי ניקוי נתוני האתר כדי לראות שוב את באנר ההסכמה.',
        },
      ],
    },
  },
};
