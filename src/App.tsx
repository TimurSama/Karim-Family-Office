import { useEffect, useMemo, useState } from 'react'
import logoImage from '../logo.png'

type Theme = 'light' | 'dark'
type Language = 'ar' | 'en' | 'ru'
type Screen =
  | 'splash'
  | 'guest'
  | 'presentation'
  | 'dashboard'
  | 'portfolio'
  | 'history'
  | 'donations'
  | 'documents'
  | 'transfers'
  | 'support'
  | 'settings'

type Localized = {
  ar: string
  en: string
  ru: string
}

type ModalSection = {
  heading?: Localized
  text: Localized
}

type PresentationBlock = {
  id: string
  title: Localized
  summary: Localized
  visual: Localized
  buttonLabel?: Localized
  details: ModalSection[]
  quotes?: Array<{ text: Localized; source: Localized }>
  steps?: Localized[]
  chart?: Localized
}

const guestCardsContent: Array<{ title: Localized; body: Localized }> = [
  {
    title: {
      ar: 'تحليل شامل للمحفظة',
      en: 'Comprehensive Portfolio',
      ru: 'Комплексный обзор портфеля',
    },
    body: {
      ar: 'رؤية فورية للأوقاف، الاستثمارات المباشرة، والسيولة مع قياسات المخاطر.',
      en: 'Immediate view of endowments, direct investments, liquidity, and risk metrics.',
      ru: 'Мгновенная картина вакфов, прямых вложений, ликвидности и показателей риска.',
    },
  },
  {
    title: {
      ar: 'تقارير فاخرة جاهزة للمجلس العائلي',
      en: 'Board-ready Reporting',
      ru: 'Отчёты уровня семейного совета',
    },
    body: {
      ar: 'نماذج تقارير ثرية بأسلوب مخطوط مع ترجمة فورية للعربية والإنجليزية.',
      en: 'Rich report templates styled like illuminated manuscripts with instant bilingual toggles.',
      ru: 'Богатые шаблоны отчётов в стиле рукописей с мгновенным переключением языков.',
    },
  },
  {
    title: {
      ar: 'روح العطاء',
      en: 'Spirit of Giving',
      ru: 'Дух благотворительности',
    },
    body: {
      ar: 'تابع مبادرات التعليم والرحمة والبيئة مع توثيق للأثر وآليات التبرع.',
      en: 'Track education, mercy, and environmental initiatives with impact documentation and giving tools.',
      ru: 'Следите за инициативами в образовании, заботе и экологии с фиксацией эффекта и инструментами пожертвований.',
    },
  },
]

const insightsContent: Localized[] = [
  {
    ar: 'زيادة مراكز السلع الوقفية يوفر تحوطًا طبيعيًا للتضخم.',
    en: 'Raising endowment-backed commodities increases the natural hedge against inflation.',
    ru: 'Увеличение доли вакфных товаров усиливает природную защиту от инфляции.',
  },
  {
    ar: 'مشروع منح التعليم حقق معدل التزام عالٍ مع شركاء جدد.',
    en: 'Education grants initiative achieved heightened engagement with new partners.',
    ru: 'Программа образовательных грантов показала высокий уровень вовлечённости новых партнёров.',
  },
  {
    ar: 'اقتراح إعادة توازن يرفع النقد الحر إلى 12٪ خلال 30 يومًا.',
    en: 'Rebalancing proposal elevates free cash to 12% within 30 days.',
    ru: 'Предложенная ребалансировка повышает долю свободной ликвидности до 12% в течение 30 дней.',
  },
]

const LanguageIcon = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    role="presentation"
  >
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M12 3.5c2.25 2.04 3.5 5.03 3.5 8.5s-1.25 6.46-3.5 8.5m0-17c-2.25 2.04-3.5 5.03-3.5 8.5s1.25 6.46 3.5 8.5M5.5 12h13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const ThemeIcon = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    role="presentation"
  >
    <path
      d="M12 4.2a7.8 7.8 0 1 0 7.8 7.8 6.4 6.4 0 0 1-7.8-7.8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 1.8v1.6m0 17.2v1.6M4.2 12H2.6m18.8 0h-1.6m-2.37-6.63.9-.9m-11.86 11.86.9-.9m0-10.06-.9-.9m11.86 11.86-.9-.9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
)

const translations: Record<
  Language,
  {
    brand: string
    brandSubtitle: string
    splashTitle: string
    splashSubtitle: string
    splashTagline: string
    splashDescription: string
    languageLabel: string
    themeLabel: string
    themeLight: string
    themeDark: string
    enterGuest: string
    enterSecure: string
    guestHeading: string
    guestDescription: string
    guestCards: Array<{ title: Localized; body: Localized }>
    notifications: string
    quickLinks: string
    fundName: string
    presentationTitle: string
    presentationIntro: string
    totalAssets: string
    growthSince: string
    insightsTitle: string
    insights: Localized[]
    openGuest: string
    primaryNavigation: Record<
      Exclude<Screen, 'splash' | 'guest'>,
      { label: string; description: string }
    >
    portfolioTabs: Record<'direct' | 'venture' | 'research', string>
    moreDetails: string
    close: string
    menu: string
    languageIconLabel: string
    themeIconLabel: string
    startPresentation: string
    enterDemo: string
    filtersTitle: string
    historyTitle: string
    historyExport: string
    historyLink: string
    historyFilters: {
      range: string
      amount: string
      type: string
      search: string
    }
    donationsTitle: string
    donationsSubtitle: string
    documentsTitle: string
    documentsSubtitle: string
    supportTitle: string
    supportSubtitle: string
    transfersTitle: string
    transfersSubtitle: string
    settingsTitle: string
    settingsSubtitle: string
    backToSplash: string
    simulatedLogin: string
    donate: string
    scheduleDonation: string
    pdfExport: string
    openReport: string
    viewDocument: string
    switchLanguage: string
    switchTheme: string
    regularDonation: string
    confirmTransfer: string
    startChat: string
    callUs: string
    faqTitle: string
    knowledgeBase: string
    emptyState: string
    guestAction: string
  }
> = {
  ar: {
    brand: 'مكتب كريم العائلي',
    brandSubtitle: 'حكمة الأجداد، ابتكار الحاضر',
    splashTitle: 'منصة الأسرة المباركة',
    splashSubtitle:
      'إدارة الثروة والعمل الخيري في تجربة واحدة موقرة تستلهم روح القرآن الكريم.',
    splashTagline: 'محبةٌ تجمع العائلة، وبركةُ الله تحفظ الأمانة وتورث الثراء.',
    splashDescription: 'مصرفٌ عائلي، صندوقٌ استثماري، ومركزُ قرارٍ موحّدٌ للأجيال.',
    languageLabel: 'اللغة',
    themeLabel: 'السمة',
    themeLight: 'صفحة من مخطوط قديم',
    themeDark: 'ليل مخملي مع حروف ذهبية',
    enterGuest: 'استعراض تجريبي',
    enterSecure: 'تسجيل الدخول',
    guestHeading: 'جولة تعريفية',
    guestDescription:
      'استكشف كيف توحد المنصة بين القرارات الاستثمارية والالتزام العائلي بالقيم، دون الوصول إلى بيانات خاصة.',
    guestCards: guestCardsContent,
    notifications: 'الإشعارات',
    quickLinks: 'روابط سريعة',
    fundName: 'الصندوق العائلي',
    presentationTitle: 'رحلة القيم والاستثمار',
    presentationIntro:
      'استعرضوا خلاصة رؤية الصندوق، وكيف تتكامل قيم القرآن مع أدوات الاقتصاد المعاصر لضمان استدامة الكيان العائلي.',
    totalAssets: 'إجمالي الأصول',
    growthSince: 'التغير منذ بداية العام',
    insightsTitle: 'ومضات استراتيجية',
    insights: insightsContent,
    openGuest: 'العودة إلى الجولة التعريفية',
    primaryNavigation: {
      presentation: {
        label: 'الرؤية والرحلة',
        description: 'عرض موجز للقيم، الاستثمار، والأمان للعائلة.',
      },
      dashboard: {
        label: 'لوحة الرئيسية',
        description: 'نظرة سريعة على الأصول والرسائل الهامة.',
      },
      portfolio: {
        label: 'المحفظة',
        description: 'حالة الحزم الاستثمارية والتقارير التحليلية.',
      },
      history: {
        label: 'سجل العمليات',
        description: 'جميع التحركات المالية والتحويلات.',
      },
      donations: {
        label: 'العطاء الخيري',
        description: 'مشاريع الوقف والتأثير الاجتماعي.',
      },
      documents: {
        label: 'المستندات',
        description: 'المواثيق، السياسات، والوثائق القانونية.',
      },
      support: {
        label: 'الدعم',
        description: 'تواصل مباشر مع فريق UNICAP وخبراء الصندوق.',
      },
      transfers: {
        label: 'التحويلات',
        description: 'إدارة التحويلات والملاءة والسيولة.',
      },
      settings: {
        label: 'الإعدادات',
        description: 'الملف الشخصي، الأمان، والوصول العائلي.',
      },
    },
    portfolioTabs: {
      direct: 'استثمارات مباشرة',
      venture: 'مشاريع ناشئة',
      research: 'دراسات وبحوث',
    },
    moreDetails: 'تفاصيل أكثر',
    close: 'إغلاق',
    menu: 'القائمة',
    languageIconLabel: 'تبديل اللغة',
    themeIconLabel: 'تبديل السمة',
    startPresentation: 'بدء العرض التعريفي',
    enterDemo: 'دخول العرض التعريفي',
    filtersTitle: 'خيارات الفرز والتصفية',
    historyTitle: 'سجل العمليات',
    historyExport: 'تصدير PDF',
    historyLink: 'رابط التقرير المفصل',
    historyFilters: {
      range: 'الفترة',
      amount: 'القيم',
      type: 'نوع العملية',
      search: 'بحث عن كلمة مفتاحية',
    },
    donationsTitle: 'العطاء والوقف',
    donationsSubtitle:
      'التزم ببرامج التعليم، الإغاثة، والبيئة تحت إشراف مجلس العائلة.',
    documentsTitle: 'المستندات المرجعية',
    documentsSubtitle:
      'الأطر القانونية والأخلاقية متاحة بلغتين مع إشارات إلى المصادر الشرعية.',
    supportTitle: 'الدعم والشراكة',
    supportSubtitle:
      'فريق UNICAP متاح 24/7 باللغتين مع حلول فورية واستشارات شخصية.',
    transfersTitle: 'التحويلات والسحب',
    transfersSubtitle:
      'ضبط التدفقات المالية ضمن الضوابط الشرعية والتنظيمية.',
    settingsTitle: 'الملف والإعدادات',
    settingsSubtitle:
      'خصص تجربة العائلة، إدارة الأمان وتوزيع الصلاحيات بين الأعضاء.',
    backToSplash: 'العودة إلى شاشة الترحيب',
    simulatedLogin: 'دخول تجريبي كامل',
    donate: 'التبرع الآن',
    scheduleDonation: 'جدولة تبرع دوري',
    pdfExport: 'تحميل PDF',
    openReport: 'عرض التقرير',
    viewDocument: 'عرض الوثيقة',
    switchLanguage: 'تبديل اللغة',
    switchTheme: 'تبديل السمة',
    regularDonation: 'تفعيل التبرع التلقائي',
    confirmTransfer: 'تأكيد التحويل الثنائي',
    startChat: 'بدء محادثة',
    callUs: 'الاتصال المباشر',
    faqTitle: 'الأسئلة الشائعة',
    knowledgeBase: 'قاعدة المعرفة',
    emptyState: 'سيظهر المحتوى هنا بعد اختيار عنصر من القائمة.',
    guestAction: 'متابعة الجولة',
  },
  en: {
    brand: 'Karim Family Office',
    brandSubtitle: 'Ancestral wisdom, present innovation',
    splashTitle: 'The Blessed Family Platform',
    splashSubtitle:
      'A reverent experience that unites wealth stewardship and giving, inspired by the Holy Quran.',
    splashTagline:
      "Family love under Allah's blessing, honoring compassion, prosperity, and respect.",
    splashDescription:
      'A family bank, investment fund, and decision center gathered into one sanctified space.',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    themeLight: 'Antiqued parchment glow',
    themeDark: 'Velvet night with golden glyphs',
    enterGuest: 'Explore Demo',
    enterSecure: 'Sign In',
    guestHeading: 'Guided Tour',
    guestDescription:
      'Discover how the platform harmonizes investment governance with family values without exposing personal data.',
    guestCards: guestCardsContent,
    notifications: 'Notifications',
    quickLinks: 'Quick Links',
    fundName: 'Family Foundation',
    presentationTitle: 'Vision & Journey',
    presentationIntro:
      'Experience a curated storyline that unites Quranic wisdom with modern investment practice across themed chapters.',
    totalAssets: 'Total Assets',
    growthSince: 'Performance YTD',
    insightsTitle: 'Strategic Highlights',
    insights: insightsContent,
    openGuest: 'Return to demo tour',
    primaryNavigation: {
      presentation: {
        label: 'Vision & Journey',
        description: 'Guided overview of values, investments, and safeguards.',
      },
      dashboard: {
        label: 'Home Overview',
        description: 'Instant view of assets and priority messages.',
      },
      portfolio: {
        label: 'Portfolio',
        description: 'Investment suites, analytics, and research insights.',
      },
      history: {
        label: 'Transaction History',
        description: 'Complete cash flows and reallocations.',
      },
      donations: {
        label: 'Giving & Endowments',
        description: 'Charitable initiatives and giving plans.',
      },
      documents: {
        label: 'Documents',
        description: 'Charters, policies, and legal agreements.',
      },
      support: {
        label: 'Support',
        description: '24/7 access to UNICAP advisors and concierge team.',
      },
      transfers: {
        label: 'Transfers',
        description: 'Capital calls, distributions, and liquidity.',
      },
      settings: {
        label: 'Settings',
        description: 'Profile, security, and family access controls.',
      },
    },
    portfolioTabs: {
      direct: 'Direct Investments',
      venture: 'Venture & Innovation',
      research: 'Research & Briefings',
    },
    moreDetails: 'Explore details',
    close: 'Close',
    menu: 'Menu',
    languageIconLabel: 'Toggle language',
    themeIconLabel: 'Toggle theme',
    startPresentation: 'Start guided presentation',
    enterDemo: 'Enter guided tour',
    filtersTitle: 'Filters & Sorting',
    historyTitle: 'Transaction Ledger',
    historyExport: 'Export PDF',
    historyLink: 'Request detailed link',
    historyFilters: {
      range: 'Date range',
      amount: 'Amounts',
      type: 'Type',
      search: 'Keyword search',
    },
    donationsTitle: 'Philanthropy & Waqf',
    donationsSubtitle:
      'Commit to education, relief, and environmental programs under the family council.',
    documentsTitle: 'Reference Documents',
    documentsSubtitle:
      'Legal and moral frameworks with bilingual presentation and scriptural footnotes.',
    supportTitle: 'Support & Partnership',
    supportSubtitle:
      'UNICAP specialists available day and night with bilingual concierge service.',
    transfersTitle: 'Transfers & Withdrawals',
    transfersSubtitle:
      'Manage flows within regulatory, ethical, and Sharia guidelines.',
    settingsTitle: 'Profile & Preferences',
    settingsSubtitle:
      'Tailor the family experience, security posture, and delegated roles.',
    backToSplash: 'Back to welcome',
    simulatedLogin: 'Enter full demo',
    donate: 'Donate now',
    scheduleDonation: 'Schedule recurring gift',
    pdfExport: 'Download PDF',
    openReport: 'Open report',
    viewDocument: 'View document',
    switchLanguage: 'Toggle language',
    switchTheme: 'Toggle theme',
    regularDonation: 'Enable automatic giving',
    confirmTransfer: 'Confirm dual approval',
    startChat: 'Start chat',
    callUs: 'Call us',
    faqTitle: 'FAQs',
    knowledgeBase: 'Knowledge base',
    emptyState: 'Content will appear once you select a section.',
    guestAction: 'Continue tour',
  },
  ru: {
    brand: 'Karim Family Office',
    brandSubtitle: 'Мудрость предков, новаторство настоящего',
    splashTitle: 'Благословенная семейная платформа',
    splashSubtitle:
      'Бережное управление богатством и благотворительностью в духе Корана и семейных ценностей.',
    splashTagline: 'Любовь семьи под покровом Аллаха, уважение, благотворительность и достаток.',
    splashDescription:
      'Фамильный банк, инвестиционный фонд и центр решений в едином уважаемом пространстве.',
    languageLabel: 'Язык',
    themeLabel: 'Тема',
    themeLight: 'Антикварное сияние пергамента',
    themeDark: 'Бархатная ночь с золотыми символами',
    enterGuest: 'Посмотреть демо',
    enterSecure: 'Войти',
    guestHeading: 'Обзор возможностей',
    guestDescription:
      'Узнайте, как платформа объединяет инвестиционное управление и семейные ценности без раскрытия личных данных.',
    guestCards: guestCardsContent,
    notifications: 'Уведомления',
    quickLinks: 'Быстрые переходы',
    fundName: 'Семейный фонд',
    presentationTitle: 'Ценности и путь',
    presentationIntro:
      'Окунитесь в историю, где мудрость Корана соединяется с современным управлением капиталом и семейным служением.',
    totalAssets: 'Совокупные активы',
    growthSince: 'Доходность с начала года',
    insightsTitle: 'Стратегические идеи',
    insights: insightsContent,
    openGuest: 'Вернуться к демо-обзору',
    primaryNavigation: {
      presentation: {
        label: 'Видение и путь',
        description: 'Краткий обзор ценностей, инвестиций и механизмов защиты.',
      },
      dashboard: {
        label: 'Главная',
        description: 'Мгновенный обзор активов и ключевых сообщений.',
      },
      portfolio: {
        label: 'Портфель',
        description: 'Инвестиционные пакеты, аналитика и исследования.',
      },
      history: {
        label: 'История',
        description: 'Полный журнал движений средств и перераспределений.',
      },
      donations: {
        label: 'Благотворительность',
        description: 'Проекты ваqф и социальные инициативы.',
      },
      documents: {
        label: 'Документы',
        description: 'Уставы, политики и юридические соглашения.',
      },
      support: {
        label: 'Поддержка',
        description: 'Доступ к команде UNICAP и консьерж-службе 24/7.',
      },
      transfers: {
        label: 'Переводы',
        description: 'Капитал, ликвидность и распределение потоков.',
      },
      settings: {
        label: 'Настройки',
        description: 'Профиль, безопасность и доступ членов семьи.',
      },
    },
    portfolioTabs: {
      direct: 'Прямые инвестиции',
      venture: 'Венчур и инновации',
      research: 'Исследования и обзоры',
    },
    moreDetails: 'Подробнее',
    close: 'Закрыть',
    menu: 'Меню',
    languageIconLabel: 'Сменить язык',
    themeIconLabel: 'Переключить тему',
    startPresentation: 'Начать презентацию',
    enterDemo: 'Войти в демо',
    filtersTitle: 'Фильтры и сортировка',
    historyTitle: 'История операций',
    historyExport: 'Экспорт PDF',
    historyLink: 'Запросить детальный отчёт',
    historyFilters: {
      range: 'Период',
      amount: 'Суммы',
      type: 'Тип операции',
      search: 'Поиск по ключевому слову',
    },
    donationsTitle: 'Пожертвования и вакф',
    donationsSubtitle:
      'Поддерживайте программы образования, помощи и экологии под руководством семейного совета.',
    documentsTitle: 'Документы',
    documentsSubtitle:
      'Правовые и нравственные принципы в двух языковых версиях с ссылками на священные источники.',
    supportTitle: 'Поддержка и партнёрство',
    supportSubtitle:
      'Команда UNICAP доступна круглосуточно на обоих языках и предоставляет персональные консультации.',
    transfersTitle: 'Переводы и вывод',
    transfersSubtitle:
      'Управляйте потоками капитала в соответствии с нормами регуляторов и принципами шариата.',
    settingsTitle: 'Профиль и настройки',
    settingsSubtitle:
      'Настройте семейный опыт, безопасность и распределение ролей между участниками.',
    backToSplash: 'Назад к приветствию',
    simulatedLogin: 'Перейти к полной демо-версии',
    donate: 'Пожертвовать',
    scheduleDonation: 'Настроить регулярное пожертвование',
    pdfExport: 'Скачать PDF',
    openReport: 'Открыть отчёт',
    viewDocument: 'Просмотр документа',
    switchLanguage: 'Изменить язык',
    switchTheme: 'Изменить тему',
    regularDonation: 'Включить авто-пожертвования',
    confirmTransfer: 'Подтвердить перевод',
    startChat: 'Начать чат',
    callUs: 'Позвонить нам',
    faqTitle: 'Частые вопросы',
    knowledgeBase: 'База знаний',
    emptyState: 'Содержимое появится после выбора раздела.',
    guestAction: 'Продолжить тур',
  },
}

const notifications: Array<{ id: string; message: Localized; time: Localized }> = [
  {
    id: 'notif-1',
    message: {
      ar: 'تم إقفال استثمار الوقف الزراعي مع عائد 9.1٪ فوق المستهدف.',
      en: 'Agricultural waqf allocation closed with a 9.1% outperformance.',
      ru: 'Завершено размещение сельскохозяйственного вакфа с превышением цели на 9,1%.',
    },
    time: {
      ar: 'قبل 3 ساعات',
      en: '3 hours ago',
      ru: '3 часа назад',
    },
  },
  {
    id: 'notif-2',
    message: {
      ar: 'مذكرة استثمارية جديدة حول الفرص المتوافقة في الطاقة النظيفة.',
      en: 'New investment memo on Sharia-compliant clean energy opportunities.',
      ru: 'Новая инвестмемо о шариат-совместимых возможностях в чистой энергетике.',
    },
    time: {
      ar: 'اليوم',
      en: 'Today',
      ru: 'Сегодня',
    },
  },
  {
    id: 'notif-3',
    message: {
      ar: 'تذكير: مراجعة الربع القادم مع مجلس العائلة بتاريخ 12 جمادى الأولى.',
      en: 'Reminder: Next family council review on 12 Jumada al-Awwal.',
      ru: 'Напоминание: следующая встреча семейного совета 12 Джумада аль-уля.',
    },
    time: {
      ar: 'أمس',
      en: 'Yesterday',
      ru: 'Вчера',
    },
  },
]

const investmentSuites = [
  {
    id: 'real-estate',
    name: {
      ar: 'محفظة الأوقاف العقارية',
      en: 'Endowment Real Estate Suite',
      ru: 'Портфель вакф-недвижимости',
    },
    performance: '+8.2%',
    horizon: {
      ar: 'أفق 5 سنوات',
      en: '5-year horizon',
      ru: 'Горизонт 5 лет',
    },
    risk: {
      ar: 'مخاطر متوازنة',
      en: 'Balanced risk',
      ru: 'Сбалансированный риск',
    },
    summary: {
      ar: 'أصول مدعومة بعقود إيجار طويلة في مدن مقدسة، مع توزيع ربعي.',
      en: 'Assets backed by long-lease properties in sacred cities with quarterly distributions.',
      ru: 'Активы, обеспеченные долгосрочными арендами в священных городах с квартальными распределениями.',
    },
    allocation: 62,
  },
  {
    id: 'sukuk',
    name: {
      ar: 'سندات صكوك التنمية',
      en: 'Development Sukuk Ladder',
      ru: 'Лестница сукук развития',
    },
    performance: '+4.6%',
    horizon: {
      ar: 'أفق 3 سنوات',
      en: '3-year horizon',
      ru: 'Горизонт 3 года',
    },
    risk: {
      ar: 'مخاطر منخفضة',
      en: 'Low risk',
      ru: 'Низкий риск',
    },
    summary: {
      ar: 'صكوك حكومية وشبه حكومية مرتبطة بمشاريع البنية التحتية والتعليم.',
      en: 'Government and quasi-government sukuk tied to infrastructure and education projects.',
      ru: 'Государственные и квазигосударственные сукук, связанные с инфраструктурными и образовательными проектами.',
    },
    allocation: 24,
  },
  {
    id: 'growth',
    name: {
      ar: 'صندوق النمو العائلي',
      en: 'Family Growth Ventures',
      ru: 'Семейные венчурные активы',
    },
    performance: '+18.9%',
    horizon: {
      ar: 'أفق 7 سنوات',
      en: '7-year horizon',
      ru: 'Горизонт 7 лет',
    },
    risk: {
      ar: 'مخاطر عالية مدارة',
      en: 'Managed high growth',
      ru: 'Управляемый высокий рост',
    },
    summary: {
      ar: 'مزيج من التكنولوجيا الصحية، تقنيات المياه، والخدمات التعليمية.',
      en: 'Blend of health-tech, water technologies, and education services.',
      ru: 'Смесь здравоохранительных технологий, решений в области воды и образовательных сервисов.',
    },
    allocation: 14,
  },
]

const directInvestments: Array<{
  id: string
  title: Localized
  region: Localized
  allocation: string
  forecast: string
  description: Localized
}> = [
  {
    id: 'makkah',
    title: {
      ar: 'مجمع ضيافة بمكة المكرمة',
      en: 'Makkah Hospitality Complex',
      ru: 'Гостиничный комплекс в Мекке',
    },
    region: {
      ar: 'المملكة العربية السعودية',
      en: 'Kingdom of Saudi Arabia',
      ru: 'Королевство Саудовская Аравия',
    },
    allocation: '18%',
    forecast: '+11.4%',
    description: {
      ar: 'توسعة عقارية لخدمة الحجاج مع ضمان طويل الأجل من مشغل معتمد.',
      en: 'Pilgrim-focused expansion with long-term guarantee from a certified operator.',
      ru: 'Расширение инфраструктуры для паломников с долгосрочной гарантией сертифицированного оператора.',
    },
  },
  {
    id: 'date-orchards',
    title: {
      ar: 'بساتين نخيل عضوية',
      en: 'Organic Date Orchards',
      ru: 'Органические финиковые сады',
    },
    region: {
      ar: 'المدينة المنورة',
      en: 'Al-Madinah Region',
      ru: 'Регион Медины',
    },
    allocation: '9%',
    forecast: '+7.2%',
    description: {
      ar: 'تنويع في الأصول الزراعية مع استخدام تقنيات تنقيط ذكية للحفاظ على المياه.',
      en: 'Agricultural diversification using smart drip irrigation to conserve water.',
      ru: 'Диверсификация сельхозактивов с применением умного капельного орошения для экономии воды.',
    },
  },
]

const ventureInvestments: Array<{
  id: string
  title: Localized
  focus: Localized
  stage: string
  allocation: string
  description: Localized
}> = [
  {
    id: 'edutech',
    title: {
      ar: 'منصة تعليم متكاملة',
      en: 'Holistic Learning Platform',
      ru: 'Комплексная образовательная платформа',
    },
    focus: {
      ar: 'الذكاء الاصطناعي للتوجيه الشخصي',
      en: 'AI-enabled personalised tutoring',
      ru: 'ИИ для персонального наставничества',
    },
    stage: 'Series B',
    allocation: '6%',
    description: {
      ar: 'شراكة مع وزير سابق للتعليم لتوسعة الوصول إلى 12 دولة.',
      en: 'Partnered with a former minister of education to expand into 12 countries.',
      ru: 'Партнёрство с бывшим министром образования для выхода в 12 стран.',
    },
  },
  {
    id: 'water',
    title: {
      ar: 'حلول تحلية بالطاقة الشمسية',
      en: 'Solar Desalination Solutions',
      ru: 'Солнечные решения опреснения',
    },
    focus: {
      ar: 'تقنيات المياه النظيفة',
      en: 'Clean water technologies',
      ru: 'Технологии чистой воды',
    },
    stage: 'Series A',
    allocation: '5%',
    description: {
      ar: 'مبادرة لخفض تكلفة التحلية بنسبة 28٪ خلال ثلاث سنوات.',
      en: 'Initiative to cut desalination costs by 28% within three years.',
      ru: 'Инициатива по снижению стоимости опреснения на 28% в течение трёх лет.',
    },
  },
]

const researchBriefs: Array<{
  id: string
  title: Localized
  summary: Localized
  author: string
  published: string
}> = [
  {
    id: 'clean-energy',
    title: {
      ar: 'الطاقة النظيفة المتوافقة مع مقاصد الشريعة',
      en: 'Sharia-aligned Clean Energy Outlook',
      ru: 'Перспективы шариат-совместимой чистой энергетики',
    },
    summary: {
      ar: 'تقييم الفرص في تخزين الطاقة وتوليدها مع تحليل المخاطر الجيوسياسية.',
      en: 'Assessment of storage and generation opportunities with geopolitical risk mapping.',
      ru: 'Оценка возможностей хранения и генерации энергии с картированием геополитических рисков.',
    },
    author: 'UNICAP Research Desk',
    published: '2025-10-12',
  },
  {
    id: 'family-governance',
    title: {
      ar: 'حوكمة العائلة في ضوء الأوقاف الحديثة',
      en: 'Family Governance through Modern Awqaf',
      ru: 'Семейное управление через современные вакфы',
    },
    summary: {
      ar: 'كيف يدعم الوقف أهداف التماسك الاجتماعي وتمرير القيم عبر الأجيال.',
      en: 'How awqaf structures reinforce cohesion and intergenerational values.',
      ru: 'Как структуры вакфа укрепляют сплочённость и передают ценности между поколениями.',
    },
    author: 'Dr. Aisha Al-Harthi',
    published: '2025-09-28',
  },
]

const historyLedger: Array<{
  id: string
  date: string
  type: Localized
  amount: string
  details: Localized
}> = [
  {
    id: 'hist-1',
    date: '2025-10-30',
    type: {
      ar: 'توزيع أرباح',
      en: 'Distribution',
      ru: 'Выплата дохода',
    },
    amount: 'USD 1.2M',
    details: {
      ar: 'عائد ربع سنوي من محفظة الأوقاف العقارية.',
      en: 'Quarterly yield from the Endowment Real Estate Suite.',
      ru: 'Квартальный доход портфеля вакф-недвижимости.',
    },
  },
  {
    id: 'hist-2',
    date: '2025-10-12',
    type: {
      ar: 'تحويل خيري',
      en: 'Charitable transfer',
      ru: 'Благотворительный перевод',
    },
    amount: 'USD 250K',
    details: {
      ar: 'دعم مبادرة المنح التعليمية للموهوبين.',
      en: 'Support for the gifted education grant programme.',
      ru: 'Поддержка программы образовательных грантов для одарённых.',
    },
  },
  {
    id: 'hist-3',
    date: '2025-09-21',
    type: {
      ar: 'إعادة توازن',
      en: 'Rebalancing',
      ru: 'Ребалансировка',
    },
    amount: 'USD 3.7M',
    details: {
      ar: 'بيع جزئي لسندات صكوك وإعادة توجيه إلى مشروع الطاقة النظيفة.',
      en: 'Partial sukuk divestment redirected to clean energy venture.',
      ru: 'Частичная продажа сукук и перераспределение в проект чистой энергетики.',
    },
  },
]

const givingProjects: Array<{
  id: string
  title: Localized
  focus: Localized
  goal: string
  impact: Localized
  report: Localized
}> = [
  {
    id: 'education',
    title: {
      ar: 'منح التعليم المتفوق',
      en: 'Excellence Education Grants',
      ru: 'Гранты на выдающееся образование',
    },
    focus: {
      ar: 'تمويل 120 طالبًا في العلوم والطب.',
      en: 'Funding 120 scholars in science and medicine.',
      ru: 'Финансирование 120 студентов в области науки и медицины.',
    },
    goal: 'USD 3.0M',
    impact: {
      ar: '94٪ معدل التزام، مع برامج توجيه عائلية للطلبة.',
      en: '94% retention with family-led mentorship circles.',
      ru: '94% удержания благодаря семейным программам наставничества.',
    },
    report: {
      ar: 'تقرير الأثر للعام 1446 متاح للعرض.',
      en: 'Impact report for 1446H available.',
      ru: 'Доступен отчёт об эффекте за 1446 хиджры.',
    },
  },
  {
    id: 'relief',
    title: {
      ar: 'صندوق الإغاثة المستعجل',
      en: 'Rapid Relief Fund',
      ru: 'Фонд экстренной помощи',
    },
    focus: {
      ar: 'استجابة للكوارث الإنسانية خلال 48 ساعة.',
      en: 'Respond to humanitarian crises within 48 hours.',
      ru: 'Реагирование на гуманитарные кризисы в течение 48 часов.',
    },
    goal: 'USD 1.5M',
    impact: {
      ar: 'غطّى 5 دول بمواد طبية وغذائية هذا العام.',
      en: 'Served 5 countries with medical and food supplies this year.',
      ru: 'В этом году оказана помощь пяти странам медикаментами и продовольствием.',
    },
    report: {
      ar: 'تقرير المصروفات متوفر باللغتين.',
      en: 'Bilingual expense statement ready.',
      ru: 'Доступен двуязычный отчёт о расходах.',
    },
  },
  {
    id: 'environment',
    title: {
      ar: 'مبادرة الواحات الخضراء',
      en: 'Green Oasis Initiative',
      ru: 'Инициатива «Зелёный оазис»',
    },
    focus: {
      ar: 'إعادة تأهيل 800 هكتار من الغطاء النباتي.',
      en: 'Rehabilitate 800 hectares of vegetation.',
      ru: 'Восстановление 800 гектаров растительного покрова.',
    },
    goal: 'USD 2.1M',
    impact: {
      ar: 'خفض استهلاك المياه بنسبة 18٪ عبر شبكات ذكية.',
      en: 'Reduced water usage by 18% through smart grids.',
      ru: 'Снижение потребления воды на 18% благодаря умным сетям.',
    },
    report: {
      ar: 'لوحة مؤشرات الأثر يتم تحديثها شهريًا.',
      en: 'Impact dashboard refreshed monthly.',
      ru: 'Панель показателей обновляется ежемесячно.',
    },
  },
]

const documentsLibrary: Array<{
  id: string
  title: Localized
  summary: Localized
  lastUpdated: string
}> = [
  {
    id: 'charter',
    title: {
      ar: 'ميثاق الأسرة',
      en: 'Family Charter',
      ru: 'Семейный устав',
    },
    summary: {
      ar: 'القيم، الرؤية، ومسؤوليات المجلس الاستشاري.',
      en: 'Values, vision, and advisory council responsibilities.',
      ru: 'Ценности, видение и обязанности консультативного совета.',
    },
    lastUpdated: '2025-08-01',
  },
  {
    id: 'sharia',
    title: {
      ar: 'سياسة التوافق الشرعي',
      en: 'Sharia Compliance Policy',
      ru: 'Политика шариатского соответствия',
    },
    summary: {
      ar: 'إرشادات الاستثمار، وهيكلة الأوقاف، واللجنة الشرعية.',
      en: 'Investment guidelines, waqf structures, and Sharia board oversight.',
      ru: 'Инвестиционные принципы, структура вакфов и надзор шариатского совета.',
    },
    lastUpdated: '2025-07-15',
  },
  {
    id: 'privacy',
    title: {
      ar: 'سياسة الخصوصية والأمن',
      en: 'Privacy & Security Framework',
      ru: 'Политика конфиденциальности и безопасности',
    },
    summary: {
      ar: 'بروتوكولات التشفير، الإبلاغ عن الحوادث، وخطط استمرارية العمل.',
      en: 'Encryption protocols, incident reporting, and continuity planning.',
      ru: 'Протоколы шифрования, отчётность по инцидентам и планы непрерывности.',
    },
    lastUpdated: '2025-09-05',
  },
]

const faqEntries: Array<{
  id: string
  question: Localized
  answer: Localized
}> = [
  {
    id: 'faq-1',
    question: {
      ar: 'كيف يتم تفعيل التحقق الثنائي؟',
      en: 'How do we activate two-factor authentication?',
      ru: 'Как включить двухфакторную аутентификацию?',
    },
    answer: {
      ar: 'من إعدادات الأمان، اختر الرسائل النصية أو التطبيق المولد للرموز لجميع الأعضاء.',
      en: 'From security settings, choose SMS or authenticator application for all members.',
      ru: 'В разделе безопасности выберите SMS или приложение-аутентификатор для всех участников.',
    },
  },
  {
    id: 'faq-2',
    question: {
      ar: 'هل يمكن مشاركة الوثائق مع مستشار خارجي؟',
      en: 'Can we share documents with an external advisor?',
      ru: 'Можно ли поделиться документами с внешним консультантом?',
    },
    answer: {
      ar: 'يمكن إنشاء رابط آمن محدود المدة مع تسجيل لكل عرض.',
      en: 'Generate a time-bound secure link with audit trail for every view.',
      ru: 'Можно создать защищённую ссылку с ограниченным сроком и журналом просмотров.',
    },
  },
]

const familyRoles: Array<{
  id: string
  title: Localized
  permissions: Localized
}> = [
  {
    id: 'guardian',
    title: {
      ar: 'الوصي التنفيذي',
      en: 'Executive Guardian',
      ru: 'Исполнительный попечитель',
    },
    permissions: {
      ar: 'توقيع الوثائق، الموافقة الثنائية على التحويلات، إدارة الاستراتيجية.',
      en: 'Sign documents, approve transfers jointly, steward strategy.',
      ru: 'Подписывает документы, совместно утверждает переводы и ведёт стратегию.',
    },
  },
  {
    id: 'observer',
    title: {
      ar: 'عضو مراقب',
      en: 'Observer Member',
      ru: 'Наблюдатель',
    },
    permissions: {
      ar: 'وصول للقراءة إلى التقارير والوثائق مع إشعارات مخصصة.',
      en: 'Read-only access to reports and documents with tailored alerts.',
      ru: 'Доступ только для чтения к отчётам и документам с персональными уведомлениями.',
    },
  },
  {
    id: 'heir',
    title: {
      ar: 'وارث مستقبلي',
      en: 'Future Heir',
      ru: 'Будущий наследник',
    },
    permissions: {
      ar: 'تدريب تدريجي، وحدات تعليمية حول الحوكمة، ومتابعة الأهداف الشخصية.',
      en: 'Progressive education, governance modules, and personal goals tracking.',
      ru: 'Постепенное обучение, модули по управлению и отслеживание личных целей.',
    },
  },
]

const useLocaleFormatter = (language: Language) => {
  return useMemo(() => {
    const locale = language === 'ar' ? 'ar-SA' : language === 'ru' ? 'ru-RU' : 'en-US'

    const currency = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    })

    const percent = new Intl.NumberFormat(locale, {
      style: 'percent',
      maximumFractionDigits: 1,
    })

    return { currency, percent }
  }, [language])
}

const presentationBlocks: PresentationBlock[] = [
  {
    id: 'vision',
    title: {
      ar: 'رؤيتنا ومبادئنا',
      en: 'Our Vision & Principles',
      ru: 'Наша миссия и принципы',
    },
    summary: {
      ar: 'صندوق العائلة يحافظ على الإرث ويمنحه حياة جديدة، جامعًا قيم القرآن مع أدوات الاقتصاد المعاصر لضمان استدامة الكيان العائلي.',
      en: 'The family fund safeguards legacy and gives it new life, weaving Quranic values with modern economics for long-term resilience.',
      ru: 'Семейный фонд сохраняет наследие и обновляет его, соединяя ценности Корана и современные экономические инструменты для устойчивости поколений.',
    },
    visual: {
      ar: 'شجرة ذهبية ذات جذور عميقة وفروع مزينة بزخارف عربية تلتف حول أشكال هندسية حديثة.',
      en: 'Golden tree with deep roots interlacing Arabic ornaments and contemporary geometric lines in the canopy.',
      ru: 'Золотое дерево с глубокими корнями, переплетёнными арабскими орнаментами и современными геометрическими линиями в кроне.',
    },
    details: [
      {
        heading: {
          ar: 'الأسرة والمحبة',
          en: 'Family & Compassion',
          ru: 'Семья и любовь',
        },
        text: {
          ar: 'نُعلي شأن الترابط الأسري عبر برامج تعليمية ولقاءات دورية تجعل القرارات المالية انعكاسًا للمحبة والثقة المتبادلة.',
          en: 'We amplify family cohesion through educational programs and regular councils so that financial decisions mirror love and trust.',
          ru: 'Мы укрепляем семейное единство через образовательные программы и регулярные советы, чтобы финансовые решения отражали любовь и доверие.',
        },
      },
      {
        heading: {
          ar: 'العدل والصدق',
          en: 'Justice & Integrity',
          ru: 'Справедливость и честность',
        },
        text: {
          ar: 'كل سياسة استثمارية تخضع لمراجعة شرعية وأخلاقية، مع شفافية كاملة في العقود والتقارير بعيدًا عن الربا والممارسات المحظورة.',
          en: 'Every investment policy undergoes Sharia and ethics review with full transparency in agreements and reporting, steering clear of usury or prohibited practices.',
          ru: 'Каждая инвестиционная политика проходит шариатскую и этическую экспертизу, полностью прозрачные договоры и отчётность, без рибы и запрещённых практик.',
        },
      },
      {
        heading: {
          ar: 'رعاية المحتاجين',
          en: 'Care for the Vulnerable',
          ru: 'Забота о нуждающихся',
        },
        text: {
          ar: 'نخصص نسبًا ثابتة للزكاة والصدقات، ونقيم شراكات مع مبادرات إنسانية لضمان وصول العطاء إلى مستحقيه.',
          en: 'We dedicate set allocations to zakat and sadaqah, partnering with humanitarian initiatives so giving reaches those who need it most.',
          ru: 'Мы выделяем фиксированные доли на закят и садака и сотрудничаем с гуманитарными инициативами, чтобы помощь доходила до нуждающихся.',
        },
      },
      {
        heading: {
          ar: 'رؤية بعيدة المدى',
          en: 'Long-term Stewardship',
          ru: 'Долгосрочное попечительство',
        },
        text: {
          ar: 'نهجنا يقوم على تنويع الأصول وإدارة المخاطر بوعي، مع تجنب المضاربات والحفاظ على ثبات الدخل عبر الأجيال.',
          en: 'Our approach blends diversification and conscious risk management, avoiding speculation while sustaining income across generations.',
          ru: 'Наш подход сочетает диверсификацию и осознанное управление рисками, избегая спекуляций и сохраняя стабильный доход для будущих поколений.',
        },
      },
    ],
    quotes: [
      {
        text: {
          ar: '﴿وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَى وَالْمَسَاكِينِ﴾',
          en: '"Whatever good you spend is for parents, relatives, orphans, and the needy."',
          ru: '«Что бы вы ни расходовали из добра — оно для родителей, близких, сирот и нуждающихся»',
        },
        source: {
          ar: 'سورة البقرة ٢:٢١٥',
          en: 'Quran 2:215',
          ru: 'Священный Коран 2:215',
        },
      },
      {
        text: {
          ar: '«خيركم خيركم لأهله»',
          en: '"The best of you are those best to their families."',
          ru: '«Лучший из вас — тот, кто лучше всего относится к своей семье»',
        },
        source: {
          ar: 'حديث نبوي',
          en: 'Prophetic Hadith',
          ru: 'Хадис Пророка (мир ему)',
        },
      },
    ],
    chart: {
      ar: 'إنفوغرافيا حلقية تُبرز دوائر متداخلة للقيم: الأسرة، الاستدامة، العطاء، الاقتصاد، مع شرح موجز لكل دائرة.',
      en: 'Concentric rings infographic highlighting Family, Sustainability, Giving, and Economics with succinct explanations.',
      ru: 'Инфографика с концентрическими кольцами, показывающими Семью, Устойчивость, Благотворительность и Экономику с краткими пояснениями.',
    },
  },
  {
    id: 'investments',
    title: {
      ar: 'كيف ندير الاستثمارات',
      en: 'How We Manage Investments',
      ru: 'Как мы управляем инвестициями',
    },
    summary: {
      ar: 'نحوّل ثروة العائلة إلى أصول مستدامة عبر دورة عمل واضحة تبدأ بالإيداع وتنتهي بتقارير دقيقة ومستمرة.',
      en: 'We convert family wealth into sustainable assets through a clear lifecycle—from deposits to continuous reporting.',
      ru: 'Мы превращаем семейный капитал в устойчивые активы через понятный цикл — от внесения средств до регулярной отчётности.',
    },
    visual: {
      ar: 'خطوات متصلة: أيقونة يد تقدم ذهبًا، عدسة تحليل، أسهم توزيع، وثيقة نتائج.',
      en: 'Connected steps: contributing hand, analytical magnifier, allocation arrows, and a reporting parchment.',
      ru: 'Последовательность шагов: рука с вкладом, аналитическая лупа, стрелки распределения и свиток отчётности.',
    },
    steps: [
      {
        ar: 'الإيداع',
        en: 'Contribution',
        ru: 'Вклад',
      },
      {
        ar: 'التحليل والتدقيق',
        en: 'Due Diligence',
        ru: 'Анализ',
      },
      {
        ar: 'الاستثمار والتوزيع',
        en: 'Investment & Allocation',
        ru: 'Инвестирование и распределение',
      },
      {
        ar: 'المراجعة والتقارير',
        en: 'Monitoring & Reporting',
        ru: 'Мониторинг и отчётность',
      },
    ],
    details: [
      {
        heading: {
          ar: 'الإيداع',
          en: 'Funding the Mandate',
          ru: 'Обеспечение мандата',
        },
        text: {
          ar: 'يستطيع أفراد العائلة الإيداع عبر التحويلات المصرفية أو القنوات الرقمية وفق اللوائح، مع توثيق آمن لكل عملية.',
          en: 'Family members contribute via bank transfers or regulated digital rails, with secure audit trails for every movement.',
          ru: 'Члены семьи вносят средства банковскими переводами или через регулируемые цифровые каналы с безопасным аудиторским следом каждой операции.',
        },
      },
      {
        heading: {
          ar: 'التحليل والاختيار',
          en: 'Evaluation & Selection',
          ru: 'Оценка и отбор',
        },
        text: {
          ar: 'فِرق UNICAP وخبراء Wargaming و Telegram/TON تنفذ دراسات جدوى، مراجعة مخاطر، وتحليل توافق شرعي ودولي.',
          en: 'UNICAP teams with specialists from Wargaming and Telegram/TON conduct feasibility, risk, and Sharia/international compliance reviews.',
          ru: 'Команды UNICAP совместно со специалистами Wargaming и Telegram/TON проводят анализ эффективности, рисков и соответствия шариатским и международным стандартам.',
        },
      },
      {
        heading: {
          ar: 'التوزيع',
          en: 'Allocation Discipline',
          ru: 'Дисциплина распределения',
        },
        text: {
          ar: 'يتم توزيع رأس المال بين مبادرات Multiverse Forge الاجتماعية، ومشاريع UNICAPinvest.org، وكيانات VODeco/VODPROM، واستثمارات مثل DogyMorBis، إضافةً للأصول التقليدية كالذهب والطاقة.',
          en: 'Capital is allocated across Multiverse Forge social ventures, UNICAPinvest.org infrastructure, VODeco/VODPROM industries, innovation plays like DogyMorBis, and traditional assets such as gold and energy.',
          ru: 'Капитал распределяется между социальными инициативами Multiverse Forge, инфраструктурными проектами UNICAPinvest.org, компаниями VODeco/VODPROM, инновациями вроде DogyMorBis и традиционными активами — золотом и энергетикой.',
        },
      },
      {
        heading: {
          ar: 'المراقبة والتقارير',
          en: 'Monitoring & Insights',
          ru: 'Мониторинг и аналитика',
        },
        text: {
          ar: 'نراقب الأداء لحظيًا مع تقارير شهرية وسنوية تشمل الدخل، المخاطر، وتنبيهات السوق، متوافقة مع متطلبات التدقيق.',
          en: 'Performance is monitored in real time with monthly and annual reports covering income, risk signals, and audit-ready disclosures.',
          ru: 'Мы отслеживаем результаты в режиме реального времени и готовим ежемесячные и годовые отчёты с данными о доходах, рисках и сведениями для аудита.',
        },
      },
    ],
    chart: {
      ar: 'مخطط دائري يوضح تدفق رأس المال من الإيداع إلى العوائد، مع مخطط أعمدة يبرز نسب التوزيع بين الأصول.',
      en: 'Circular flow diagram from contribution to returns, paired with bar chart showing allocation percentages by asset class.',
      ru: 'Диаграмма кругового потока от взносов к доходам и столбчатый график распределения по классам активов.',
    },
  },
  {
    id: 'land',
    title: {
      ar: 'استثمار الأرض دون بيعها',
      en: 'Land without Selling',
      ru: 'Использование земли без продажи',
    },
    summary: {
      ar: 'نحافظ على ملكية الأراضي العائلية ونحوّلها إلى مصادر دخل عبر التأجير، الصكوك، والشراكات الإنتاجية.',
      en: 'We preserve family land ownership while turning it into income through leasing, asset-backed sukuk, and productive partnerships.',
      ru: 'Мы сохраняем семейную собственность на землю и превращаем её в источник дохода через аренду, земельные сукук и совместные проекты.',
    },
    visual: {
      ar: 'سلم بأربع درجات: أرض → تأجير → صكوك → مشاريع، بألوان خضراء وذهبية.',
      en: 'Four-step stair: Land → Leasing → Sukuk → Projects rendered in green and gold accents.',
      ru: 'Ступенчатая диаграмма: Земля → Аренда → Сукук → Проекты в зелёно-золотой палитре.',
    },
    details: [
      {
        heading: {
          ar: 'التأجير والشراكات',
          en: 'Leasing & Cooperation',
          ru: 'Аренда и партнёрства',
        },
        text: {
          ar: 'نبرم عقودًا للاستفادة من الأرض بالزراعة الذكية، محطات الطاقة الشمسية، أو المجمعات اللوجستية دون نقل الملكية.',
          en: 'We arrange smart agriculture, solar energy, or logistics partnerships that generate rent without transferring ownership.',
          ru: 'Мы заключаем договоры для умного земледелия, солнечных электростанций или логистических парков, сохраняя право собственности.',
        },
      },
      {
        heading: {
          ar: 'الصكوك العقارية',
          en: 'Land-backed Sukuk',
          ru: 'Сукук под залог земли',
        },
        text: {
          ar: 'نصدر أدوات تمويل متوافقة مع الشريعة مغطاة بقيمة الأرض، توفر سيولة للمشاريع بينما تعود الأرض للعائلة بعد السداد.',
          en: 'We issue Sharia-compliant instruments collateralized by land, unlocking liquidity for projects while land reverts to the family on maturity.',
          ru: 'Мы выпускаем шариат-совместимые инструменты под залог земли, получая ликвидность для проектов с последующим возвращением земли семье.',
        },
      },
      {
        heading: {
          ar: 'أمثلة تطبيقية',
          en: 'Practical Examples',
          ru: 'Практические примеры',
        },
        text: {
          ar: 'إطلاق مزارع دفيئة في الأردن، وتركيب ألواح شمسية في مصر، مع إمكان إنشاء مدارس ومراكز صحية مشتركة.',
          en: 'Examples include greenhouse estates in Jordan, solar installations in Egypt, plus co-developed schools and health centres.',
          ru: 'Примеры: тепличные хозяйства в Иордании, солнечные установки в Египте и совместное строительство школ и медицинских центров.',
        },
      },
      {
        heading: {
          ar: 'تنويع الدخل',
          en: 'Diversified Income',
          ru: 'Диверсификация дохода',
        },
        text: {
          ar: 'تُعاد استثمارات العوائد في مشاريع تنموية جديدة، وتُوزع الأرباح بين أفراد العائلة وفق سياسات واضحة.',
          en: 'Generated proceeds are reinvested into new development while profits are distributed transparently among family members.',
          ru: 'Доходы реинвестируются в новые проекты, а прибыль прозрачно распределяется между членами семьи.',
        },
      },
    ],
    chart: {
      ar: 'مخطط زمني يوضح مراحل إصدار الصكوك: التقييم، الطرح، توزيع الأرباح، وإعادة الملكية، مع أيقونات للمستأجرين.',
      en: 'Timeline illustrating sukuk lifecycle—valuation, issuance, coupon distribution, redemption—alongside icons of tenant profiles.',
      ru: 'Хронологическая схема жизненного цикла сукук: оценка, выпуск, купонные выплаты, погашение плюс иконки профилей арендаторов.',
    },
  },
  {
    id: 'sustainability',
    title: {
      ar: 'الاستدامة والمشاريع المشتركة',
      en: 'Sustainable Initiatives',
      ru: 'Устойчивые инициативы',
    },
    summary: {
      ar: 'نستثمر في مبادرات بيئية واجتماعية وابتكارات عائلية توفّر أثرًا إيجابيًا وعوائد متوازنة.',
      en: 'We invest in environmental, social, and family-driven innovations that balance positive impact with steady returns.',
      ru: 'Мы инвестируем в экологические и социальные инициативы, а также семейные инновации, сочетая позитивный эффект и стабильную доходность.',
    },
    visual: {
      ar: 'دائرة بثلاثة قطاعات: البيئة، المجتمع، الابتكار، وفي الوسط رمز العائلة.',
      en: 'Tri-sector circle: Ecology, Social Impact, Innovation with a family emblem at the centre.',
      ru: 'Круг из трёх секторов — экология, социальный эффект, инновации — с символом семьи в центре.',
    },
    details: [
      {
        heading: {
          ar: 'البيئة',
          en: 'Ecology',
          ru: 'Экология',
        },
        text: {
          ar: 'مشاريع VODeco و VODPROM تركز على الطاقة النظيفة، إدارة المياه، وإعادة تدوير المخلفات مع خطط للهيدروجين والطاقة الشمسية.',
          en: 'VODeco and VODPROM lead clean energy, water stewardship, and waste recycling with ambitious hydrogen and solar plans.',
          ru: 'Проекты VODeco и VODPROM развивают чистую энергетику, управление водными ресурсами и переработку отходов, включая планы по водороду и солнечным станциям.',
        },
      },
      {
        heading: {
          ar: 'المجتمع',
          en: 'Social Programmes',
          ru: 'Социальные программы',
        },
        text: {
          ar: 'ندعم المدارس والمراكز الطبية، ومنح الشباب، ومبادرات Multiverse Forge التي تعزز التعليم والرحمة.',
          en: 'We support schools, clinics, youth scholarships, and Multiverse Forge programmes nurturing education and compassion.',
          ru: 'Мы поддерживаем школы, медицинские центры, молодёжные гранты и программы Multiverse Forge, развивающие образование и милосердие.',
        },
      },
      {
        heading: {
          ar: 'الابتكار والعائلة',
          en: 'Innovation & Family Enterprise',
          ru: 'Инновации и семейный бизнес',
        },
        text: {
          ar: 'نمكّن الشركات الناشئة العائلية مثل DogyMorBis عبر التمويل، التوجيه، والدخول إلى أسواق Wargaming و Telegram/TON.',
          en: 'Family-founded ventures such as DogyMorBis receive funding, mentoring, and go-to-market support via Wargaming and Telegram/TON ecosystems.',
          ru: 'Семейные стартапы, такие как DogyMorBis, получают финансирование, наставничество и поддержку выхода на рынок через экосистемы Wargaming и Telegram/TON.',
        },
      },
    ],
    chart: {
      ar: 'مخطط تأثير بثلاثة محاور (العائد، الأثر الاجتماعي، الأثر البيئي) يوضح موقع كل مشروع.',
      en: 'Impact radar chart plotting return, social influence, and environmental contribution for each project.',
      ru: 'Радар-диаграмма влияния с осями «доходность», «социальный эффект» и «экологический эффект» для каждого проекта.',
    },
  },
  {
    id: 'team',
    title: {
      ar: 'فريقنا والشركاء',
      en: 'Our Team & Partners',
      ru: 'Команда и партнёры',
    },
    summary: {
      ar: 'تحالف بين خبرة Wargaming التقنية، وبنية Telegram/TON، وإدارة UNICAP المالية لتقديم منصة متكاملة.',
      en: "An alliance combining Wargaming's UX expertise, Telegram/TON infrastructure, and UNICAP financial leadership.",
      ru: 'Альянс опыта Wargaming в UX, инфраструктуры Telegram/TON и финансового лидерства UNICAP.',
    },
    visual: {
      ar: 'مثلث شراكة يضم رموز Wargaming و Telegram/TON و UNICAP مع هدف الازدهار في المركز.',
      en: 'Partnership triangle connecting Wargaming, Telegram/TON, and UNICAP with "Family Prosperity" at the core.',
      ru: 'Треугольник партнёрства, соединяющий Wargaming, Telegram/TON и UNICAP с целью «Процветание семьи» в центре.',
    },
    details: [
      {
        heading: {
          ar: 'Wargaming',
          en: 'Wargaming',
          ru: 'Wargaming',
        },
        text: {
          ar: 'خبرة في تصميم منصات آمنة وسهلة الاستخدام تتيح إدارة أصول معقّدة عبر واجهات سلسة.',
          en: 'Expertise in crafting secure, intuitive platforms that simplify complex asset oversight.',
          ru: 'Экспертиза в создании безопасных и интуитивных платформ, упрощающих управление сложными активами.',
        },
      },
      {
        heading: {
          ar: 'Telegram/TON',
          en: 'Telegram/TON',
          ru: 'Telegram/TON',
        },
        text: {
          ar: 'بنية بلوكشين مرنة لتكامل المحافظ الرقمية، التوكنات العائلية، وتدفقات بيانات موزعة تتماشى مع القوانين.',
          en: 'Flexible blockchain stack enabling digital wallets, family tokens, and regulated distributed data flows.',
          ru: 'Гибкий блокчейн-стек, обеспечивающий цифровые кошельки, семейные токены и регулируемые распределённые потоки данных.',
        },
      },
      {
        heading: {
          ar: 'UNICAP',
          en: 'UNICAP',
          ru: 'UNICAP',
        },
        text: {
          ar: 'إدارة استثمارية عالمية تتعامل مع الأسواق الأوروبية والشرق أوسطية، وتضمن الامتثال والحوكمة.',
          en: 'Global investment managers versed in European and Middle Eastern markets, ensuring compliance and governance.',
          ru: 'Глобальные инвестиционные менеджеры с опытом в Европе и на Ближнем Востоке, обеспечивающие комплаенс и корпоративное управление.',
        },
      },
      {
        heading: {
          ar: 'مهمة موحدة',
          en: 'Unified Mission',
          ru: 'Единая миссия',
        },
        text: {
          ar: 'التقنية والتمويل والخبرة الشرعية تتكامل لتقديم حلول ثرية للتخطيط العائلي عبر الأجيال.',
          en: 'Technology, finance, and Sharia expertise converge to deliver intergenerational family planning solutions.',
          ru: 'Технологии, финансы и шариатская экспертиза объединяются, чтобы создавать решения для межпоколенческого семейного управления.',
        },
      },
    ],
    chart: {
      ar: 'رسم توضيحي لشراكة ثلاثية يظهر مساهمة كل جهة في الأمان، الابتكار، والعوائد.',
      en: "Triadic infographic showing each partner's contribution to safety, innovation, and returns.",
      ru: 'Тройная инфографика, показывающая вклад каждого партнёра в безопасность, инновации и доходность.',
    },
  },
  {
    id: 'portfolio-offers',
    title: {
      ar: 'عروضنا الاستثمارية',
      en: 'Portfolio Offerings',
      ru: 'Портфельные предложения',
    },
    summary: {
      ar: 'مجموعة متوازنة من المحافظ تشمل المشاريع الاجتماعية، الصناعات الخضراء، الأصول الرقمية، والموارد التقليدية.',
      en: 'A balanced suite spanning social ventures, green industries, digital innovation, and traditional resources.',
      ru: 'Сбалансированный набор портфелей: социальные инициативы, зелёные индустрии, цифровые инновации и традиционные ресурсы.',
    },
    visual: {
      ar: 'شبكة من خمسة مربعات مزخرفة تمثل Multiverse Forge، UNICAPinvest، VODeco/VODPROM، DogyMorBis، والموارد الطبيعية.',
      en: 'Ornamented grid of five tiles for Multiverse Forge, UNICAPinvest, VODeco/VODPROM, DogyMorBis, and natural resources.',
      ru: 'Орнаментированная сетка из пяти плиток: Multiverse Forge, UNICAPinvest, VODeco/VODPROM, DogyMorBis и природные ресурсы.',
    },
    details: [
      {
        heading: {
          ar: 'مشاريع Multiverse Forge',
          en: 'Multiverse Forge',
          ru: 'Multiverse Forge',
        },
        text: {
          ar: 'مدارس، مستشفيات، تشجير، ومبادرات رعاية الأطفال بدخل اجتماعي مرتفع وأرباح معتدلة.',
          en: 'Schools, clinics, green planting, and child-care programmes delivering high social impact with moderate returns.',
          ru: 'Школы, клиники, озеленение и программы опеки над детьми: высокий социальный эффект при умеренной доходности.',
        },
      },
      {
        heading: {
          ar: 'UNICAPinvest.org',
          en: 'UNICAPinvest.org',
          ru: 'UNICAPinvest.org',
        },
        text: {
          ar: 'مشاريع بنى تحتية وطاقة موثوقة تحقق تدفقات نقدية مستقرة.',
          en: 'Infrastructure and energy pipelines offering steady, forecastable cash flows.',
          ru: 'Инфраструктурные и энергетические проекты с предсказуемыми стабильными денежными потоками.',
        },
      },
      {
        heading: {
          ar: 'VODeco و VODPROM',
          en: 'VODeco & VODPROM',
          ru: 'VODeco & VODPROM',
        },
        text: {
          ar: 'شركات صناعية صديقة للبيئة تركّز على الطاقة النظيفة وتقليل الأثر البيئي.',
          en: 'Eco-conscious industrial enterprises focused on clean energy and reduced environmental footprint.',
          ru: 'Экологичные промышленные компании, концентрирующиеся на чистой энергетике и снижении экологического следа.',
        },
      },
      {
        heading: {
          ar: 'DogyMorBis والابتكار',
          en: 'DogyMorBis & Innovation',
          ru: 'DogyMorBis & Innovation',
        },
        text: {
          ar: 'منظومة للألعاب والأصول الرقمية القائمة على TON، مع فرص نمو عالية وتنوّع للمحفظة.',
          en: 'TON-based gaming and digital asset ecosystem delivering high-growth diversification.',
          ru: 'Игровая и цифровая экосистема на TON, обеспечивающая высокую диверсификацию и потенциал роста.',
        },
      },
      {
        heading: {
          ar: 'الموارد التقليدية',
          en: 'Traditional Resources',
          ru: 'Традиционные ресурсы',
        },
        text: {
          ar: 'النفط والغاز والمعادن الثمينة لتوفير أمان طويل الأجل وارتباط قوي بالاقتصاد الحقيقي.',
          en: 'Oil, gas, and precious metals securing long-term stability and linkage to the real economy.',
          ru: 'Нефть, газ и драгоценные металлы — фундамент долгосрочной стабильности и связи с реальной экономикой.',
        },
      },
    ],
    chart: {
      ar: 'مخطط موضّح يبيّن توازن العائد مقابل المخاطر، مع أيقونات لكل فئة استثمارية.',
      en: 'Illustrated risk/return scatter with icons for each investment category.',
      ru: 'Диаграмма риск/доходность с иконками по каждой инвестиционной категории.',
    },
  },
  {
    id: 'withdrawals',
    title: {
      ar: 'السحب والتقارير',
      en: 'Withdrawals & Reporting',
      ru: 'Вывод средств и отчётность',
    },
    summary: {
      ar: 'نوفر قنوات سحب مرنة وتقارير شفافة مدعومة بحماية أمنية صارمة ودعم دائم.',
      en: 'Flexible withdrawal channels and transparent reports backed by rigorous security and constant support.',
      ru: 'Гибкие каналы вывода и прозрачная отчётность при строгой защите и круглосуточной поддержке.',
    },
    visual: {
      ar: 'مسار بثلاث محطات: طلب → تدقيق → تحويل، بألوان ذهبية وخضراء.',
      en: 'Three-step path: Request → Verification → Transfer in reassuring gold and green tones.',
      ru: 'Путь из трёх шагов: запрос → проверка → перевод, выполненный в золотисто-зелёной гамме.',
    },
    details: [
      {
        heading: {
          ar: 'تقديم الطلب',
          en: 'Submitting Requests',
          ru: 'Подача заявки',
        },
        text: {
          ar: 'يمكن اختيار العملة والقناة (محلية، دولية، أو أصول رقمية مرخّصة) مع تحديد الحساب المستفيد.',
          en: 'Members select currency and channel (domestic, international, or regulated digital assets) with designated beneficiary accounts.',
          ru: 'Члены семьи выбирают валюту и канал (локальный, международный или лицензированные цифровые активы) с указанием счёта получателя.',
        },
      },
      {
        heading: {
          ar: 'التحقق والحماية',
          en: 'Verification & Safeguards',
          ru: 'Проверка и защита',
        },
        text: {
          ar: 'تعتمد المنصة على مصادقة ثنائية، رقابة AML/KYC، وتشفير شامل لحماية كل عملية.',
          en: 'Two-factor authentication, AML/KYC controls, and end-to-end encryption shield every transaction.',
          ru: 'Платформа использует двухфакторную аутентификацию, контроль AML/KYC и сквозное шифрование, защищая каждую транзакцию.',
        },
      },
      {
        heading: {
          ar: 'التقارير الدورية',
          en: 'Scheduled Reporting',
          ru: 'Периодическая отчётность',
        },
        text: {
          ar: 'يستلم الأعضاء تقارير شهرية وسنوية تشمل الأداء، التوزيعات، والأنشطة الخيرية مع إمكان تحميل ملفات PDF أو الروابط المؤمنة.',
          en: 'Members receive monthly and annual statements covering performance, distributions, and philanthropy with downloadable PDFs or secure links.',
          ru: 'Члены семьи получают ежемесячные и годовые отчёты с доходностью, распределениями и благотворительными активностями, доступными в PDF или по защищённым ссылкам.',
        },
      },
      {
        heading: {
          ar: 'الدعم المستمر',
          en: 'Always-on Support',
          ru: 'Поддержка 24/7',
        },
        text: {
          ar: 'فريق الدعم متعدد اللغات جاهز على مدار الساعة للإجابة عن الاستفسارات أو متابعة أي طلبات خاصة.',
          en: 'Multilingual support is available 24/7 to address inquiries or facilitate bespoke requests.',
          ru: 'Многоязычная команда поддержки на связи круглосуточно, чтобы отвечать на вопросы и сопровождать особые запросы.',
        },
      },
    ],
    chart: {
      ar: 'رسم يبيّن خط سير السحب مع جدول مختصر يوضح الرسوم المحتملة وأوقات التنفيذ.',
      en: 'Process diagram paired with a compact table outlining potential fees and processing timelines.',
      ru: 'Диаграмма процесса вывода и компактная таблица с возможными комиссиями и сроками обработки.',
    },
  },
  {
    id: 'uae',
    title: {
      ar: 'لماذا الإمارات',
      en: 'Why the UAE',
      ru: 'Почему ОАЭ',
    },
    summary: {
      ar: 'الإمارات توفر بيئة تنظيمية ضريبية ومحفّزة للأصول الرقمية والأعمال العالمية مع قرب ثقافي وجغرافي.',
      en: 'The UAE offers tax-efficient, innovation-friendly regulation for digital assets with cultural and geographic proximity.',
      ru: 'ОАЭ предоставляет налоговые льготы и инновационное регулирование цифровых активов, сохраняя культурную и географическую близость.',
    },
    visual: {
      ar: 'خريطة للخليج مع إبراز الإمارات وخطوط نحو الأردن ومصر، وتعليقات: 0٪ ضرائب، تشريعات واضحة، وصول للأسواق.',
      en: 'Gulf map spotlighting the UAE with arrows to Jordan and Egypt plus callouts: 0% tax, clear regulation, market access.',
      ru: 'Карта Персидского залива с выделением ОАЭ и стрелками к Иордании и Египту, подписи: 0% налогов, прозрачное регулирование, доступ к рынкам.',
    },
    details: [
      {
        heading: {
          ar: 'المزايا الضريبية',
          en: 'Tax Advantages',
          ru: 'Налоговые преимущества',
        },
        text: {
          ar: 'هياكل المناطق الحرة مثل ADGM و DIFC تمنح إعفاء ضريبيًا للأرباح واستقطاعات مخفّضة للمقيمين المؤهلين.',
          en: 'Free zone structures such as ADGM and DIFC extend corporate tax exemptions and reduced levies for qualifying residents.',
          ru: 'Свободные зоны, такие как ADGM и DIFC, предоставляют освобождение от налога на прибыль и сниженные ставки для квалифицированных резидентов.',
        },
      },
      {
        heading: {
          ar: 'تنظيم موثوق',
          en: 'Reliable Regulation',
          ru: 'Надёжное регулирование',
        },
        text: {
          ar: 'أطر تشريعية محسوبة للأصول الافتراضية، مع اعتراف عالمي يجعل الإمارات بوابة للأسواق المالية والرقمية.',
          en: 'Well-defined frameworks for virtual assets earn global recognition, positioning the UAE as a gateway to financial and digital markets.',
          ru: 'Чёткие правила для виртуальных активов признаны во всём мире и делают ОАЭ воротами на финансовые и цифровые рынки.',
        },
      },
      {
        heading: {
          ar: 'التوافق الثقافي',
          en: 'Cultural Alignment',
          ru: 'Культурное соответствие',
        },
        text: {
          ar: 'الاحترام العميق للمبادئ الإسلامية يسهل تطبيق الحلول الموافق للشريعة في الاستثمار وإدارة الثروات.',
          en: 'Deep respect for Islamic principles facilitates Sharia-aligned wealth solutions.',
          ru: 'Глубокое уважение к исламским принципам облегчает внедрение шариат-совместимых решений по управлению активами.',
        },
      },
      {
        heading: {
          ar: 'سهولة الأعمال',
          en: 'Ease of Doing Business',
          ru: 'Удобство ведения бизнеса',
        },
        text: {
          ar: 'وجود البنية التحتية، الخدمات المصرفية، والربط الجوي المباشر مع دول العائلة يسرّع القرارات والتنفيذ.',
          en: 'Infrastructure, banking, and direct air links to family countries accelerate decisions and execution.',
          ru: 'Инфраструктура, банковские сервисы и прямые авиарейсы в страны присутствия семьи ускоряют принятие решений и реализацию.',
        },
      },
    ],
    chart: {
      ar: 'جدول مقارنة بين الإمارات والأردن ومصر من حيث الضرائب، القوانين، وخدمات الأصول الرقمية، مع مخطط وفورات ضريبية.',
      en: 'Comparison table of UAE, Jordan, and Egypt on tax, regulation, and digital asset services, plus a savings illustration.',
      ru: 'Сравнительная таблица ОАЭ, Иордании и Египта по налогам, регулированию и сервисам цифровых активов, дополненная диаграммой экономии.',
    },
  },
  {
    id: 'governance',
    title: {
      ar: 'الحوكمة والإرشادات',
      en: 'Governance & Safeguards',
      ru: 'Управление и гарантии',
    },
    summary: {
      ar: 'يستند الصندوق إلى دستور عائلي، لجان متخصصة، وإجراءات مخاطر متقدمة لضمان الشفافية والالتزام.',
      en: 'The fund rests on a family charter, specialized committees, and advanced risk controls to ensure transparency and compliance.',
      ru: 'Фонд опирается на семейный устав, профильные комитеты и систему управления рисками, обеспечивая прозрачность и соблюдение правил.',
    },
    visual: {
      ar: 'ست أيقونات منقوشة: ميثاق، مجلس، درع، قفل، يدان بالعطاء، مصافحة للتعاون.',
      en: 'Six engraved icons: charter scroll, council table, shield, lock, giving hands, collaborative handshake.',
      ru: 'Шесть выгравированных иконок: свиток устава, стол совета, щит, замок, руки помощи и рукопожатие сотрудничества.',
    },
    details: [
      {
        heading: {
          ar: 'الميثاق',
          en: 'Charter',
          ru: 'Устав',
        },
        text: {
          ar: 'وثيقة شرعية تحدد الأدوار، آليات اتخاذ القرار، والتوفيق بين أفراد العائلة وفق تعاليم القرآن والسنة.',
          en: 'A Sharia-grounded document defining roles, decision pathways, and conflict resolution guided by Quran and Sunnah.',
          ru: 'Документ на основе шариата, определяющий роли, процедуры принятия решений и урегулирование конфликтов в духе Корана и Сунны.',
        },
      },
      {
        heading: {
          ar: 'هياكل الحوكمة',
          en: 'Governance Bodies',
          ru: 'Органы управления',
        },
        text: {
          ar: 'مجلس العائلة، اللجنة الاستثمارية، واللجنة الخيرية يعملون بتنسيق واضح ويقدمون تقارير دورية للأسرة.',
          en: 'Family council, investment committee, and philanthropy board coordinate with clear mandates and periodic reporting.',
          ru: 'Семейный совет, инвестиционный комитет и благотворительный совет работают согласованно по чётким мандатам и предоставляют регулярные отчёты семье.',
        },
      },
      {
        heading: {
          ar: 'إدارة المخاطر',
          en: 'Risk Management',
          ru: 'Управление рисками',
        },
        text: {
          ar: 'إطار صارم يشمل حدود التعرض، المراجعة المستقلة، واستخدام أدوات قياس متقدمة للتقليل من المفاجآت.',
          en: 'A rigorous framework combining exposure limits, independent audits, and advanced analytics to minimise surprises.',
          ru: 'Строгая система лимитов, независимых проверок и продвинутой аналитики для минимизации непредвиденных событий.',
        },
      },
      {
        heading: {
          ar: 'السرية والأمن',
          en: 'Confidentiality & Security',
          ru: 'Конфиденциальность и безопасность',
        },
        text: {
          ar: 'التزام بمعايير GDPR والقوانين المحلية، مع تشفير شامل وإدارة دقيقة للهويات والصلاحيات.',
          en: 'GDPR and local compliance bolstered by full encryption and granular identity and permission controls.',
          ru: 'Соблюдение GDPR и местного законодательства, сквозное шифрование и точное управление идентификацией и правами доступа.',
        },
      },
      {
        heading: {
          ar: 'البذل والخدمة',
          en: 'Giving & Service',
          ru: 'Благотворительность и служение',
        },
        text: {
          ar: 'سياسات واضحة لتخصيص نسب من الأرباح للأعمال الخيرية، وتشجيع أفراد العائلة على اقتراح المبادرات.',
          en: 'Clear policies allocate profit portions to charity while inviting family members to propose initiatives.',
          ru: 'Понятные политики выделяют долю прибыли на благотворительность и поощряют членов семьи предлагать инициативы.',
        },
      },
      {
        heading: {
          ar: 'التعاون والتطوير',
          en: 'Collaboration & Growth',
          ru: 'Сотрудничество и развитие',
        },
        text: {
          ar: 'جلسات استراتيجية دورية، مختبرات ابتكار، وبرامج تدريبية تُبقي العائلة متحدة ومتجددة.',
          en: 'Strategic sessions, innovation labs, and training tracks keep the family united and progressive.',
          ru: 'Стратегические сессии, лаборатории инноваций и обучающие программы поддерживают единство и развитие семьи.',
        },
      },
    ],
    chart: {
      ar: 'مصفوفة تلخص اللجان، أدوارها، وأصحاب المصلحة، مع مخطط توزيع للميزانية بين الاستثمار والخير والتعليم.',
      en: 'Matrix summarising committees, roles, stakeholders, plus budget distribution chart for investment, charity, and education.',
      ru: 'Матрица, описывающая комитеты, их роли и стейкхолдеров, а также диаграмма распределения бюджета между инвестициями, благотворительностью и образованием.',
    },
  },
]
const App = () => {
  const [theme, setTheme] = useState<Theme>('light')
  const [language, setLanguage] = useState<Language>('ar')
  const [screen, setScreen] = useState<Screen>('splash')
  const [isGuest, setIsGuest] = useState(false)
  const [portfolioTab, setPortfolioTab] = useState<'direct' | 'venture' | 'research'>(
    'direct',
  )
  const { currency } = useLocaleFormatter(language)
  const t = translations[language]
  const totalAssets = 185_000_000
  const yearToDateChange = 0.036
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language === 'ar' ? 'ar' : language === 'ru' ? 'ru' : 'en'
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.body.classList.toggle('splash-active', screen === 'splash')
    return () => {
      document.body.classList.remove('splash-active')
    }
  }, [screen])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setIsNavOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    setActiveModal(null)
    setIsNavOpen(false)
  }, [screen])

  useEffect(() => {
    if (typeof document === 'undefined') return
    if (activeModal || isNavOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
      }
    }
  }, [activeModal, isNavOpen])

  const toggleNav = () => setIsNavOpen((prev) => !prev)
  const handleNavigate = (destination: Screen) => {
    setScreen(destination)
    setIsNavOpen(false)
    setActiveModal(null)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  const handleModalOpen = (id: string) => setActiveModal(id)
  const closeModal = () => setActiveModal(null)

  const handleEnterGuest = () => {
    setIsGuest(true)
    setScreen('presentation')
  }

  const handleEnterFullDemo = () => {
    setIsGuest(false)
    setScreen('dashboard')
  }

  const handleBackToSplash = () => {
    setScreen('splash')
    setIsNavOpen(false)
    setActiveModal(null)
  }

  const renderSplash = () => {
    return (
      <div className="splash-screen">
        <div className="splash-content">
          <div className="splash-logo">
            <img src={logoImage} alt={t.brand} />
          </div>

          <p className="splash-tagline">{t.splashTagline}</p>
          <p className="splash-description">{t.splashDescription}</p>

          <button className="primary splash-enter" onClick={handleEnterGuest}>
            {t.enterDemo}
          </button>
          <div className="splash-quick-controls">
            <button
              className="splash-control"
              onClick={() =>
                setLanguage(language === 'ar' ? 'en' : language === 'en' ? 'ru' : 'ar')
              }
              aria-label={t.languageIconLabel}
              title={t.languageIconLabel}
            >
              <LanguageIcon />
            </button>
            <button
              className="splash-control"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={t.themeIconLabel}
              title={t.themeIconLabel}
            >
              <ThemeIcon />
            </button>
          </div>
        </div>
      </div>
    )
  }

  const renderGuest = () => (
    <div className="guest-tour">
      <div className="guest-header">
        <div>
          <h2>{t.guestHeading}</h2>
          <p>{t.guestDescription}</p>
        </div>
        <div className="guest-buttons">
          <button onClick={() => handleNavigate('presentation')}>
            {t.startPresentation}
          </button>
          <button className="ghost" onClick={handleBackToSplash}>
            {t.backToSplash}
          </button>
        </div>
      </div>
      <div className="guest-grid">
        {t.guestCards.map((card) => (
          <article key={card.title.en} className="guest-card">
            <h3>{card.title[language]}</h3>
            <p>{card.body[language]}</p>
          </article>
        ))}
      </div>
      <section className="guest-portfolio-preview">
        <header>
          <h3>{translations[language].primaryNavigation.portfolio.label}</h3>
          <p>{translations[language].primaryNavigation.portfolio.description}</p>
        </header>
        <div className="suite-grid">
          {investmentSuites.map((suite) => (
            <div key={suite.id} className="suite-card">
              <div className="suite-header">
                <h4>{suite.name[language]}</h4>
                <span className="suite-performance">{suite.performance}</span>
              </div>
              <p className="suite-summary">{suite.summary[language]}</p>
              <div className="suite-meta">
                <span>{suite.horizon[language]}</span>
                <span>{suite.risk[language]}</span>
              </div>
              <div className="suite-allocation">
                <span>{suite.allocation}%</span>
                <div className="allocation-bar">
                  <div style={{ width: `${suite.allocation}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )

  const renderPresentation = () => (
    <div className="presentation">
      <section className="section-header presentation-header">
        <div>
          <h2>{t.presentationTitle}</h2>
          <p>{t.presentationIntro}</p>
        </div>
      </section>
      <div className="presentation-grid">
        {presentationBlocks.map((block) => (
          <article key={block.id} className="presentation-card">
            <div className="presentation-card-head">
              <h3>{block.title[language]}</h3>
            </div>
            <p className="presentation-summary">{block.summary[language]}</p>
            <div className="presentation-visual">{block.visual[language]}</div>
            {block.steps && (
              <ul className="presentation-steps">
                {block.steps.map((step, index) => (
                  <li key={index}>{step[language]}</li>
                ))}
              </ul>
            )}
            <button
              className="primary-outline"
              onClick={() => handleModalOpen(block.id)}
            >
              {block.buttonLabel ? block.buttonLabel[language] : t.moreDetails}
            </button>
          </article>
        ))}
      </div>
    </div>
  )

  const renderDashboard = () => (
    <div className="dashboard">
      <section className="hero">
        <div className="value-card">
          <div className="value-meta">
            <h2>{t.totalAssets}</h2>
            <p>{currency.format(totalAssets)}</p>
          </div>
          <div className={`value-trend ${yearToDateChange >= 0 ? 'up' : 'down'}`}>
            <span>{t.growthSince}</span>
            <strong>{(yearToDateChange * 100).toFixed(1)}%</strong>
          </div>
        </div>
        <div className="notifications">
          <h3>{t.notifications}</h3>
          <ul>
            {notifications.map((note) => (
              <li key={note.id}>
                <p>{note.message[language]}</p>
                <span>{note.time[language]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="quick-links">
        <header>
          <h3>{t.quickLinks}</h3>
          <p>{t.insightsTitle}</p>
        </header>
        <div className="link-grid">
          {(Object.keys(t.primaryNavigation) as Array<Exclude<Screen, 'splash' | 'guest'>>).map(
            (key) => (
              <button key={key} onClick={() => handleNavigate(key)}>
                <span className="link-title">{t.primaryNavigation[key].label}</span>
                <span className="link-description">
                  {t.primaryNavigation[key].description}
                </span>
              </button>
            ),
          )}
        </div>
        <ul className="insights-list">
          {t.insights.map((insight, index) => (
            <li key={index}>{insight[language]}</li>
          ))}
        </ul>
      </section>
    </div>
  )

  const renderPortfolio = () => {
    return (
      <div className="portfolio">
        <section className="section-header">
          <div>
            <h2>{t.primaryNavigation.portfolio.label}</h2>
            <p>{t.primaryNavigation.portfolio.description}</p>
          </div>
          <div className="filters">
            <span>{t.filtersTitle}</span>
            <div className="chip-group">
              <button>ROI</button>
              <button>IRR</button>
              <button>Risk</button>
              <button>Duration</button>
            </div>
          </div>
        </section>
        <div className="suite-grid">
          {investmentSuites.map((suite) => (
            <article key={suite.id} className="suite-card">
              <div className="suite-header">
                <h3>{suite.name[language]}</h3>
                <span className="suite-performance">{suite.performance}</span>
              </div>
              <p className="suite-summary">{suite.summary[language]}</p>
              <div className="suite-meta">
                <span>{suite.horizon[language]}</span>
                <span>{suite.risk[language]}</span>
              </div>
              <div className="suite-allocation">
                <span>{suite.allocation}%</span>
                <div className="allocation-bar">
                  <div style={{ width: `${suite.allocation}%` }} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="tabs">
          <div className="tab-buttons">
            {(Object.keys(t.portfolioTabs) as Array<'direct' | 'venture' | 'research'>).map(
              (tabKey) => (
                <button
                  key={tabKey}
                  className={portfolioTab === tabKey ? 'active' : ''}
                  onClick={() => setPortfolioTab(tabKey)}
                >
                  {t.portfolioTabs[tabKey]}
                </button>
              ),
            )}
          </div>
          <div className="tab-content">
            {portfolioTab === 'direct' &&
              directInvestments.map((item) => (
                <div key={item.id} className="tab-card">
                  <div className="tab-card-head">
                    <h4>{item.title[language]}</h4>
                    <span>{item.allocation}</span>
                  </div>
                  <p className="meta">
                    {item.region[language]} · {item.forecast}
                  </p>
                  <p>{item.description[language]}</p>
                </div>
              ))}
            {portfolioTab === 'venture' &&
              ventureInvestments.map((item) => (
                <div key={item.id} className="tab-card">
                  <div className="tab-card-head">
                    <h4>{item.title[language]}</h4>
                    <span>{item.stage}</span>
                  </div>
                  <p className="meta">
                    {item.focus[language]} · {item.allocation}
                  </p>
                  <p>{item.description[language]}</p>
                </div>
              ))}
            {portfolioTab === 'research' &&
              researchBriefs.map((item) => (
                <div key={item.id} className="tab-card">
                  <div className="tab-card-head">
                    <h4>{item.title[language]}</h4>
                    <span>{item.published}</span>
                  </div>
                  <p className="meta">{item.author}</p>
                  <p>{item.summary[language]}</p>
                  <button className="ghost">{t.openReport}</button>
                </div>
              ))}
          </div>
        </div>
      </div>
    )
  }

  const renderHistory = () => (
    <div className="history">
      <section className="section-header">
        <div>
          <h2>{t.historyTitle}</h2>
          <p>{t.primaryNavigation.history.description}</p>
        </div>
        <div className="history-actions">
          <button className="primary-outline">{t.historyExport}</button>
          <button className="ghost">{t.historyLink}</button>
        </div>
      </section>
      <div className="history-filters">
        <input placeholder={t.historyFilters.range} />
        <input placeholder={t.historyFilters.amount} />
        <input placeholder={t.historyFilters.type} />
        <input placeholder={t.historyFilters.search} />
      </div>
      <div className="history-list">
        {historyLedger.map((entry) => (
          <div key={entry.id} className="history-item">
            <div>
              <h4>{entry.type[language]}</h4>
              <p>{entry.details[language]}</p>
            </div>
            <div className="history-meta">
              <span>{entry.date}</span>
              <strong>{entry.amount}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderDonations = () => (
    <div className="donations">
      <section className="section-header">
        <div>
          <h2>{t.donationsTitle}</h2>
          <p>{t.donationsSubtitle}</p>
        </div>
      </section>
      <div className="donation-grid">
        {givingProjects.map((project) => (
          <article key={project.id} className="donation-card">
            <header>
              <h3>{project.title[language]}</h3>
              <span className="goal">{project.goal}</span>
            </header>
            <p className="focus">{project.focus[language]}</p>
            <p className="impact">{project.impact[language]}</p>
            <p className="report">{project.report[language]}</p>
            <div className="actions">
              <button className="primary">{t.donate}</button>
              <button className="ghost">{t.scheduleDonation}</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )

  const renderDocuments = () => (
    <div className="documents">
      <section className="section-header">
        <div>
          <h2>{t.documentsTitle}</h2>
          <p>{t.documentsSubtitle}</p>
        </div>
      </section>
      <div className="document-grid">
        {documentsLibrary.map((doc) => (
          <article key={doc.id} className="document-card">
            <h3>{doc.title[language]}</h3>
            <p>{doc.summary[language]}</p>
            <div className="document-meta">
              <span>{doc.lastUpdated}</span>
              <button className="ghost">{t.viewDocument}</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )

  const renderSupport = () => (
    <div className="support">
      <section className="section-header">
        <div>
          <h2>{t.supportTitle}</h2>
          <p>{t.supportSubtitle}</p>
        </div>
        <div className="support-actions">
          <button className="primary">{t.startChat}</button>
          <button className="ghost">{t.callUs}</button>
        </div>
      </section>
      <div className="support-grid">
        <div className="support-card">
          <h3>{t.faqTitle}</h3>
          <ul>
            {faqEntries.map((faq) => (
              <li key={faq.id}>
                <strong>{faq.question[language]}</strong>
                <p>{faq.answer[language]}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="support-card">
          <h3>{t.knowledgeBase}</h3>
          <p>
            {
              {
                ar: 'مجموعة مقالات وشرائح تدريبية بالعربية والإنجليزية، مع مقاطع فيديو قصيرة من فريق UNICAP.',
                en: 'Curated articles and training decks in Arabic and English, accompanied by short advisor videos.',
                ru: 'Подборка статей и обучающих материалов на арабском и английском с короткими видео от команды UNICAP.',
              }[language]
            }
          </p>
          <button className="ghost">{t.openReport}</button>
        </div>
      </div>
    </div>
  )

  const renderTransfers = () => {
    const transfersCopy: {
      type: Localized
      amount: Localized
      from: Localized
      to: Localized
      note: Localized
      draft: Localized
      typeOptions: Array<{ id: string; label: Localized }>
      fromOptions: Array<{ id: string; label: Localized }>
      toOptions: Array<{ id: string; label: Localized }>
    } = {
      type: {
        ar: 'نوع العملية',
        en: 'Transfer type',
        ru: 'Тип операции',
      },
      amount: {
        ar: 'المبلغ',
        en: 'Amount',
        ru: 'Сумма',
      },
      from: {
        ar: 'الحساب المصدر',
        en: 'From account',
        ru: 'Со счёта',
      },
      to: {
        ar: 'الحساب المستفيد',
        en: 'Destination account',
        ru: 'На счёт',
      },
      note: {
        ar: 'ملاحظة للمراجعة',
        en: 'Approval note',
        ru: 'Комментарий для согласования',
      },
      draft: {
        ar: 'حفظ كمسودة',
        en: 'Save draft',
        ru: 'Сохранить черновик',
      },
      typeOptions: [
        {
          id: 'internal',
          label: {
            ar: 'تحويل داخلي',
            en: 'Internal transfer',
            ru: 'Внутренний перевод',
          },
        },
        {
          id: 'external',
          label: {
            ar: 'تحويل إلى بنك',
            en: 'External bank transfer',
            ru: 'Внешний банковский перевод',
          },
        },
        {
          id: 'charity',
          label: {
            ar: 'تحويل خيري',
            en: 'Charitable allocation',
            ru: 'Благотворительный перевод',
          },
        },
      ],
      fromOptions: [
        {
          id: 'waqf',
          label: {
            ar: 'محفظة الوقف الرئيسية',
            en: 'Primary waqf portfolio',
            ru: 'Основной вакф-портфель',
          },
        },
        {
          id: 'liquidity',
          label: {
            ar: 'حساب السيولة',
            en: 'Liquidity reserve',
            ru: 'Резерв ликвидности',
          },
        },
      ],
      toOptions: [
        {
          id: 'charity',
          label: {
            ar: 'صندوق العطاء',
            en: 'Giving fund',
            ru: 'Благотворительный фонд',
          },
        },
        {
          id: 'partner',
          label: {
            ar: 'حساب شريك',
            en: 'Partner account',
            ru: 'Счёт партнёра',
          },
        },
      ],
    }

    return (
      <div className="transfers">
        <section className="section-header">
          <div>
            <h2>{t.transfersTitle}</h2>
            <p>{t.transfersSubtitle}</p>
          </div>
        </section>
        <form className="transfer-form">
          <label>
            {transfersCopy.type[language]}
            <select>
              {transfersCopy.typeOptions.map((option) => (
                <option key={option.id}>{option.label[language]}</option>
              ))}
            </select>
          </label>
          <label>
            {transfersCopy.amount[language]}
            <input placeholder="USD" />
          </label>
          <label>
            {transfersCopy.from[language]}
            <select>
              {transfersCopy.fromOptions.map((option) => (
                <option key={option.id}>{option.label[language]}</option>
              ))}
            </select>
          </label>
          <label>
            {transfersCopy.to[language]}
            <select>
              {transfersCopy.toOptions.map((option) => (
                <option key={option.id}>{option.label[language]}</option>
              ))}
            </select>
          </label>
          <label>
            {transfersCopy.note[language]}
            <textarea rows={3} />
          </label>
          <div className="actions">
            <button className="primary">{t.confirmTransfer}</button>
            <button type="button" className="ghost">
              {transfersCopy.draft[language]}
            </button>
          </div>
        </form>
      </div>
    )
  }

  const renderSettings = () => {
    const settingsCopy: {
      profileTitle: Localized
      name: Localized
      phone: Localized
      email: Localized
      securityTitle: Localized
      familyRolesTitle: Localized
      tfa: Localized
      biometric: Localized
      alerts: Localized
      languageTheme: Localized
      digitalLegacy: Localized
      digitalLegacyText: Localized
    } = {
      profileTitle: {
        ar: 'الملف الشخصي',
        en: 'Profile',
        ru: 'Профиль',
      },
      name: {
        ar: 'الاسم',
        en: 'Name',
        ru: 'Имя',
      },
      phone: {
        ar: 'الهاتف',
        en: 'Phone',
        ru: 'Телефон',
      },
      email: {
        ar: 'البريد',
        en: 'Email',
        ru: 'Email',
      },
      securityTitle: {
        ar: 'الأمان',
        en: 'Security',
        ru: 'Безопасность',
      },
      familyRolesTitle: {
        ar: 'أدوار العائلة',
        en: 'Family roles',
        ru: 'Роли в семье',
      },
      tfa: {
        ar: 'المصادقة الثنائية مفعلة',
        en: 'Two-factor enabled',
        ru: 'Двухфакторная защита включена',
      },
      biometric: {
        ar: 'الدخول البيومتري متوفر على الأجهزة الموثوقة',
        en: 'Biometric login active on trusted devices',
        ru: 'Биометрический вход активен на доверенных устройствах',
      },
      alerts: {
        ar: 'التنبيهات ترسل على البريد والرسائل',
        en: 'Alerts delivered by email and SMS',
        ru: 'Уведомления отправляются по email и SMS',
      },
      languageTheme: {
        ar: 'اللغة والمظهر',
        en: 'Language & Theme',
        ru: 'Язык и тема',
      },
      digitalLegacy: {
        ar: 'الوريث الرقمي',
        en: 'Digital legacy',
        ru: 'Цифровое наследие',
      },
      digitalLegacyText: {
        ar: 'حدد الوصي الموثوق للوصول في الظروف الطارئة مع بروتوكول مراجعة شرعي.',
        en: 'Nominate a trusted guardian for emergency continuity with Sharia review protocol.',
        ru: 'Назначьте доверенного хранителя на случай чрезвычайных обстоятельств с шариатским протоколом согласования.',
      },
    }

    return (
      <div className="settings">
        <section className="section-header">
          <div>
            <h2>{t.settingsTitle}</h2>
            <p>{t.settingsSubtitle}</p>
          </div>
        </section>
        <div className="settings-grid">
          <article className="settings-card">
            <h3>{settingsCopy.profileTitle[language]}</h3>
            <ul>
              <li>
                <strong>{settingsCopy.name[language]}:</strong>{' '}
                {language === 'ar'
                  ? 'أمينة بنت خالد'
                  : language === 'ru'
                  ? 'Амина бинт Халид'
                  : 'Amina bint Khalid'}
              </li>
              <li>
                <strong>{settingsCopy.phone[language]}:</strong> +966 5 5555 5555
              </li>
              <li>
                <strong>{settingsCopy.email[language]}:</strong>{' '}
                legacy@family.example
              </li>
            </ul>
          </article>
          <article className="settings-card">
            <h3>{settingsCopy.securityTitle[language]}</h3>
            <ul>
              <li>{settingsCopy.tfa[language]}</li>
              <li>{settingsCopy.biometric[language]}</li>
              <li>{settingsCopy.alerts[language]}</li>
            </ul>
          </article>
          <article className="settings-card">
            <h3>{settingsCopy.familyRolesTitle[language]}</h3>
            <ul>
              {familyRoles.map((role) => (
                <li key={role.id}>
                  <strong>{role.title[language]}:</strong> {role.permissions[language]}
                </li>
              ))}
            </ul>
          </article>
          <article className="settings-card">
            <h3>{settingsCopy.languageTheme[language]}</h3>
            <div className="toggle-group vertical">
              <button onClick={() => setLanguage(language === 'ar' ? 'en' : language === 'en' ? 'ru' : 'ar')}>
                {t.switchLanguage}
              </button>
              <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                {t.switchTheme}
              </button>
            </div>
          </article>
          <article className="settings-card">
            <h3>{settingsCopy.digitalLegacy[language]}</h3>
            <p>{settingsCopy.digitalLegacyText[language]}</p>
          </article>
        </div>
      </div>
    )
  }

  const renderModal = () => {
    if (!activeModal) {
      return null
    }

    const block = presentationBlocks.find((item) => item.id === activeModal)
    if (!block) {
      return null
    }

    return (
      <div className="modal-backdrop" onClick={closeModal}>
        <div
          className="modal-panel"
          role="dialog"
          aria-modal="true"
          aria-label={block.title[language]}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="icon-button modal-close"
            onClick={closeModal}
            aria-label={t.close}
          >
            ×
          </button>
          <div className="modal-head">
            <h3>{block.title[language]}</h3>
            <p className="modal-summary">{block.summary[language]}</p>
          </div>
          <div className="modal-visual">{block.visual[language]}</div>
          {block.details.length > 0 && (
            <div className="modal-details">
              {block.details.map((detail, index) => (
                <section key={index} className="modal-detail-section">
                  {detail.heading && (
                    <h4 className="modal-detail-heading">{detail.heading[language]}</h4>
                  )}
                  <p>{detail.text[language]}</p>
                </section>
              ))}
            </div>
          )}
          {block.quotes && (
            <div className="modal-quotes">
              {block.quotes.map((quote, index) => (
                <blockquote key={index}>
                  <p>{quote.text[language]}</p>
                  <cite>{quote.source[language]}</cite>
                </blockquote>
              ))}
            </div>
          )}
          {block.chart && <div className="modal-chart">{block.chart[language]}</div>}
          <button className="primary full-width" onClick={closeModal}>
            {t.close}
          </button>
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (screen) {
      case 'presentation':
        return renderPresentation()
      case 'guest':
        return renderGuest()
      case 'dashboard':
        return renderDashboard()
      case 'portfolio':
        return renderPortfolio()
      case 'history':
        return renderHistory()
      case 'donations':
        return renderDonations()
      case 'documents':
        return renderDocuments()
      case 'support':
        return renderSupport()
      case 'transfers':
        return renderTransfers()
      case 'settings':
        return renderSettings()
      default:
        return <p className="placeholder">{t.emptyState}</p>
    }
  }

  if (screen === 'splash') {
    return renderSplash()
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-left">
          <button
            className={`nav-toggle ${isNavOpen ? 'active' : ''}`}
            onClick={toggleNav}
            aria-label={t.menu}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="branding">
            <div className="brand-logo-frame">
              <img src={logoImage} alt={t.brand} className="brand-logo" />
            </div>
            <div>
              <span className="brand-title">{t.brand}</span>
              <span className="brand-subtitle">{t.brandSubtitle}</span>
            </div>
          </div>
        </div>
        <div className="header-controls">
          <div className="header-icons">
            <button
              className="icon-button"
              onClick={() => setLanguage(language === 'ar' ? 'en' : language === 'en' ? 'ru' : 'ar')}
              aria-label={t.languageIconLabel}
              title={t.languageIconLabel}
            >
              <LanguageIcon />
            </button>
            <button
              className="icon-button"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={t.themeIconLabel}
              title={t.themeIconLabel}
            >
              <ThemeIcon />
            </button>
          </div>
          <button
            className="ghost"
            onClick={() => handleNavigate(isGuest ? 'presentation' : 'dashboard')}
          >
            {isGuest ? t.openGuest : t.primaryNavigation.dashboard.label}
          </button>
          <button className="ghost" onClick={handleBackToSplash}>
            {t.backToSplash}
          </button>
          <button className="primary" onClick={handleEnterFullDemo}>
            {isGuest ? t.simulatedLogin : t.enterSecure}
          </button>
        </div>
      </header>
      <div className="app-body">
        <nav className={`side-nav ${isNavOpen ? 'open' : ''}`}>
          <ul>
            {(Object.keys(t.primaryNavigation) as Array<Exclude<Screen, 'splash' | 'guest'>>).map(
              (key) => (
                <li key={key}>
                  <button
                    className={screen === key ? 'active' : ''}
                    onClick={() => handleNavigate(key)}
                  >
                    <span>{t.primaryNavigation[key].label}</span>
                    <small>{t.primaryNavigation[key].description}</small>
                  </button>
                </li>
              ),
            )}
          </ul>
        </nav>
        {isNavOpen && <div className="nav-overlay" onClick={toggleNav} />}
        <main className="content-area">{renderContent()}</main>
      </div>
      {renderModal()}
    </div>
  )
}

export default App

