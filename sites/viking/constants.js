const ROUTES = {
  //основные категории
    uslugi: '/uslugi/',
    about: '/about/',
    contacts: '/contacts/',
    objects: '/nashi-otgruzki/',

    rgs: '/catalog/gorizontalnye-rezervuary/rgs/',
    rgsp: "/catalog/gorizontalnye-rezervuary/rgsp/", // Горизонтальные резервуары РГСП (подземные)
    rgsd: "/catalog/gorizontalnye-rezervuary/rgsd/", // Горизонтальные резервуары РГСД (двустенные)

    rvs: '/catalog/vertikalnye-rezervuary/',

    silosy: '/catalog/silosy/',
    ep_i_epp: "/catalog/emkosti-ep-i-epp/", // Емкости ЕП и ЕПП
    shablony: "/catalog/shablon-dlya-futerovki/", // Шаблоны
    ciklony: "/catalog/ciklony/", // Циклоны
    ilososy: "/catalog/emkost-bochka-dlya-assenizatora/", // Цистерны для ассенизатора
    
    sonsent: '/sonsent/'
};

const ROUTES_FOR_SITEMAP = {
  uslugi: '/uslugi/',
  about: '/about/',
  contacts: '/contacts/',
  objects: '/nashi-otgruzki/',
};

const standartClasses = {
  popupImageClass: 'popup-image-item',
  ctaButtonClass: 'cta-button',
}

const categoryMapping = {
  "gorizontalnye-rezervuary-rgs": "101",
  "gorizontalnye-rezervuary-rgsp": "102",
  "vertikalnye-rezervuary": "103", 
  "silosy": "104"
};
const lettersArr = [
  'api-images/letters/V.svg',
  'api-images/letters/I.svg',
  'api-images/letters/K.svg',
  'api-images/letters/I.svg',
  'api-images/letters/N.svg',
  'api-images/letters/G.svg'
];

const charsSequence = ["price", "h1_sm", "acronymRu", "acronym_exp", "sizeUtf", "thinAll", "product_diameter", "product_width", "product_height", "product_massa", "product_steel", "product_corrosion_temp", "product_medium_density"]

const charsTitleDict = {
  "price": "Цена",
  "sizeUtf": "Номинальный объем",
  "thinAll": "Толщина стенки",
  "acronymRu": "Тип резервуара",
  "acronym_exp": "Расшифровка",
  "h1_sm": "Обозначение резервуара",
  "sizeNum": "Номинальный объем",
  "product_diameter": "Диаметр ёмкости",
  "product_width": "Длина резервуара",
  "product_height": "Высота резервуара",
  "product_massa": "Масса",
  "product_steel": "Марка стали",
  "product_corrosion_temp": "Скорость проникновения коррозии",
  "product_medium_density": "Плотность среды"
}

const charsMeasureDict = {
  "price": "руб.",
  "sizeUtf": "м³",
  "sizeNum": "м³",
  "thinAll": "мм",
  "product_diameter": "мм",
  "product_width": "мм",
  "product_height": "мм",
  "product_massa": "кг",
  "product_corrosion_temp": "мм/год",
  "product_medium_density": "Плотность рабочей среды",
}

const aboutItems = [
  {
  "title": "Консультация",
  "subtitle": "Уточняем задачу и подбираем оптимальное решение"
  },
  {"title": "Чертеж и смета",
  "subtitle": "Фиксируем стоимость, материалы и точные сроки"
  },
  {"title": "Запуск в цех",
  "subtitle": "Раскрой металла, вальцовка, сварка и сбор"
  },
  {
    "title": "Контроль качества",
    "subtitle": "Проверка геометрии, герметичности и покрытия"
  },
  {
    "title": "Отгрузка с документами",
    "subtitle": "Полный пакет сертификатов и сопроводительных документов"
  }
];

const aboutCats = [
  {
    "categoryName": "Резервуары и ёмкости для хранения",
    "categoryDescSm": "Двустенные и одностенные стальные резервуары для безопасного хранения жидкостей, кислот и сыпучих материалов.",
    "resized_path_main_mini": "api-images/about/aminirgs.png",
    "tags_mainpage": ["Вода", "Масло и нефтепродукты", "Химические вещества и кислоты", "Сыпучие материалы"]
  },
  {
    "categoryName": "Сварные металлоконструкции под заказ",
    "categoryDescSm": "Опорные фермы, каркасы зданий, перекрытия и площадки обслуживания. Изготовим любые конфигурации по вашим чертежам или нашим эскизам.",
    "resized_path_main_mini": "api-images/about/metall.jpg",
    "tags_mainpage": ["Каркасы", "Стеллажи"]
  },
  {
    "categoryName": "Дополнительное оснащение (опции)",
    "categoryDescSm": "По желанию заказчика дооснащаем ёмкости люками, системами подогрева и контроля, а также защитой от статики.",
    "resized_path_main_mini": "api-images/about/dopps.png",
    "tags_mainpage": []
  }
]


module.exports = {
  ROUTES_SITEMAP: ROUTES_FOR_SITEMAP,
  ROUTES: {...ROUTES},
  lettersArr,
  standartClasses,
  charsSequence,
  charsTitleDict,
  charsMeasureDict,
  aboutItems,
  aboutCats,

  /* словарь для категорий в прайсе */
  categoryMapping
}