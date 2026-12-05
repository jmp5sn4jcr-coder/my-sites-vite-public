// Статические страницы сайта: дескрипторы страниц (бывшие опции HtmlWebpackPlugin)

export function generateStaticPages(baseTemplateParameters, params, static_params ) {

  const {
    oporyData, newsData, objectsData, machtyData, dictData, galleryData, contacts
  } = params;
  const {
    staticCategories, 
    categoriesPageOpory, 
    categoriesPageMain,
    techNames,
    featuresForCats
  } = static_params;
  

  const pagesInfo = [
    {
      templateParameters: {
        ...baseTemplateParameters,
        categoriesPageMain,
        newsData: newsData.sort((a,b) => b.id - a.id),
      },
      title: "СтанкоСтальКонструкция | Завод гранёных опор освещения",
      template: './src/index.html', // путь к файлу index.html
      chunks: ['index', 'form','ctaReactions', 'accordeon', 'popupWithImage', 'gsIndex'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        objectsData,
        galleryData,
      },
      title: "О производстве опор и география поставок",
      template: './src/about.html', // путь к файлу index.html
      filename: 'about/index.html',
      chunks: ['index', 'form', 'about', 'gsAll', 'popupWithImage','ctaReactions'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: "Проектировщикам дорог и дорожного освещения",
      template: './src/proektirovshchikam.html', // путь к файлу index.html
      filename: 'proektirovshchikam/index.html',
      chunks: ['index'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        tableData: oporyData,
        techNames,
        categories: staticCategories,
      },
      title: "Каталог опор освещения",
      template: './src/production.html', // путь к файлу index.html
      filename: 'catalog/index.html',
      chunks: ['index', 'form','ctaReactions' ]
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: "Фудаменты под граненые конические опоры",
      template: './src/funds.html', // путь к файлу index.html
      filename: `${baseTemplateParameters.ROUTES.fundamenty.slice(1,)}index.html`,
      chunks: ['index', 'form','ctaReactions' ]
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: "Кронштейны под светильники для опор освещения",
      template: './src/brackets.html', // путь к файлу index.html
      filename: `${baseTemplateParameters.ROUTES.brackets.slice(1,)}index.html`,
      chunks: ['index', 'form','ctaReactions' ]
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        machtyData,
        dictDataObj: dictData.filter(i => i.tableName === "machty")[0],
        galleryData,
      },
      title: "Высокомачтовые опоры",
      template: './src/machty.html', // путь к файлу index.html
      filename: `${baseTemplateParameters.ROUTES.machty.slice(1,)}index.html`,
      chunks: ['index', 'form' , 'popupWithImage','ctaReactions']
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        categoriesPageOpory,
      },
      title: "Опоры освещения конические многогранные ГОСТ 32947-2014",
      desc: "Производство опор освещения гранёных опор освещения: силовых фланцевых , несиловых фланцевых, силовых и несиловых прямостоечных опор освещения. Полный цикл производства.",
      template: './src/lpopory.html', // путь к файлу index.html
      filename: 'opory-osveshcheniya/index.html',
      chunks: ['index', 'lpopory', 'form', 'popupWithImage','ctaReactions', 'hoverToImage'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        newsData: newsData.sort((a,b) => b.id - a.id),
      },
      title: "Новости производства",
      template: './src/news-page.html', // путь к файлу index.html
      filename: 'news/index.html',
      chunks: ['index', 'ctaReactions'], // в webpack было ['index', ,'ctaReactions'] (дырка = пустой чанк)
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        newsData: newsData.sort((a,b) => b.id - a.id),
      },
      title: "Наши ценности",
      template: './src/cennosti.html', // путь к файлу index.html
      filename: 'about/nashi-cennosti/index.html',
      chunks: ['index', 'form','ctaReactions'],
    },
    
    {
      templateParameters: {
        ...baseTemplateParameters,
        newsData: newsData.sort((a,b) => b.id - a.id),
      },
      title: "Парк оборудования и услуги",
      template: './src/about-factory-equipment.html', // путь к файлу index.html
      filename: `${baseTemplateParameters.ROUTES.uslugiAndEquip.slice(1,)}index.html`,
      chunks: ['index', 'form','ctaReactions','popupWithImage'],
    },
    
    {
      templateParameters: {
        ...baseTemplateParameters,
        contacts
      },
      title: "Контакты ООО «Станкостальконструкция»",
      template: './src/contacts.html', // путь к файлу index.html
      filename: 'contacts/index.html',
      chunks: ['index'],
    },

    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: "3d сфг 400",
      template: './src/3d.html', // путь к файлу index.html
      filename: '3d/index.html',
      chunks: ['index', 'threed'],
    },
  ]

  // как раньше: 'cookieApprove' добавляется ко всем страницам
  return pagesInfo.map(i => ({ ...i, chunks: [...i.chunks, 'cookieApprove'] }));
}
