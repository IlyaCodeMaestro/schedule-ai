export type Language = "ru" | "kk" | "en"

export const translations = {
  ru: {
    // Navigation
    dashboard: "Панель управления",
    teachers: "Преподаватели",
    classes: "Классы",
    rooms: "Кабинеты",
    schedule: "Расписание",
    analytics: "Аналитика",
    integrations: "Интеграции",
    settings: "Настройки",

    // Analytics
    analyticsTitle: "Аналитика и отчеты",
    analyticsSubtitle: "Премиум-аналитика с ИИ-рекомендациями",
    efficiency: "Эффективность",
    coverage: "Покрытие",
    roomUtilization: "Использование кабинетов",
    conflicts: "Конфликты",
    aiForecasting: "ИИ-прогнозирование",
    analyzing: "Анализирую...",
    exportReport: "Экспорт отчета",

    // Time periods
    week: "Неделя",
    month: "Месяц",
    quarter: "Квартал",
    year: "Год",

    // Common
    premium: "ПРЕМИУМ",
    pro: "PRO",
    loading: "Загрузка...",
  },
  kk: {
    // Navigation
    dashboard: "Басқару панелі",
    teachers: "Мұғалімдер",
    classes: "Сыныптар",
    rooms: "Кабинеттер",
    schedule: "Кесте",
    analytics: "Аналитика",
    integrations: "Интеграциялар",
    settings: "Параметрлер",

    // Analytics
    analyticsTitle: "Аналитика және есептер",
    analyticsSubtitle: "ЖИ ұсыныстарымен премиум аналитика",
    efficiency: "Тиімділік",
    coverage: "Қамту",
    roomUtilization: "Кабинеттерді пайдалану",
    conflicts: "Қақтығыстар",
    aiForecasting: "ЖИ болжау",
    analyzing: "Талдау...",
    exportReport: "Есепті экспорттау",

    // Time periods
    week: "Апта",
    month: "Ай",
    quarter: "Тоқсан",
    year: "Жыл",

    // Common
    premium: "ПРЕМИУМ",
    pro: "PRO",
    loading: "Жүктелуде...",
  },
  en: {
    // Navigation
    dashboard: "Dashboard",
    teachers: "Teachers",
    classes: "Classes",
    rooms: "Rooms",
    schedule: "Schedule",
    analytics: "Analytics",
    integrations: "Integrations",
    settings: "Settings",

    // Analytics
    analyticsTitle: "Analytics & Reports",
    analyticsSubtitle: "Premium analytics with AI recommendations",
    efficiency: "Efficiency",
    coverage: "Coverage",
    roomUtilization: "Room Utilization",
    conflicts: "Conflicts",
    aiForecasting: "AI Forecasting",
    analyzing: "Analyzing...",
    exportReport: "Export Report",

    // Time periods
    week: "Week",
    month: "Month",
    quarter: "Quarter",
    year: "Year",

    // Common
    premium: "PREMIUM",
    pro: "PRO",
    loading: "Loading...",
  },
}

export const getTranslation = (key: string, language: Language): string => {
  const keys = key.split(".")
  let value: any = translations[language]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}
