// Статические страницы сайта: дескрипторы страниц (бывшие опции HtmlWebpackPlugin).
// Возвращает { pages, metadata }: metadata — чанки без cookieApprove и analytics.

export function generateStaticPages(baseTemplateParameters, params, static_params, modif_params) {

  const {categories, uslugiList, refs , oprosFiles , ptoFoodProducts, galleryCards, ptoCategories, platesData, uplotsData, mainpagecats, siteData, siteTextId} = params;
  const {
    dictPlate, 
    sequencePlate, 
    dictUplot, 
    sequenceUplot 
  } = static_params;

  const  { ptoFoodCards } = modif_params;

    const pagesInfo = [
      {
        templateParameters: { 
          ...baseTemplateParameters,
          uslugiList,
          refs,
          mainpagecats,
          newsData: [], //infoBlogData.filter(i=> i.type.includes('news')).toSorted((a,b) => b.id - a.id),
          ...(baseTemplateParameters.isDevServer ? {sandboxlinks: [{
            name: 'Песочница с попапом',
            link: '/sandbox.html'
          }]} : {})
        },
        title: "Производство пищевых пластинчатых теплообменников и комплектующих",
        meta: {
          keywords: "российское производство пищевых пластинчатых теплообменников, пищевые теплообменники, производство пластин теплообменников",
          description: `Производство пищевых теплообменных аппаратов. Комплектующие для теплообменников, пластины и уплотнения пластинчатых теплообменников.`,
        },
        template: "./src/templates-pages/index.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          kompls: categories,
          isTemplate: false,
          plates_count_total: platesData.length
        },
        title: "Пластины, уплотнения, плиты и другие комплектующие к теплообменникам",
        meta: {
          keywords: "пластины и уплотнения к пластинчатым теплообменникам, комплектующие для теплообменников",
          description: `Комплектующие (пластины, уплотнения, плиты, станины, облицовка из нержавеющей стали) к пластинчатым теплообменникам от производителя`,
        },
        filename: "komplektuyushchie-dlya-teploobmennikov/index.html",
        template: "./src/templates-pages/kompls/index.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          kompls: categories,
          isTemplate: true,
          plates_count_total: platesData.length
        },
        title: "Пластины, уплотнения, плиты и другие комплектующие к теплообменникам",
        meta: {
          keywords: "пластины и уплотнения к пластинчатым теплообменникам, комплектующие для теплообменников",
          description: `Комплектующие (пластины, уплотнения, плиты, станины, облицовка из нержавеющей стали) к пластинчатым теплообменникам от производителя`,
        },
        filename: "templates/komplektuyushchie-dlya-teploobmennikov/index.html",
        template: "./src/templates-pages/kompls/index.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      //-----ПЛАСТИНЫ--------------
      {
        templateParameters: { 
          ...baseTemplateParameters,
          kompls: categories,
          isTemplate: false,
          platesData,
          dictDataObj: {
            dict: dictPlate,
            sequence: sequencePlate
          }
        },
        title: "Пластины для пластинчатых теплообменников | прайс на пластины",
        meta: {
          keywords: "пластины  к пластинчатым теплообменникам, прайслист на пластины",
          description: `Комплектующие пластины к пластинчатым теплообменникам от производителя`,
        },
        filename: "komplektuyushchie-dlya-teploobmennikov/plates/index.html",
        template: "./src/templates-pages/kompls/plates/index.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      //-----Уплотнения--------------
      {
        templateParameters: { 
          ...baseTemplateParameters,
          kompls: categories,
          isTemplate: false,
          uplotsData,
          dictDataObj: {
            dict: dictUplot,
            sequence: sequenceUplot
          }
        },
        title: "Уплотнения для пластинчатых теплообменников EPDM, NBR | прайс",
        meta: {
          keywords: "уплотнение теплообменника, купить уплотнения теплообменнка",
          description: `Уплотнения (уплотнительные прокладки) для пластин в пластинчатых теплообменниках, цены от производителя`,
        },
        filename: "komplektuyushchie-dlya-teploobmennikov/uplots/index.html",
        template: "./src/templates-pages/kompls/uplots/index.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          refs,
        },
        title: "О производстве пластинчатых теплообменников в компании Дромотрон",
        meta: {
          keywords: "российское производство пластин и уплотнений, производство пищевых теплообменников",
          description: `ООО «Дромотрон» - компания, собравшая специалистов по производству комплектующих для теплообменных аппаратов. Компания также специализируется на производстве и сборке пищевых теплообменников любой сложности`,
        },
        filename: `${baseTemplateParameters.ROUTES.about.split('/')[1]}/index.html`,
        template: "./src/templates-pages/_about.html", // путь к файлу index.html
        chunks: ["index"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          oprosFiles,
          ptoFoodCards,
          galleryCards
        },
        title: "Теплообменники для пищевой промышленности",
        meta: {
          keywords: "российское производство пищевых пластинчатых теплобоменников",
          description: `На базе собственных комплектущих и опыте подбора и расчёта пищевых пластинчатых теплобоменников, мы предлагаем пищевые пластинчатые теплообменные аппараты любой сложности.`,
        },
        filename: `${baseTemplateParameters.ROUTES.ptoFood.split('/')[1]}/index.html`,
        template: "./src/templates-pages/food/index.html", // путь к файлу index.html
        chunks: ["index", "routerfilter"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          oprosFiles
        },
        title: "Опросные листы для подбора пищевого пластинчатого теплобменника",
        meta: {
          keywords: "российское производство пищевых пластинчатых теплобоменников",
          description: `Подобрать пищевой пластинчатый теплообменник по опросному листу для различных отраслей: молочные теплообменники, теплообменники для пива и сусла, пароводяные подогреватели. Скачать опросный лист на теплообменник для подбора.`,
        },
        filename: `${baseTemplateParameters.ROUTES.ptoFoodOpros}/index.html`.substring(1),
        template: "./src/templates-pages/food/_food_opros.html", // путь к файлу index.html
        chunks: ["index"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
          uslugiList,
        },
        title: "Услуги по лазерной резке, гибке металла в Барнауле",
        meta: {
          keywords: "услуги завода",
          description: `Парк оборудования ООО «Дромотрон» позволяет оказывать услуги по резке и гибке металла, фрезерной и токарной обработке. По оптимальной цене с привлечением квалифицированных специалистов.`,
        },
        filename: `${baseTemplateParameters.ROUTES.uslugi.split('/')[1]}/index.html`,
        template: "./src/templates-pages/_uslugi.html", // путь к файлу index.html
        chunks: ["index", "cta", "form_base"],
      },
      {
        templateParameters: { 
          ...baseTemplateParameters,
        },
        title: "Контакты ООО Дромотрон",
        meta: {
          keywords: "контакты",
          description: `Контакты ООО Дромотрон, адрес производства и режим работы завода`,
        },
        filename: `${baseTemplateParameters.ROUTES.contacts.split('/')[1]}/index.html`,
        template: "./src/templates-pages/contacts.html", // путь к файлу index.html
        chunks: ["index"],
      },
    ]

    return {
        metadata: pagesInfo.map(i=> ({chunks: i.chunks, filename: i.filename || null})),
        // В webpack было chunks: i.chunks.push('analytics') — push возвращает число, а не массив.
        // Здесь то, что задумывалось: чанки страницы + cookieApprove + analytics.
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove", "analytics"]})),
    }
}
