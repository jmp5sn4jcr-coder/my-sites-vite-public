// Динамические страницы (из данных API): категории, продукты, новости.
// Генераторы возвращают { pages, paths } — paths идут в sitemap (вместо global.generatedPaths).

function categoriesPagesGen( baseTemplateParameters, {oporyData, staticCategories, techNames, featuresForCats}) {
    
    return staticCategories.map(category => {
      return {
        templateParameters: {
          ...baseTemplateParameters,
  
          pathGenerator: category.pathGenerator,
          tableData: oporyData.filter(i => i.type === category.type),
          h1Title: category.h1,
          staticData: category.staticData,
          techNames,
          categoryType: category.type,
          itemAlias: category.itemName,
          gost1: category.gost1,
          featsArr: featuresForCats[category.type],
  
          //все категории для рекомендательной ленты
          allCats: staticCategories.filter(item=> item.filename !== category.filename),
          nameGenerator: category.nameGenerator,
        },
        title: category.title,
        template: './src/category-page.html', // путь к файлу index.html
        filename: category.filename,
        chunks: ['index', 'form', 'popupWithImage','ctaReactions'],
      }
    })
  };
  
  const dateNow = (new Date()).toString();

  
  
  /* -------------- СТРАНИЦЫ ПРОДУКТОВ ------------------------------------ */
  
  function productPagesGen(baseTemplateParameters, { oporyData }) {
    const paths = [];
    const pages = oporyData.map((item) => {
      let itemRoute = item.linkPath;
      let itemTitle = `Опора ${item.name}`;
      let gostName = item.gostName  || null;
      let sposobUstanovki;
      let type;
      let desc;
      let catForCrumbs;
      let categoryID = item.type;
      switch (item.type) {
        case 'sfg':
          type = 'силовая';
          sposobUstanovki = 'фланцевая';
          desc = `Опора силовая фланцевая граненая с возможностью подвески СИП с боковой нагрузкой ${item['P']} кг на высоте ${item['H1']} мм. Крепление к поверхности через фланец.`
          catForCrumbs = 'Опоры силовые фланцевые граненые';
          break;
        case 'nfg':
          type = 'несиловая';
          categoryID = 'nfg';
          sposobUstanovki = 'фланцевая';
          desc = `Опора несиловая фланцевая граненая без возможности подвески СИП. Крепление к поверхности через фланец.`;
          catForCrumbs = 'Опоры несиловые фланцевые граненые';
          break;
        case 'spg':
          type = 'силовая';
          categoryID = 'spg';
          sposobUstanovki = 'прямостоечная';
          desc = `Опора силовая прямостоечная граненая с возможностью подвески СИП с боковой нагрузкой ${item['P']} кг на высоте ${item['H1']} мм.`
          catForCrumbs = 'Опоры силовые прямостоечные граненые';
          break;
        case 'npg':
          categoryID = 'npg';
          desc = `Опора несиловая прямостоечная граненая без возможности подвески СИП.`;
          catForCrumbs = 'Опоры несиловые прямостоечные граненые';
          type = 'несиловая';
          sposobUstanovki = 'прямостоечная';
          break;
        case 'msofg':
          type = 'силовая';
          categoryID = 'msofg';
          sposobUstanovki = 'фланцевая';
          desc = `Опора силовая фланцевая граненая ГОСТ с возможностью подвески СИП с боковой нагрузкой ${item['P']} кг на высоте ${item['H1']} мм. Крепление к поверхности через фланец.`
          catForCrumbs = 'Опоры силовые фланцевые граненые ГОСТ';
          break;
        case 'mnofg':
          type = 'несиловая';
          categoryID = 'mnofg';
          sposobUstanovki = 'фланцевая';
          desc = `Опора несиловая фланцевая граненая ГОСТ без возможности подвески СИП. Крепление к поверхности через фланец.`;
          catForCrumbs = 'Опоры несиловые фланцевые граненые';
          break;
      }
      //console.log(itemRoute);
      paths.push(
        {
          path: `/${itemRoute}`,
          lastmod: dateNow,
          priority: 1,
          changefreq: 'monthly'
        }
      )
      return {
        templateParameters: {
          ...baseTemplateParameters,
          oporaData: item,
          type,
          desc,
          catForCrumbs,
          gostName,
          sposobUstanovki,
          categoryID,
        },
        title: itemTitle,
        template: './src/product-page.html', // путь к файлу index.html
        filename: itemRoute,
        chunks: ['index', 'form', 'ctaReactions'],
      }
    });
    return { pages, paths };
  }
  
  
  /* -------------------------СТАТЬИ---------------------*/
  /* -------------------------С ЛОКАЛЬНОЙ ВЕРСИЕЙ BODY------------------ */
  function newsWithStaticBodyGen(baseTemplateParameters, { newsData}) {
    const paths = [];
    const pages = newsData.filter(i => i.isStaticPage && i.isOnlyServVersion===false).sort((a,b) => b.id - a.id).map(post => {
      paths.push(
        {
          path: `${baseTemplateParameters.ROUTES.news}${post.isStaticPage}`,
          lastmod: dateNow,
          priority: 0.8,
          changefreq: 'monthly'
        }
      )
      return {
        templateParameters: {
          ...baseTemplateParameters,
          textArticleId: post.textId,
          h1Title: post.title,
          staticData: {
            ...post
          },
          newsData,
        },
        title: post.title,
        template: './src/blog-page.html', // путь к файлу index.html
        filename: `${baseTemplateParameters.ROUTES.news.substr(1)}${post.isStaticPage}`,
        chunks: ['index', 'form','ctaReactions', 'popupWithImage'],
      }
    });
    return { pages, paths };
  };
  
  /* -------------------------БЕЗ ЛОКАЛЬНОЙ ВЕРСИИ BODY------------------ */
  function newsWithoutStaticBodyGen(baseTemplateParameters, { newsData, galleryData}) {
    const filteredNewsWithoutBody = newsData.filter(i => i.isStaticPage && i.isOnlyServVersion===true).sort((a,b) => b.id - a.id);
    const paths = [];
    const pages = filteredNewsWithoutBody.map(post => {
      paths.push(
        {
          path: `${baseTemplateParameters.ROUTES.news}${post.isStaticPage}`,
          lastmod: dateNow,
          priority: 0.8,
          changefreq: 'monthly'
        }
      )
      //console.log('post.images.map(id => galleryData.find(i=>i.id===id)),',post.images.map(id => galleryData.find(i=>i.id===id)));
      return {
        templateParameters: {
          ...baseTemplateParameters,
          article: {
            ...post,
            posterAlt: post.title.split('»').join(' ').split('«').join(' ').split("\"").join(' ').split("\"").join(' ').trim()
          },
          galleryData: post.images.map(id => galleryData.find(i => Number(i.id)===Number(id))),
        },
        title: post.title,
        template: './src/blog-page-gen-on-serv-data.html', // путь к файлу index.html
        filename: `${baseTemplateParameters.ROUTES.news.substr(1)}${post.isStaticPage}`,
        chunks: ['index', 'form','ctaReactions', 'popupWithImage'],
      }
    });
    return { pages, paths };
  };
  
export function dynamicPagesGen(baseTemplateParameters, all_params) {
  // порядок как в webpack: категории, продукты, новости со статичным body, новости без него
  const products = productPagesGen(baseTemplateParameters, all_params);
  const newsStatic = newsWithStaticBodyGen(baseTemplateParameters, all_params);
  const newsServ = newsWithoutStaticBodyGen(baseTemplateParameters, all_params);
  const pages = [
    ...categoriesPagesGen(baseTemplateParameters, all_params),
    ...products.pages,
    ...newsStatic.pages,
    ...newsServ.pages,
  ];
  return {
    pages: pages.map(i => ({ ...i, chunks: [...i.chunks, 'cookieApprove'] })),
    paths: [...products.paths, ...newsStatic.paths, ...newsServ.paths],
  };
}
