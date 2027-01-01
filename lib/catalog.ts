import { withBasePath } from "./config";

export type BookGroup = "compact" | "large" | "thematic";

export type Book = {
  id: string;
  group: BookGroup;
  number: number;
  title: string;
  shortTitle: string;
  pages: number;
  price: number;
  regularPrice: number;
  description: string;
  sampleFileHint: string;
  telegramStart: string;
  cover: string;
};

export const BOOKS: Book[] = [
  {
    id: "pp-vs-koap",
    group: "compact",
    number: 1,
    title: "ПП ВС РФ (КоАП) — Полный интерактивный навигатор (2026–2027)",
    shortTitle: "ПП ВС РФ (КоАП)",
    pages: 371,
    price: 990,
    regularPrice: 1490,
    description:
      "Авторский навигатор по действующим постановлениям Пленума Верховного Суда РФ, разъясняющим применение КоАП РФ. Материал отобран, систематизирован и снабжён интерактивным оглавлением для быстрого перехода к нужной правовой позиции.",
    sampleFileHint: "public/samples/pp-vs-koap.pdf",
    telegramStart: "book_koap",
    cover: withBasePath("/covers/pp-vs-koap.png"),
  },
  {
    id: "military-reviews",
    group: "compact",
    number: 2,
    title:
      "Обзоры и практика СК по делам военнослужащих ВС РФ (СВО) (2026–2027)",
    shortTitle: "Обзоры и практика СК по делам военнослужащих ВС РФ (СВО)",
    pages: 482,
    price: 1290,
    regularPrice: 1690,
    description:
      "Составное произведение с обзорами и практикой Судебной коллегии по делам военнослужащих Верховного Суда РФ, включая материалы, связанные с применением права в период СВО. Навигация построена по видам споров и ключевым выводам суда.",
    sampleFileHint: "public/samples/military-reviews.pdf",
    telegramStart: "book_military",
    cover: withBasePath("/covers/military-reviews.png"),
  },
  {
    id: "pp-vas",
    group: "compact",
    number: 3,
    title: "ПП ВАС РФ, сохранившие силу — Полный интерактивный навигатор (2026–2027)",
    shortTitle: "ПП ВАС РФ, сохранившие силу",
    pages: 583,
    price: 1290,
    regularPrice: 1690,
    description:
      "Навигатор по постановлениям Пленума ВАС РФ, которые сохраняют силу. Акты отобраны по критерию действия, сгруппированы по темам арбитражной практики и открываются через интерактивное оглавление.",
    sampleFileHint: "public/samples/pp-vas.pdf",
    telegramStart: "book_vas",
    cover: withBasePath("/covers/pp-vas.png"),
  },
  {
    id: "pp-vs-civil",
    group: "large",
    number: 4,
    title: "ПП ВС РФ по гражданским делам (2026–2027)",
    shortTitle: "ПП ВС РФ по гражданским делам",
    pages: 1522,
    price: 1690,
    regularPrice: 2190,
    description:
      "Полный интерактивный навигатор по постановлениям Пленума Верховного Суда РФ по гражданским делам. Сборник помогает быстро найти действующие разъяснения по институтам гражданского права и процесса.",
    sampleFileHint: "public/samples/pp-vs-civil.pdf",
    telegramStart: "book_civil",
    cover: withBasePath("/covers/pp-vs-civil.png"),
  },
  {
    id: "reviews-kas-koap",
    group: "large",
    number: 5,
    title: "Обзоры ВС РФ (КАС и КоАП) (2026–2027)",
    shortTitle: "Обзоры ВС РФ (КАС и КоАП)",
    pages: 1618,
    price: 1690,
    regularPrice: 2190,
    description:
      "Авторская систематизация обзоров Верховного Суда РФ по делам, рассматриваемым по правилам КАС РФ и КоАП РФ. Внутри PDF — тематические разделы, закладки и переходы к отобранным правовым позициям.",
    sampleFileHint: "public/samples/reviews-kas-koap.pdf",
    telegramStart: "book_kas_koap",
    cover: withBasePath("/covers/reviews-kas-koap.png"),
  },
  {
    id: "pp-vs-criminal",
    group: "large",
    number: 6,
    title: "ПП ВС РФ по уголовным делам (2026–2027)",
    shortTitle: "ПП ВС РФ по уголовным делам",
    pages: 2121,
    price: 1890,
    regularPrice: 2490,
    description:
      "Полный интерактивный навигатор по постановлениям Пленума Верховного Суда РФ по уголовным делам. Действующие разъяснения собраны в составное произведение с рубрикацией и поисковой навигацией по PDF.",
    sampleFileHint: "public/samples/pp-vs-criminal.pdf",
    telegramStart: "book_criminal",
    cover: withBasePath("/covers/pp-vs-criminal.png"),
  },
  {
    id: "reviews-gpk",
    group: "large",
    number: 7,
    title: "Обзоры ВС РФ (ГПК) (2026–2027)",
    shortTitle: "Обзоры ВС РФ (ГПК)",
    pages: 4419,
    price: 2190,
    regularPrice: 2890,
    description:
      "Объёмный навигатор по обзорам Верховного Суда РФ, связанным с гражданским судопроизводством по ГПК РФ. Подборка охватывает действующие обзоры и ведёт читателя от оглавления к нужному фрагменту практики.",
    sampleFileHint: "public/samples/reviews-gpk.pdf",
    telegramStart: "book_gpk",
    cover: withBasePath("/covers/reviews-gpk.png"),
  },
  {
    id: "reviews-apk",
    group: "large",
    number: 8,
    title: "Обзоры ВС РФ и ВАС РФ (АПК) (2026–2027)",
    shortTitle: "Обзоры ВС РФ и ВАС РФ (АПК)",
    pages: 4655,
    price: 2190,
    regularPrice: 2890,
    description:
      "Навигатор по обзорам ВС РФ и ВАС РФ в сфере арбитражного процесса. Сохранены только акты и обзоры, имеющие значение для действующей практики, с авторской структурой и интерактивными переходами.",
    sampleFileHint: "public/samples/reviews-apk.pdf",
    telegramStart: "book_apk",
    cover: withBasePath("/covers/reviews-apk.png"),
  },
  {
    id: "ks-rf",
    group: "large",
    number: 9,
    title: "Постановления КС РФ — Полный интерактивный навигатор (2026–2027)",
    shortTitle: "Постановления КС РФ",
    pages: 10265,
    price: 2490,
    regularPrice: 3490,
    description:
      "Самый объёмный справочник серии: полный интерактивный навигатор по постановлениям Конституционного Суда РФ. Составное произведение объединяет отобранные акты, тематическую рубрикацию и навигацию по многотысячному PDF.",
    sampleFileHint: "public/samples/ks-rf.pdf",
    telegramStart: "book_ks",
    cover: withBasePath("/covers/ks-rf.png"),
  },
  {
    id: "nedvizhimost",
    group: "thematic",
    number: 10,
    title: "Недвижимость, жильё и земля – Полный интерактивный навигатор (2026–2027)",
    shortTitle: "Недвижимость, жильё и земля",
    pages: 1502,
    price: 1140,
    regularPrice: 1630,
    description:
      "Тематический навигатор по состоянию на 01.01.2027: 806 действующих актов и правовых позиций в 8 разделах – право собственности и оспаривание сделок с недвижимостью, жилищное право и жильё военнослужащих, ЖКХ и многоквартирные дома, долевое строительство (214-ФЗ), земельное право, кадастр и межевание, самовольные постройки, ипотека и аренда, налоги и процесс. Включены 13 постановлений Пленума Верховного Суда РФ, 9 сохранивших силу постановлений Пленума Высшего Арбитражного Суда РФ, 26 тематических обзоров и 602 позиции из периодических обзоров Верховного Суда РФ, 10 информационных писем Высшего Арбитражного Суда РФ, 5 надзорных постановлений, 2 определения Судебной коллегии по делам военнослужащих и 139 постановлений Конституционного Суда РФ. 96 PDF-закладок и 2 286 кликабельных ссылок. С 04.09.2026 правовые позиции Верховного Суда РФ и сохранившие силу разъяснения Высшего Арбитражного Суда РФ носят для судов руководящий характер (Федеральный конституционный закон от 04.08.2026 № 3-ФКЗ), а правовые позиции Конституционного Суда РФ обязательны для всех судов.",
    sampleFileHint: "public/samples/nedvizhimost.pdf",
    telegramStart: "book_nedvizhimost",
    cover: withBasePath("/covers/nedvizhimost.png"),
  },
  {
    id: "gpk-razjasneniya",
    group: "thematic",
    number: 11,
    title: "ГПК РФ с постатейными разъяснениями – Полный интерактивный навигатор (2026–2027)",
    shortTitle: "ГПК РФ с постатейными разъяснениями",
    pages: 410,
    price: 840,
    regularPrice: 1210,
    description:
      "Тематический навигатор по состоянию на 01.01.2027: действующая редакция Гражданского процессуального кодекса РФ от 28.12.2026, 7 разделов, 49 глав, 498 действующих статей. 1 512 постатейных разъяснений к 348 статьям из 340 действующих актов: постановлений Пленума Верховного Суда РФ, обзоров Верховного Суда РФ, надзорной практики Президиума Верховного Суда РФ и постановлений Конституционного Суда РФ. 561 PDF-закладок и 4 961 гиперссылок, таблица процессуальных сроков и порогов, указатель актов. С 04.09.2026 правовые позиции Верховного Суда РФ и сохранившие силу разъяснения Высшего Арбитражного Суда РФ носят для судов руководящий характер (Федеральный конституционный закон от 04.08.2026 № 3-ФКЗ), а правовые позиции Конституционного Суда РФ обязательны для всех судов.",
    sampleFileHint: "public/samples/gpk-razjasneniya.pdf",
    telegramStart: "book_gpk_razjasneniya",
    cover: withBasePath("/covers/gpk-razjasneniya.png"),
  },
  {
    id: "apk-razjasneniya",
    group: "thematic",
    number: 12,
    title: "АПК РФ с постатейными разъяснениями – Полный интерактивный навигатор (2026–2027)",
    shortTitle: "АПК РФ с постатейными разъяснениями",
    pages: 440,
    price: 470,
    regularPrice: 670,
    description:
      "Тематический навигатор по состоянию на 01.01.2027: действующая редакция Арбитражного процессуального кодекса РФ от 28.12.2026, 7 разделов, 42 главы, 417 действующих статей. 1 666 постатейных разъяснений к 328 статьям из 354 действующих актов: постановлений Пленума Верховного Суда РФ, сохранивших силу постановлений Пленума Высшего Арбитражного Суда РФ, обзоров Верховного Суда РФ, информационных писем Президиума Высшего Арбитражного Суда РФ и постановлений Конституционного Суда РФ. 473 PDF-закладок и 4 911 гиперссылок, таблица процессуальных сроков и порогов, указатель актов. С 04.09.2026 правовые позиции Верховного Суда РФ и сохранившие силу разъяснения Высшего Арбитражного Суда РФ носят для судов руководящий характер (Федеральный конституционный закон от 04.08.2026 № 3-ФКЗ), а правовые позиции Конституционного Суда РФ обязательны для всех судов.",
    sampleFileHint: "public/samples/apk-razjasneniya.pdf",
    telegramStart: "book_apk_razjasneniya",
    cover: withBasePath("/covers/apk-razjasneniya.png"),
  },
];

export const BUNDLES = [
  {
    id: "mini",
    telegramStart: "bundle_mini",
    title: "Мини-наборы",
    priceLabel: "1 990–3 990 ₽",
    regularPriceLabel: "2 690–4 990 ₽",
    detail: "2–4 справочника по профилю",
    description:
      "Готовые тематические подборки по видам судопроизводства и отраслям права. Состав и точная стоимость каждого мини-набора указаны в Telegram-боте.",
  },
  {
    id: "builder-3",
    telegramStart: "bundle_3",
    title: "Конструктор: 3 справочника",
    priceLabel: "2 990 ₽",
    regularPriceLabel: "3 990 ₽",
    detail: "любые 3 справочника на выбор",
    description:
      "Покупатель самостоятельно выбирает три справочника-навигатора из каталога. Доступ ко всем трём PDF выдаётся одним заказом.",
  },
  {
    id: "builder-5",
    telegramStart: "bundle_5",
    title: "Конструктор: 5 справочников",
    priceLabel: "4 490 ₽",
    regularPriceLabel: "5 990 ₽",
    detail: "любые 5 справочников на выбор",
    description:
      "Комплект из пяти справочников по выбору покупателя. Удобен, если нужна практика сразу по нескольким видам судопроизводства.",
  },
  {
    id: "full",
    telegramStart: "bundle_all9",
    title: "Полный комплект — все 9 справочников",
    priceLabel: "5 490 ₽",
    regularPriceLabel: "7 990 ₽",
    detail: "все 9 справочников, более 26 000 страниц",
    badge: "Хит",
    description:
      "Единовременный доступ ко всем девяти авторским справочникам-навигаторам в редакции, актуальной на дату оплаты.",
  },
  {
    id: "full-updates",
    telegramStart: "bundle_all9_2027",
    title: "Полный комплект + обновления на 12 месяцев",
    priceLabel: "9 900 ₽",
    regularPriceLabel: "13 900 ₽",
    detail: "все 9 справочников и обновлённые редакции на 12 месяцев",
    badge: "Максимальная выгода",
    description:
      "Полный комплект и право получать обновлённые редакции всех девяти справочников, выпускаемые в течение следующих 12 месяцев после покупки.",
  },
] as const;

export function formatPrice(value: number): string {
  return `${value.toLocaleString("ru-RU")} ₽`;
}

export function formatPages(value: number): string {
  return `${value.toLocaleString("ru-RU")} стр.`;
}
