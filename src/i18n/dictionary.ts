export const locales = ["he", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export type EventCard = {
  id: string;
  title: string;
  text: string;
  tag: string;
};

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  skip: string;
  brand: string;
  brandBar: string;
  navEvents: string;
  navKaraoke: string;
  navMenu: string;
  navVisit: string;
  ctaBook: string;
  langLabel: string;
  langHe: string;
  langEn: string;
  langRu: string;
  openMenu: string;
  closeMenu: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  heroSub: string;
  heroAside: string;
  ctaWhatsapp: string;
  ctaWeek: string;
  scrollHint: string;
  cowAria: string;
  stamp18: string;
  tape: string;
  marquee: string[];
  eventsKicker: string;
  eventsTitle: string;
  eventsLead: string;
  events: EventCard[];
  karaokeKicker: string;
  karaokeTitle: string;
  karaokeLead: string;
  karaokePriceLabel: string;
  karaokePrice: string;
  karaokeNoTablesTitle: string;
  karaokeNoTables: string;
  karaokeAgeTitle: string;
  karaokeAge: string;
  karaokeNote: string;
  menuKicker: string;
  menuTitle: string;
  menuLead: string;
  menuCocktails: string;
  menuCocktailsPrice: string;
  menuCocktailsText: string;
  menuShots: string;
  menuShotsPrice: string;
  menuShotsText: string;
  menuSeasonal: string;
  menuSeasonalPrice: string;
  menuSeasonalText: string;
  receiptHead: string;
  receiptFoot: string;
  visitKicker: string;
  visitTitle: string;
  visitLead: string;
  addressLabel: string;
  address: string;
  neighborhood: string;
  mapsCta: string;
  instagramCta: string;
  whatsappPrefill: string;
  footerTag: string;
  footerRights: string;
  footerAge: string;
  disclaimer: string;
};

const en: Dictionary = {
  metaTitle: "Karaoke bar Haifa | PORT BAR",
  metaDescription:
    "Karaoke bar at Pier 9, Haifa Port. Karaoke nights, championship, quizzes, stand-up, 90s disco, movies, birthdays, craft beer. 18+.",
  skip: "Skip to content",
  brand: "PORT",
  brandBar: "BAR",
  navEvents: "What's on",
  navKaraoke: "Karaoke",
  navMenu: "Drinks",
  navVisit: "Find us",
  ctaBook: "Message us",
  langLabel: "Language",
  langHe: "HE",
  langEn: "EN",
  langRu: "RU",
  openMenu: "Menu",
  closeMenu: "Close",
  heroLine1: "MIC",
  heroLine2: "IS ON.",
  heroLine3: "YOU IN?",
  heroSub: "Karaoke bar. Haifa port. The cow got here first.",
  heroAside: "PIER 9 · HAIFA PORT",
  ctaWhatsapp: "WhatsApp",
  ctaWeek: "What's on",
  scrollHint: "Scroll",
  cowAria: "PORT BAR cow in magenta sunglasses",
  stamp18: "18+",
  tape: "LIVE",
  marquee: [
    "KARAOKE",
    "CHAMPIONSHIP",
    "QUIZ",
    "STAND-UP",
    "90s DISCO",
    "MOVIES",
    "LECTURES",
    "BIRTHDAYS",
    "CRAFT BEER",
  ],
  eventsKicker: "This week",
  eventsTitle: "What's on",
  eventsLead: "Pick a night. Show up. We are not a quiet bar.",
  events: [
    {
      id: "championship",
      title: "Karaoke championship",
      text: "We keep score. You keep the mic. If you lose, you buy.",
      tag: "LOUD",
    },
    {
      id: "quiz",
      title: "Quiz night",
      text: "Bring a team. Or three strangers and too much confidence.",
      tag: "QUIZ",
    },
    {
      id: "standup",
      title: "Stand-up",
      text: "A stool. A mic. A room that answers back.",
      tag: "LIVE",
    },
    {
      id: "disco",
      title: "90s disco",
      text: "If you know the song, you're in. If you don't — dance anyway.",
      tag: "90s",
    },
    {
      id: "movies",
      title: "Movie night",
      text: "Screen on. Talk later. Beer is fine.",
      tag: "FILM",
    },
    {
      id: "lectures",
      title: "Talks",
      text: "One smart hour. Then karaoke ruins the mood on purpose.",
      tag: "TALK",
    },
  ],
  karaokeKicker: "House rules",
  karaokeTitle: "Want the mic?",
  karaokeLead: "Then take it. That is the game here.",
  karaokePriceLabel: "To sing",
  karaokePrice: "50 ₪",
  karaokeNoTablesTitle: "Tables",
  karaokeNoTables: "On karaoke nights we don't hold tables. You sit where you sit.",
  karaokeAgeTitle: "Door",
  karaokeAge: "18+",
  karaokeNote:
    "Birthday? Championship night? Write us. We'll say if the room is already packed.",
  menuKicker: "Drinks",
  menuTitle: "What we pour",
  menuLead: "Short list. Honest prices.",
  menuCocktails: "Cocktails",
  menuCocktailsPrice: "50–60 ₪",
  menuCocktailsText: "Cold. Strong enough for the second song.",
  menuShots: "Shots",
  menuShotsPrice: "30 ₪",
  menuShotsText: "Down. Next song.",
  menuSeasonal: "Seasonal",
  menuSeasonalPrice: "Ask",
  menuSeasonalText: "Halloween, and whatever we made this month.",
  receiptHead: "PORT BAR · HAIFA",
  receiptFoot: "NO TABLE HOLD ON KARAOKE NIGHTS",
  visitKicker: "Find us",
  visitTitle: "Pier 9",
  visitLead: "Haifa Port. Look for the cow in magenta glasses. That's us.",
  addressLabel: "Address",
  address: "Pier 9, Haifa Port",
  neighborhood: "Haifa, Israel",
  mapsCta: "Maps",
  instagramCta: "Instagram",
  whatsappPrefill:
    "Hi PORT BAR, what's on tonight? Name: ___ / How many: ___",
  footerTag: "Karaoke. Nights out. A cow in sunglasses. 18+.",
  footerRights: "PORT BAR, Haifa",
  footerAge: "18+",
  disclaimer:
    "Fiction. The bar, address, prices and contacts are made up.",
};

const he: Dictionary = {
  metaTitle: "בר קריוקי בחיפה | PORT BAR",
  metaDescription:
    "בר קריוקי בנמל חיפה, רציף 9. ערבי קריוקי, אליפות, חידונים, סטנד־אפ, דיסקו שנות ה־90, סרטים, ימי הולדת, בירה קראפט. 18+.",
  skip: "דלגו לתוכן",
  brand: "PORT",
  brandBar: "BAR",
  navEvents: "מה יש",
  navKaraoke: "קריוקי",
  navMenu: "שתייה",
  navVisit: "איך מגיעים",
  ctaBook: "כתבו לנו",
  langLabel: "שפה",
  langHe: "HE",
  langEn: "EN",
  langRu: "RU",
  openMenu: "תפריט",
  closeMenu: "סגירה",
  heroLine1: "המיק",
  heroLine2: "דולק.",
  heroLine3: "עולים?",
  heroSub: "בר קריוקי. נמל חיפה. הפרה כבר בפנים.",
  heroAside: "רציף 9 · נמל חיפה",
  ctaWhatsapp: "וואטסאפ",
  ctaWeek: "מה יש",
  scrollHint: "גללו",
  cowAria: "הפרה של PORT BAR עם משקפיים ורודים",
  stamp18: "18+",
  tape: "חי",
  marquee: [
    "קריוקי",
    "אליפות",
    "חידון",
    "סטנד־אפ",
    "דיסקו 90",
    "סרטים",
    "הרצאות",
    "ימי הולדת",
    "קראפט",
  ],
  eventsKicker: "השבוע",
  eventsTitle: "מה קורה",
  eventsLead: "אין פה שקט. בוחרים ערב, מגיעים.",
  events: [
    {
      id: "championship",
      title: "אליפות קריוקי",
      text: "אנחנו סופרים. אתם שרים. מי שהפסיד — מזמין את הסיבוב.",
      tag: "חזק",
    },
    {
      id: "quiz",
      title: "חידון",
      text: "מביאים קבוצה. או שלושה זרים וביטחון מופרז.",
      tag: "חידון",
    },
    {
      id: "standup",
      title: "סטנד־אפ",
      text: "כיסא. מיקרופון. קהל שלא שותק.",
      tag: "חי",
    },
    {
      id: "disco",
      title: "דיסקו 90",
      text: "זוכרים את השיר? מעולה. לא זוכרים? גם רוקדים.",
      tag: "90",
    },
    {
      id: "movies",
      title: "ערב סרט",
      text: "המסך דולק. מדברים אחרי. בירה מותרת.",
      tag: "סרט",
    },
    {
      id: "lectures",
      title: "הרצאות",
      text: "שעה בראש. אחר כך הקריוקי מקלקל בכוונה.",
      tag: "ראש",
    },
  ],
  karaokeKicker: "חוקי הבית",
  karaokeTitle: "רוצים את המיק?",
  karaokeLead: "אז לוקחים. ככה פה משחקים.",
  karaokePriceLabel: "לשיר",
  karaokePrice: "50 ₪",
  karaokeNoTablesTitle: "שולחנות",
  karaokeNoTables: "בערבי קריוקי לא שומרים שולחן. מי שהגיע — יושב.",
  karaokeAgeTitle: "כניסה",
  karaokeAge: "18+",
  karaokeNote: "יום הולדת? אליפות? כתבו לנו. נגיד אם כבר אין איפה לעמוד.",
  menuKicker: "שתייה",
  menuTitle: "מה שותים",
  menuLead: "קצר. מחירים בלי סיפורים.",
  menuCocktails: "קוקטיילים",
  menuCocktailsPrice: "50–60 ₪",
  menuCocktailsText: "קר. מחזיק לשיר השני.",
  menuShots: "שוטים",
  menuShotsPrice: "30 ₪",
  menuShotsText: "לגימה. שיר הבא.",
  menuSeasonal: "עונתי",
  menuSeasonalPrice: "תשאלו",
  menuSeasonalText: "הלואין, ומה שהמצאנו החודש.",
  receiptHead: "PORT BAR · חיפה",
  receiptFoot: "אין שמירת שולחן בערבי קריוקי",
  visitKicker: "איך מגיעים",
  visitTitle: "רציף 9",
  visitLead: "נמל חיפה. מחפשים פרה עם משקפיים ורודים. זה אנחנו.",
  addressLabel: "כתובת",
  address: "רציף 9, נמל חיפה",
  neighborhood: "חיפה",
  mapsCta: "מפה",
  instagramCta: "אינסטגרם",
  whatsappPrefill: "היי PORT, מה יש הערב? שם: ___ / כמה אנשים: ___",
  footerTag: "קריוקי. ערבים. פרה עם משקפיים. 18+.",
  footerRights: "PORT BAR, חיפה",
  footerAge: "18+",
  disclaimer: "מידע בדיוני. הבר, הכתובת, המחירים והפרטים — לא אמיתיים.",
};

const ru: Dictionary = {
  metaTitle: "Караоке бар Хайфа | PORT BAR",
  metaDescription:
    "Караоке бар в порту Хайфы, пирс 9. Караоке, чемпионат, квизы, стендап, дискотека 90-х, кино, дни рождения, крафт. 18+.",
  skip: "К содержанию",
  brand: "PORT",
  brandBar: "BAR",
  navEvents: "Афиша",
  navKaraoke: "Караоке",
  navMenu: "Бар",
  navVisit: "Где мы",
  ctaBook: "Написать",
  langLabel: "Язык",
  langHe: "HE",
  langEn: "EN",
  langRu: "RU",
  openMenu: "Меню",
  closeMenu: "Закрыть",
  heroLine1: "МИКРОФОН",
  heroLine2: "ГОТОВ.",
  heroLine3: "А ТЫ?",
  heroSub: "Караоке-бар. Порт Хайфы. Корова уже на месте.",
  heroAside: "ПИРС 9 · ПОРТ ХАЙФЫ",
  ctaWhatsapp: "WhatsApp",
  ctaWeek: "Афиша",
  scrollHint: "Дальше",
  cowAria: "Корова PORT BAR в розовых очках",
  stamp18: "18+",
  tape: "LIVE",
  marquee: [
    "КАРАОКЕ",
    "ЧЕМПИОНАТ",
    "КВИЗ",
    "СТЕНДАП",
    "ДИСКО 90-х",
    "КИНО",
    "ЛЕКЦИИ",
    "ДР",
    "КРАФТ",
  ],
  eventsKicker: "На этой неделе",
  eventsTitle: "Афиша",
  eventsLead: "Выбирай вечер и приходи. Тихих столиков нет.",
  events: [
    {
      id: "championship",
      title: "Чемпионат по караоке",
      text: "Мы считаем очки. Микрофон — у тебя. Проиграл — ставишь.",
      tag: "ГРОМКО",
    },
    {
      id: "quiz",
      title: "Квиз",
      text: "Приходи с командой. Нет своих — наберёшь за стойкой.",
      tag: "КВИЗ",
    },
    {
      id: "standup",
      title: "Стендап",
      text: "Табурет. Микрофон. Зал, который не молчит.",
      tag: "LIVE",
    },
    {
      id: "disco",
      title: "Дискотека 90-х",
      text: "Помнишь трек — наш человек. Не помнишь — всё равно танцуй.",
      tag: "90-е",
    },
    {
      id: "movies",
      title: "Кино",
      text: "Экран включён. Орать на фильм — после. Пиво можно.",
      tag: "КИНО",
    },
    {
      id: "lectures",
      title: "Лекции",
      text: "Час с головой. Потом караоке всё специально ломает.",
      tag: "ТЕМА",
    },
  ],
  karaokeKicker: "Правила бара",
  karaokeTitle: "Хочешь микрофон?",
  karaokeLead: "Бери. У нас так и играют.",
  karaokePriceLabel: "Спеть",
  karaokePrice: "50 ₪",
  karaokeNoTablesTitle: "Столики",
  karaokeNoTables:
    "В караоке-вечера столики не бронируем. Кто пришёл — тот сел.",
  karaokeAgeTitle: "Вход",
  karaokeAge: "18+",
  karaokeNote:
    "День рождения? Чемпионат? Напиши. Скажем, есть ли ещё куда встать.",
  menuKicker: "Бар",
  menuTitle: "Что наливаем",
  menuLead: "Коротко. Цены без сказки.",
  menuCocktails: "Коктейли",
  menuCocktailsPrice: "50–60 ₪",
  menuCocktailsText: "Холодные. Хватает на вторую песню.",
  menuShots: "Шоты",
  menuShotsPrice: "30 ₪",
  menuShotsText: "Выпил. Дальше поёшь.",
  menuSeasonal: "Сезон",
  menuSeasonalPrice: "Спросить",
  menuSeasonalText: "Хэллоуин и то, что придумали в этом месяце.",
  receiptHead: "PORT BAR · ХАЙФА",
  receiptFoot: "В КАРАОКЕ СТОЛИКИ НЕ БРОНИРУЕМ",
  visitKicker: "Где мы",
  visitTitle: "Пирс 9",
  visitLead: "Порт Хайфы. Ищи корову в розовых очках. Это мы.",
  addressLabel: "Адрес",
  address: "Пирс 9, порт Хайфы",
  neighborhood: "Хайфа",
  mapsCta: "Карта",
  instagramCta: "Instagram",
  whatsappPrefill:
    "Привет, PORT, что сегодня вечером? Имя: ___ / Сколько человек: ___",
  footerTag: "Караоке. Вечера. Корова в очках. 18+.",
  footerRights: "PORT BAR, Хайфа",
  footerAge: "18+",
  disclaimer: "Всё выдумано. Бар, адрес, цены и контакты — фикция.",
};

export const dictionaries: Record<Locale, Dictionary> = { he, en, ru };

export function isLocale(value: string | null): value is Locale {
  return value === "he" || value === "en" || value === "ru";
}

export function detectLocaleFromNavigator(
  language: string | undefined,
): Locale {
  const n = (language ?? "en").toLowerCase();
  if (n.startsWith("he") || n.startsWith("iw")) return "he";
  if (n.startsWith("ru")) return "ru";
  return "en";
}
