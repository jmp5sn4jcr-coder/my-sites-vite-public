import { genSitemapObj } from '../../shared/build/mappers.js';

export function generateStaticPages(baseTemplateParameters, params, static_params) {

    const { isDevServer,dataObjects,ptoArray, news, regionsDb, blogcards, gallery, faqs, proektData, tis, typicalSchemesData, raschetCatsData, siteData, siteTextId } = params;    
    const {
      rawData,
      razbegPoMoshnosti,
      rpages,
      sch_items
    } = static_params;
    

    const paths = [];

    //манипуляции с данными
    const regionsDbActive = regionsDb.filter(i=> i.isEnable);

    const pagesInfo = [
        {
            templateParameters: {
              ...baseTemplateParameters,
              newsArr: news,
              //pinnedNewsCard: news.find(newsCard => newsCard.isPinned),
              regionsDb: regionsDbActive,
              isDevServer,
              galleryItems: gallery
              //uniqueRegions: [...new Set(arrayPtoFromServer.concat(arrayBtpFromServer).map( i => i.region.trim()))],
            },
            title: "Тепловые пункты и теплообменники - производство и продажа",
            meta: {
              keywords: "тепловые пункты",
              description: `Ютермо - производитель тепловых пунктов.`,
            },
            template: "./src/index.html", // путь к файлу index.html
            chunks: ["index", "gsapIndex", "aside"],
          },
          {
            templateParameters: {
            ...baseTemplateParameters,
              galleryItems: gallery,
            },
            title: "Производство блочных тепловых пунктов",
            meta: {
              keywords: "производство тепловых пунтков, производство блочных тепловых пунктов",
              description: "Все о Ютермо",
            },
            template: "./src/info-about.html",
            filename: "about/index.html",
            chunks: ["about", "aside", "aboutLoop"],
          },
          //---------LPPTO----------- 
          {
            templateParameters: {
              ...baseTemplateParameters,
              items: tis,
              testArrayFromServer: dataObjects.filter(i => i.typeOfEq === 'pto'),
              raschetsExamples: rawData,
              galleryItems: gallery,
              ptoArray,
            },
            title: "Пластинчатые теплообменники",
            meta: {
              keywords: "пластинчатые теплообменники",
              description: "",
            },
            template: "./src/lppto.html",
            filename: "plastinchatye-teploobmenniki/index.html",
            chunks: ["lppto", "aside"],
          },
    
          // ----- МОДЕЛЬНЫЙ РЯД ПЛАСТИНЧАТЫХ ТЕПЛООБМЕННИКОВ ----- 
          {
            templateParameters: {
              ...baseTemplateParameters,
              intro: "Модельный ряд пластинчатых теплообменников",
              items: tis,
              raschetsExamples: rawData,
            },
            title: "Пластинчатые разборные теплообменники российского производства",
            heading: "Модельный ряд пластинчатых разборных теплообменников",
            meta: {
              keywords: "пластинчатые разборные теплообменники",
              description: "",
            },
            template: "./src/lppto-models.html",
            filename: "plastinchatye-teploobmenniki/catalog/index.html",
            chunks: ["lppto", "spec", "aside"],
          },
    
    
          // ----- ПРИМЕРЫ РАСЧЁТОВ ТЕПЛООБМЕННИКОВ ----- 
          {
            templateParameters: {
              ...baseTemplateParameters,
              intro: "Примеры расчётов разборных пластинчатых теплообменников",
              items: tis,
              raschetsExamples: rawData,
              razbegPoMoshnosti,
            },
            title: "Примеры расчётов разборных пластинчатых теплообменников",
            heading: "Примеры расчётов пластинчатых теплообменников",
            meta: {
              keywords: "пример теплообменника, пример расчёта теплообменника, пример расчёта пластинчатого теплообменника",
              description: "Разборные пластинчатые теплообменники, расчитанные под различные задачи, требования и характеристики. Расчёты теплообменников от 37 квт до 10000 квт.",
            },
            template: "./src/lppto-raschets.html",
            filename: "plastinchatye-teploobmenniki/raschets/index.html",
            chunks: ["spec", "aside", "searchdataform"],
          },
          
          ...raschetCatsData.map((item)=> {
            //console.log(item.comment);
            paths.push(
              genSitemapObj(item.filename.replace(/^\/+/, ''), 0.7, 'monthly')
            );
            return {
              templateParameters: {
                ...baseTemplateParameters,
                intro: item.intro,
                ...(item.comment.length  && { comment: item.comment }),
                ...(item.commentHead.length  && { commentHead: item.commentHead }),
                raschetsExamples: rawData,
                relevance: rpages,
              },
              title: item.title,
              heading: item.heading,
              meta: {
                keywords: item.keywords,
                description: item.description,
              },
              template: "./src/abstract-spec-raschets-page.html",
              filename: item.filename,
              chunks: ["spec", "aside", "raschetbytypes"],
            };
          }),
    
    
          //---------РАСЧЁТ ПТО----------- 
          {
            templateParameters: { 
                ...baseTemplateParameters,
            },
            title: "Подбор и расчёт теплообменника пластинчатого онлайн форма",
            meta: {
              keywords:
                "пластинчатые теплообменники расчёт, пластинчатый теплообменник подбор",
              description:
                "Онлайн форма для подбора пластинчатого теплообменника. Предоставим расчёт теплообменного аппарата в течение 30 минут.",
            },
            template: "./src/uequipment.html",
            filename: "raschet-i-podbor-teploobmennika/index.html",
            chunks: ["equip", "aside"],
          },
    
          //---------РАСЧЁТ БТП----------- 
          {
            templateParameters: { 
                ...baseTemplateParameters, 
            },
            title: "Расчет теплового пункта, блочного итп",
            meta: {
              keywords: "расчёт теплового пункта, подбор блочного теплового пункта",
              description: "Подбор оборудования на блочный ИТП, форма для запроса на расчёт теплового пункта онлайн. Предоставим расчёт в течение 1-2 дней",
            },
            template: "./src/uequipment-btp.html",
            filename: "raschet-teplovogo-punkta/index.html",
            chunks: ["equip", "aside"],
          },
    
          //---------LPBTP-----------
          {
            templateParameters: {
              ...baseTemplateParameters,
              testArrayFromServer: dataObjects.filter(i => i.typeOfEq === 'btp'),
              faqsItems: faqs,
              sch_items
            },
            title: "Блочные тепловые пункты - узлы (модули) ввода, отопления, гвс",
            meta: {
              keywords: "блочные тепловые пункты, блочные итп, блочные тепловые узлы",
              description: "Блочные индивидуальные тепловые пуннкты: узлы и модули заводской готовности. Производство и поставка по России.",
            },
            template: "./src/lpbtp.html",
            filename: "blochnye-teplovye-punkty/index.html",
            chunks: ["aside", "lpbtp"],
          },
    
          //---------СХЕМЫ-----------
          {
            templateParameters: { 
                ...baseTemplateParameters, 
            },
            title: "Схемы тепловых узлов",
            heading: "Схемы блочных тепловых узлов",
            intro: "Принципиальные схемы и модели тепловых пунктов в соответствии с которыми изготавливаются блочные итп. Схемы могут быть изменены индивидуально для заказчика.",
            meta: {
              keywords: "",
              description: "",
            },
            template: "./src/schemes.html",
            filename: "blochnye-teplovye-punkty/schemes/index.html",
            chunks: ["spec", "aside"],
          },
    
          ...typicalSchemesData.map(item => (
            {
              title: item.title,
              heading:  item.heading,
              template: "./src/abstract-scheme-page.html", // шаблон
              filename: item.filename,
              templateParameters: {
                ...baseTemplateParameters,
                nameId: item.nameId,
              },
              meta: {
                keywords:  item.keywords,
                description:  item.description,
              },
              chunks: ["scheme", "aside"],
            }
          )),
     
          //------------------------- 
          //new HtmlWebpackInlineSVGPlugin(),
          //--------------------------------------- 
          // Проектировщикам 
          {
            templateParameters: { 
                ...baseTemplateParameters,
              proektData
            },
            title:
              "Проектирование тепловых пунктов | Проектировщикам | по СП 41 101 95",
            heading: "Проектировщикам",
            meta: {
              keywords: "проектировщикам теплового пункта",
              description: "Комплект проектной документации к подобранному блочному тепловому пункту. Подробное описание технической документации к проекту итп блочного типа.",
            },
            template: "./src/proektirovshchikam.html",
            filename: "blochnye-teplovye-punkty/proektirovshchikam/index.html",
            chunks: ["spec", "aside"],
          },
    
          ...proektData.map(item => ({
            templateParameters: { 
                ...baseTemplateParameters,
              nameId: item.nameId,
              title_instrumental_case: item.title_instrumental_case,
              whatMoreItems: proektData.filter(i=> i.nameId!==item.nameId),
            },
            title: item.title,
            heading: item.heading,
            intro: item.intro,
            meta: {
              keywords: item.keywords,
              description: item.description,
            },
            template: "./src/proektirovshchikam-inner.html",
            filename: item.linkPath,
            chunks: ["spec", "aside"],
          })),
    
          //---------Информационный раздел--------- 
          {
            templateParameters: {
                ...baseTemplateParameters,
              blogcards,
              getModifClassByCardSize: (size, isColorInverse)=> {
                const cardModifClass = size === 'big' ? 'blog-grid__list-item_xl' 
                    : size === 'medium' ? 'blog-grid__list-item_l'
                    : size === 'small' ? 'blog-grid__list-item_m'
                    : '';
                const titleModifClass  = size === 'big' ? 'blog-grid__title_xl' 
                    : size === 'medium' ? 'blog-grid__title_l'
                    : size === 'small' ? 'blog-grid__title_m'
                    : '';
                return {
                  titleModif: `${titleModifClass}${isColorInverse ? ` blog-grid__title_black` : ''}`,
                  cardModif: `${cardModifClass}${isColorInverse ? ` blog-grid__list-item_white` : ''}`,
                }
              }
            },
            title: "Материалы про блочные тепловые пункты и проекты с описанием оборудования",
            meta: {
              keywords: "материалы про блочные тепловые пункты",
              description: "Полезная информация про блочные тепловые пункты, особенности и разновидности тепловых узов блочных итп. Информация для студентов, проектировщиков, инженеров-теплотехников.",
            },
            template: "./src/info-razdel.html",
            filename: "info/index.html",
            chunks: ["inforazdel", "aside"],
          },
          
    
          //ДОКУМЕНТЫ х 3
          {
            templateParameters: {
                ...baseTemplateParameters,
              nameId: "catalogs",
              intro: "Каталоги пластинчатых теплообменников, блочных тепловых пунктов.",
            },
            title: "Каталог тепловых пунктов и пластинчатых теплообменников",
            heading: "Каталоги теплообменного оборудования",
            meta: {
              keywords: "каталоги теплообменного оборудования, каталог блочных итп, каталог тепловых пунктов",
              description: "Скачать, посмотреть каталоги теплообменного оборудования, тепловых пунктов, каталог пластинчатых теплобменников и ",
            },
            template: "./src/abstract-docs-page.html",
            filename: "catalogs.html",
            chunks: ["docs", "aside"],
          },
          {
            templateParameters: {
                ...baseTemplateParameters,
              nameId: "opros",
              intro: "Опросные листы для подбора теплообменного оборудования",
            },
            title: "Опросный лист для подбора теплового пункта итп, пластинчатого теплообменника",
            heading: "Опросные листы теплообменного оборудования",
            meta: {
              keywords: "опросный лист на итп, опросный лист на тепловой пункт, опросный лист на теплообменник",
              description: "Скачать опросный лист для подбора теплового пункта (блочного итп), теплообменника пластинчатого под разное назначение.",
            },
            template: "./src/abstract-docs-page.html",
            filename: "oprosnye-listy-teploobmennogo-oborudovaniya.html",
            chunks: ["docs", "aside"],
          },
          {
            templateParameters: {
                ...baseTemplateParameters,
              nameId: "sert",
              intro: "Сертификаты на оборудование",
            },
            title: "Сертификаты на оборудование ",
            heading: "Сертификаты",
            meta: {
              keywords: "сертификаты",
              description: "Сертификация теплообменного оборудования ЮТЕРМО (блочные тепловые пункты и теплообменники)",
            },
            template: "./src/abstract-docs-page.html",
            filename: "produkciya-sertificirovana.html",
            chunks: ["docs", "aside"],
          },
          {
            templateParameters: {
              ...baseTemplateParameters,
            },
            title: "Контакты Ютермо",
            meta: {
              keywords: "ооо ютермо, контакты",
              description: "Контакты фирмы Ютермо, электронная почта, почтовый и юридический адрес, телефоны инженеров-проектировщиков тепловых пунктов.",
            },
            template: "./src/ucontacts.html",
            filename: "contacts.html",
            chunks: ["contacts", "aside", "mapsvg"],
          },
    ]

    return {
        paths,
        metadata: pagesInfo.map(i=> ({chunks: i.chunks, filename: i.filename || null})),
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove"]}))
    }
}

