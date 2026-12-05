// Статические страницы сайта: дескрипторы страниц (бывшие опции HtmlWebpackPlugin).
// Возвращает { pages, metadata }: metadata (без cookieApprove) идёт в chunk-map.json.

export function generateStaticPages(baseTemplateParameters, params, static_params) {

    const { blogCards, news, gallery, isDevServer, quizSteps, priceItems, siteData, siteTextId } = params;
    const {
        btpexamples,
        tis, 
        foodtis,
        specPages, 
        specPagesTypes,
        cycleData, 
        blogThemesDict,
        rawData, 
        razbegPoMoshnosti
    } = static_params;
    
    const pagesInfo = [
        {
            templateParameters: { 
              ...baseTemplateParameters,
              tis,
              foodtis,
              newsData: news,
            }, 
            title:
              "Российский производитель пластин и пластинчатых теплообменников Термоблок",
            meta: {
              keywords: "российское производство теплообменников",
              description: `ООО Термоблок - производитель пластинчатых теплообменников со 100% локализацией 
                изготовление пластин, уплотнений и ряда комплектующих для теплообменников торговой марки Теплохит`,
            },
            template: "./src/index.html", // путь к файлу index.html
            chunks: ["index", "all", "map"],
          },
          /*---------ПРОДУКЦИЯ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
            },
            title: "Производство теплообменого оборудования и установок. Продукция завода.",
            meta: {
              keywords: "производство теплообменного оборудования",
              description: "Отечественный производитель теплообменного оборудования. Изготовление пластинчатых теплообменников, тепловых пунктов.",
            },
            template: "./src/production.html",
            filename: "production.html",
            chunks: ["production", "all"],
          },
          /*---------ПЛАСТИНЧАТЫЕ ТЕПЛООБМЕННИКИ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
            },
            title: "Пластинчатые теплообменники | Аппараты теплообменные разборные",
            meta: {
              keywords: "пластинчатые теплообменники, пластинчатый теплообменник",
              description: "Пластинчатые теплообменники для различных сфер применения с полной локализацией производства. Пароводяные пластинчатые теплообменники, теплообменники вода-вода, гилколь-вода. Теплообменник пластинчатый изготавливается под требования заказчика. Подберем теплообменник для отопления, гвс и специфических условий.",
            },
            template: "./src/plastinchatye-teploobmenniki.html",
            filename: "plastinchatye-teploobmenniki/index.html",
            chunks: ["pto", "all", "map"],
          },
          /*---------ПРИМЕРЫ РАСЧЁТОВ----------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
              raschetsExamples: rawData,
              razbegPoMoshnosti,
            },
            title: "Примеры расчётов разборных пластинчатых теплообменников",
            heading: "Примеры расчётов пластинчатых теплообменников",
            meta: {
              keywords: "пример теплообменника, пример расчёта теплообменника, пример расчёта пластинчатого теплообменника",
              description: "Разборные пластинчатые теплообменники, расчитанные под различные задачи, требования и характеристики. Расчёты теплообменников от 37 квт до 10000 квт.",
            },
            template: "./src/pto-raschets.html",
            filename: "plastinchatye-teploobmenniki/raschets/index.html",
            chunks: ["blogSpecPage", "all", "map"],
          },
          /*----------АГРЕГ ТО ОТОПЛЕНИЕ---------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
              raschetsExamples: rawData,
              razbegPoMoshnosti,
            },
            title: "Теплообменники для отопления",
            heading: "Теплообменники для отопления",
            meta: {
              keywords: "теплообменники для отопления",
              description: "Разборные пластинчатые теплообменники для отопления",
            },
            template: "./src/pto-main-otop.html",
            filename: "plastinchatye-teploobmenniki/otoplenie/index.html",
            chunks: ["blogSpecPage", "all", "map"],
          },
          /*----------АГРЕГ ТО ГВС---------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
              raschetsExamples: rawData,
              razbegPoMoshnosti,
            },
            title: "Теплообменники для гвс (горячее водоснабжение)",
            heading: "Теплообменники для гвс",
            meta: {
              keywords: "теплообменники для гвс",
              description: "Разборные пластинчатые теплообменники для гвс",
            },
            template: "./src/pto-main-gvs.html",
            filename: "plastinchatye-teploobmenniki/goryachee-vodosnabzhenie-gvs/index.html",
            chunks: ["blogSpecPage", "all", "map"],
          },
          /*---------ПИЩЕВЫЕ ТЕПЛООМБЕННИКИ----------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
            },
            title: "Пищевые теплообменники | Теплообменники для пищевой промышленности",
            meta: {
              keywords: "пищевые теплообменники, пластинчатые пищевые теплообменники",
              description: "Полная локализация производства пищевых пластичнатых теплообменников для различных сфер пищевой промышленности под самые сложные технологические процессы.",
            },
            template: "./src/pishchevye-teploobmenniki.html",
            filename: "pishchevye-teploobmenniki.html",
            chunks: ["ptoFood", "all", "map"],
          }, /*---------БЛОЧНЫЕ ТЕПЛОВЫЕ ПУНТЫ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
              btps: btpexamples,
            },
            title:
              "Блочные тепловые пункты | Производство тепловых узлов, модулей итп заводской готовности",
            meta: {
              keywords: "блочные тепловые пункты, блочные итп, блочные тепловые узлы",
              description: "Изготовление блочных тепловых пунктов (блочных итп) на базе теплообменников собственного производства. Заводские гарантии на тепловые узлы.",
            },
            template: "./src/blochnye-teplovye-punkty.html",
            filename: "blochnye-teplovye-punkty/index.html",
            chunks: ["btp", "all", "map", "freq"],
          }, /*---------ПАСТЕРИЗАЦИОННЫЕ УСТАНОВКИ----------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
            },
            title: "Пастеризационные охладительные установки на базе теплообменников",
            meta: {
              keywords: "пастеризационные охладительные установки, установки поу",
              description: "Производство теплообменных установок (пастеризационно охладительных и других) на базе теплообменников собственного производства. Заводские гарантии.",
            },
            template: "./src/pou.html",
            filename: "pasterizatsionno-okhladitelnye-ustanovki.html",
            chunks: ["pou", "all", "map", "freq"],
          },
          /*---------СЕРВИС И ЗАПАСНЫЕ ЧАСТИ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
             },
            title: "Сервис и обслуживание пластинчатых теплоомбенников Теплохит",
            meta: {
              keywords: "сервис и обслуживание пластинчатого теплообменника",
              description: "Комплектующие всегда в наличии, под Ваш пластинчатый теплообменник Теплохит. Сервисные партнеры по России. Выгодные условия работы для партнеров по обслуживанию пластинчатых теплообменников.",
            },
            template: "./src/service.html",
            filename: "service.html",
            chunks: ["service", "all", "map"],
          },
          /*---------О КОМПАНИИ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
              cycleData
            },
            title: "О производстве пластинчатых теплообменников, этапы производства",
            meta: {
              keywords: "производитель пластинчатых теплобменников",
              description: "Производство пластинчатых теплообменников полного цикла. Разработка и производство пластин и уплотнений для пластинчатого теплообменника",
            },
            template: "./src/about.html",
            filename: "about/index.html",
            chunks: ["about", "all", "map"],
          },
    
          /*---------КОНТАКТЫ----------- */
          {
            templateParameters: { 
             ...baseTemplateParameters,
            },
            title: "Контакты ООО Термоблок",
            meta: {
              keywords: "ооо термоблок, контакты",
              description: "Контакты предприятия Термоблок, производство теплообменников в городе Барнаул",
            },
            template: "./src/contacts.html",
            filename: "contacts.html",
            chunks: ["contacts", "all", "map"],
          }, /*---------ПОДБОР И РАСЧЁТ----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
            },
            title: "Подбор и расчет пластинчатых теплообменников онлайн",
            meta: {
              keywords: "пластинчатый теплообменник подбор, расчет пластинчатого теплообменника онлайн",
              description: "Большой выбор пластинчатых теплообменников. Калькулятор с подбором пластинчатого теплообменника, полный расчет пластинчатого теплообменника онлайн",
            },
            template: "./src/equipment-selection.html",
            filename: "equipment-selection/index.html",
            chunks: ["all", "equipment", "map"], //в чанке equipment лежит equipment1.js!!
          },
    
          /*---------СЕКЦИЯ БЛОГА----------- */
          {
            templateParameters: { 
              ...baseTemplateParameters,
              infoBlogData: blogCards,
              newsData: news,
            },
            title: "Новое в производстве пластинчатых теплообменников",
            meta: {
              keywords: "Информация о продукции предприятия: пластинчатых теплобменников для отопления, гвс; теплообменников пищевого назначения",
              description: "Все о термоблоке",
            },
            template: "./src/blog-section.html",
            filename: "blog-proizvodstva/index.html",
            chunks: ["blogSection", "all", "map"],
          },
          /*---------КАТАЛОГ----------- */
          {
            templateParameters: {
              ...baseTemplateParameters,
              tis,
              foodtis,
            },
            title: "Каталог пластинчатых теплообменников | Каталог Теплохит",
            meta: {
              keywords: "каталог пластинчатых теплообменников, теплохит каталог",
              description: "Модельный ряд отечественного производителя пластинчатых теплообменников представлен в каталоге. Скачать каталог пластинчатых теплообменников, 3D модели, чертежи теплообменников.",
            },
            template: "./src/catalog.html",
            filename: "catalog/index.html",
            chunks: ["catalog", "all", "map"],
          },

          {
            templateParameters: {
              ...baseTemplateParameters
            },
            template: "./src/unif-template-faqs.html",
            filename: "templates/faqs.html",
            chunks: ["catalog", "all", "map"],
          }

    ]

    return {
        metadata: pagesInfo.map(i=> ({chunks: i.chunks, filename: i.filename || null})),
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove"]})),
    }
}
