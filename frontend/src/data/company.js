// Центральная конфигурация компании.
// ВНИМАНИЕ: телефон, email, адрес, ИНН/ОГРН и домен — плейсхолдеры,
// перед запуском замените их на реальные данные (см. README.md).

const PHONE = "+7 (800) 000-00-00";

export const COMPANY = {
  name: "СтальКаркас",
  legalName: "ООО «СтальКаркас»",
  phone: PHONE,
  // href выводится из номера автоматически — правьте только PHONE
  phoneHref: "tel:+" + PHONE.replace(/\D/g, ""),
  email: "info@stalkarkas.ru",
  address: "620000, г. Екатеринбург, ул. Промышленная, д. 1",
  workHours: "Пн–Пт 8:00–19:00, Сб 9:00–15:00 (мск)",
  inn: "[укажите ИНН]",
  kpp: "[укажите КПП]",
  ogrn: "[укажите ОГРН]",
  siteUrl: "https://stalkarkas.ru",
  foundedYear: 2011,
};

export const BADGES = [
  { icon: "CalendarClock", value: "15 лет", label: "на рынке металлоконструкций" },
  { icon: "Building2", value: "500+", label: "построенных объектов в 40+ регионах" },
  { icon: "Factory", value: "8 000 м²", label: "собственное производство, до 800 т/мес" },
  { icon: "ShieldCheck", value: "до 25 лет", label: "гарантия на несущий каркас" },
];

export const HERO = {
  h1: "Каркасные здания из сварных металлоконструкций под ключ",
  subtitle: "Проектирование, изготовление, монтаж. От 30 дней. Гарантия до 25 лет.",
  usps: [
    { icon: "Factory", text: "Собственное производство — не перекупщик" },
    { icon: "Flame", text: "Сварные металлоконструкции любой сложности" },
    { icon: "MapPin", text: "Работаем по всей России" },
  ],
  urgency: "Бесплатный выезд замерщика — до конца месяца",
};

// Карточки «Что мы строим» → посадочные страницы
export const BUILDING_TYPES = [
  {
    slug: "angary",
    title: "Ангары",
    description: "Холодные и утеплённые ангары для техники, товаров и производства",
    priceFrom: "от 9 500 ₽/м²",
    image: "/img/cat-angary.svg",
    icon: "Warehouse",
  },
  {
    slug: "sklady",
    title: "Склады",
    description: "Складские комплексы класса А/В с высотным хранением до 12 м",
    priceFrom: "от 13 500 ₽/м²",
    image: "/img/cat-sklady.svg",
    icon: "Container",
  },
  {
    slug: "proizvodstvennye-zdaniya",
    title: "Производственные цеха",
    description: "Заводские корпуса с крановыми нагрузками до 20 тонн",
    priceFrom: "от 15 500 ₽/м²",
    image: "/img/cat-proizvodstvennye.svg",
    icon: "Factory",
  },
  {
    slug: "torgovye-tsentry",
    title: "Торговые центры и магазины",
    description: "ТЦ, супермаркеты и автосалоны с витражным остеклением",
    priceFrom: "от 18 000 ₽/м²",
    image: "/img/cat-torgovye.svg",
    icon: "Store",
  },
  {
    slug: "sto",
    title: "СТО и автосервисы",
    description: "Тёплые боксы, автомойки, шиномонтаж и дилерские центры",
    priceFrom: "от 14 500 ₽/м²",
    image: "/img/cat-sto.svg",
    icon: "Car",
  },
  {
    slug: "selskohozyajstvennye",
    title: "Сельскохозяйственные объекты",
    description: "Зернохранилища, фермы, овощехранилища, мастерские",
    priceFrom: "от 11 000 ₽/м²",
    image: "/img/cat-selhoz.svg",
    icon: "Wheat",
  },
];

// «Почему сварные металлоконструкции» — главная
export const WHY_WELDED = [
  { icon: "Maximize2", title: "Пролёты до 50 м без колонн", text: "Свободные планировки для складов, цехов и торговых залов — никаких лишних опор." },
  { icon: "Zap", title: "Высокая сейсмостойкость", text: "Сварной каркас работает как единая система и выдерживает сейсмику до 9 баллов." },
  { icon: "Clock", title: "Срок службы от 50 лет", text: "Антикоррозийная обработка и заводской контроль швов — здание переживёт не одно поколение." },
  { icon: "Thermometer", title: "Утепление любой толщины", text: "Сэндвич-панели от 50 до 250 мм — от холодного склада до тёплого производства на Крайнем Севере." },
  { icon: "Wrench", title: "Быстрый монтаж", text: "Заводская сварка + болтовая сборка на площадке: до 1 000 м² в неделю." },
  { icon: "PencilRuler", title: "Любая архитектура", text: "Арочные, прямостенные, многопролётные здания, консоли и антресоли — без ограничений типовых серий." },
];

// «Полный цикл работ» — главная
export const WORK_STAGES = [
  { icon: "SearchCheck", title: "Консультация и выезд на объект", text: "Бесплатно оцениваем площадку, снимаем размеры, фиксируем требования.", term: "1–2 дня" },
  { icon: "PencilRuler", title: "Проект КМ и КМД", text: "Рассчитываем нагрузки, готовим чертежи марок КМ/КМД, согласовываем с вами.", term: "5–15 дней" },
  { icon: "Factory", title: "Изготовление конструкций", text: "Режем, свариваем и контролируем каждый узел на собственном производстве.", term: "от 20 дней" },
  { icon: "Paintbrush", title: "Обработка и покраска", text: "Дробеструйная очистка, грунт и полимерное покрытие — защита от коррозии.", term: "3–5 дней" },
  { icon: "Truck", title: "Доставка на объект", text: "Собственная логистика и партнёрские тралы — довезём в любой регион России.", term: "2–7 дней" },
  { icon: "HardHat", title: "Монтаж и сдача", text: "Аттестованные бригады собирают здание и передают исполнительную документацию.", term: "от 14 дней" },
];

export const PRODUCTION = {
  title: "Наше производство",
  subtitle: "Цех полного цикла в Екатеринбурге — от раскроя металла до готовых отправочных марок",
  image: "/img/production.svg",
  facts: [
    { icon: "Factory", label: "Площадь цеха", value: "8 000 м²" },
    { icon: "Weight", label: "Мощность", value: "до 800 т/мес" },
    { icon: "Zap", label: "Резка металла", value: "лазер и плазма с ЧПУ" },
    { icon: "Flame", label: "Сварка", value: "MIG/MAG, сварщики НАКС" },
    { icon: "SearchCheck", label: "Контроль качества", value: "УЗК швов, ОТК, паспорт качества" },
    { icon: "Paintbrush", label: "Защита", value: "дробеструй, грунт, полимерная покраска" },
  ],
  certs: ["Допуск СРО на проектирование и СМР", "ГОСТ 23118-2019", "Аттестация сварщиков НАКС", "ISO 9001"],
};

// Таблица «Цены и сроки» — главная
export const PRICE_TABLE = {
  rows: [
    { type: "Холодный ангар", example: "18×36×6 м (648 м²)", price: "от 9 500 ₽/м²", term: "от 30 дней", slug: "angary" },
    { type: "Утеплённый ангар", example: "18×36×6 м (648 м²)", price: "от 14 500 ₽/м²", term: "от 40 дней", slug: "angary" },
    { type: "Склад", example: "24×60×9 м (1 440 м²)", price: "от 13 500 ₽/м²", term: "от 50 дней", slug: "sklady" },
    { type: "Производственный цех", example: "24×72×9 м (1 728 м²)", price: "от 15 500 ₽/м²", term: "от 60 дней", slug: "proizvodstvennye-zdaniya" },
    { type: "Торговое здание", example: "30×48×6 м (1 440 м²)", price: "от 18 000 ₽/м²", term: "от 60 дней", slug: "torgovye-tsentry" },
    { type: "СТО / автосервис", example: "15×30×5 м (450 м²)", price: "от 14 500 ₽/м²", term: "от 35 дней", slug: "sto" },
    { type: "Сельхозобъект", example: "21×60×5 м (1 260 м²)", price: "от 11 000 ₽/м²", term: "от 45 дней", slug: "selskohozyajstvennye" },
  ],
  note: "Цены указаны за здание «под ключ» (каркас + сэндвич-панели) без фундамента и приведены для ориентира. Точная стоимость — после бесплатного выезда замерщика и расчёта проекта.",
  urgency: "Осталось 3 слота в производстве на этот квартал — успейте забронировать сроки.",
};

// Названия «клиентов» для блока логотипов (текстовые плашки)
export const PARTNERS = [
  "Уралагрохолдинг",
  "ТрансЛогистик",
  "СибирьПродукт",
  "МеталлРесурс",
  "АвтоДом Групп",
  "Волга-Ритейл",
];

// Конфигурация онлайн-калькулятора (/raschet-stoimosti/)
export const CALC_CONFIG = {
  types: [
    { id: "angar-cold", label: "Холодный ангар", base: 9500, slug: "angary" },
    { id: "angar-warm", label: "Утеплённый ангар", base: 14500, slug: "angary" },
    { id: "sklad", label: "Склад", base: 13500, slug: "sklady" },
    { id: "ceh", label: "Производственный цех", base: 15500, slug: "proizvodstvennye-zdaniya" },
    { id: "torgovoe", label: "Торговое здание", base: 18000, slug: "torgovye-tsentry" },
    { id: "sto", label: "СТО / автосервис", base: 14500, slug: "sto" },
    { id: "selhoz", label: "Сельхозобъект", base: 11000, slug: "selskohozyajstvennye" },
  ],
  heightFactor: { 4: 0.95, 6: 1.0, 8: 1.08, 10: 1.16, 12: 1.25 },
  options: [
    { id: "crane", label: "Кран-балка / мостовой кран", factor: 1.12 },
    { id: "mezzanine", label: "Антресоль / второй свет", factor: 1.08 },
    { id: "gates", label: "Дополнительные ворота", factor: 1.03 },
  ],
  disclaimer:
    "Расчёт предварительный: не учитывает фундамент, регион доставки и особенности площадки. Точную смету подготовит инженер после замеров — бесплатно и без обязательств.",
};

export const EXIT_POPUP = {
  title: "Уже уходите?",
  subtitle: "Получите скидку 5% на проектирование — оставьте телефон, инженер перезвонит в течение 15 минут.",
};

// Пункты меню
export const NAV = {
  buildings: [
    { slug: "angary", title: "Ангары" },
    { slug: "sklady", title: "Склады" },
    { slug: "proizvodstvennye-zdaniya", title: "Производственные здания" },
    { slug: "torgovye-tsentry", title: "Торговые центры и магазины" },
    { slug: "sto", title: "СТО и автосервисы" },
    { slug: "selskohozyajstvennye", title: "Сельскохозяйственные здания" },
    { slug: "zdaniya-iz-metallokonstrukcij", title: "Все здания из металлоконструкций" },
  ],
  services: [
    { slug: "proektirovanie", title: "Проектирование (КМ, КМД)" },
    { slug: "izgotovlenie", title: "Изготовление металлоконструкций" },
    { slug: "montazh", title: "Монтажные работы" },
    { slug: "dostavka", title: "Доставка по России" },
    { slug: "garantiya", title: "Гарантия" },
    { slug: "sertifikaty", title: "Сертификаты и допуски" },
    { slug: "tender", title: "Госзаказ: 44-ФЗ и 223-ФЗ" },
  ],
  main: [
    { path: "/raschet-stoimosti/", title: "Расчёт стоимости" },
    { path: "/obekty/", title: "Объекты" },
    { path: "/o-kompanii/", title: "О компании" },
    { path: "/blog/", title: "Блог" },
    { path: "/kontakty/", title: "Контакты" },
  ],
};

// Юридические страницы — единый источник путей для роутов, футера и форм
export const LEGAL_PAGES = [
  { key: "privacy", path: "/politika-konfidencialnosti/", title: "Политика конфиденциальности" },
  { key: "consent", path: "/soglasie/", title: "Согласие на обработку данных" },
  { key: "terms", path: "/polzovatelskoe-soglashenie/", title: "Пользовательское соглашение" },
];

export const LEGAL_PATHS = Object.fromEntries(LEGAL_PAGES.map((p) => [p.key, p.path]));

// Изображения по категориям портфолио — производные от BUILDING_TYPES
export const CATEGORY_IMAGES = Object.fromEntries(BUILDING_TYPES.map((t) => [t.slug, t.image]));

// Короткие названия категорий для бейджей на карточках
export const CATEGORY_NAMES = {
  angary: "Ангары",
  sklady: "Склады",
  "proizvodstvennye-zdaniya": "Производство",
  "torgovye-tsentry": "Торговля",
  sto: "СТО",
  selskohozyajstvennye: "Сельское хозяйство",
};
