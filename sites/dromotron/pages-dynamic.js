// Динамические страницы (из данных API): пищевые теплообменники и их категории,
// подкатегории пластин и уплотнений, страницы товаров.
// paths идут в sitemap (вместо global.generatedPaths).
import { slugify } from 'transliteration';

//конфиг для генератора url-адресов страниц (надо избавиться)
slugify.config({
  unknown: '',
  replace: [['.', '-', '№']],
});

function ptoPagesGen(baseTemplateParameters, {ptoFoodCards, oprosFiles}, paths) {

    // страница теплообменника например "Пластинчатый пастеризатор в три секции"
    function generatePtoPage(ptoFoodCard) {
        const { id, naznach, title, type_of_proccess } = ptoFoodCard;
        const textId = slugify(title);

        paths.push({
            path: `${baseTemplateParameters.ROUTES.ptoFood}${textId}.html`,
            lastmod: baseTemplateParameters.dateNow,
            priority: 0.8,
            changefreq: 'monthly'
        });
        return {
            template: "./src/templates-pages/food/_food_item.html", // шаблон
            filename: `pishchevye-teploobmenniki/${textId}.html`,
            templateParameters: {
                ...baseTemplateParameters,
                ...ptoFoodCard, 
                foodCardsRelativeByNaznach: ptoFoodCards.filter(i=> i.id!==id && i.naznach===naznach),
                foodCardsRelativeByProccess: ptoFoodCards.filter(i=> i.id!==id && i.type_of_proccess===type_of_proccess),
                oprosFiles,
            },
            chunks: ["index", "cta", "form_base"],
        }
    } 

    return ptoFoodCards.map(ptoFoodCard => generatePtoPage(ptoFoodCard));
}

function ptoCatsGen(baseTemplateParameters, {ptoCategories, ptoFoodCards, oprosFiles, galleryCards}, paths) {

    // например "теплообменники для молока"
    function generatePtoCategory(ptoCategory) {
        const { textId } = ptoCategory;
        paths.push(
          {
            path: `${baseTemplateParameters.ROUTES.ptoFood}${textId}/`,
            lastmod: baseTemplateParameters.dateNow,
            priority: 0.8,
            changefreq: 'monthly'
          }
        )
        return {
          template: "./src/templates-pages/food/_food_category.html", // шаблон
          filename: `pishchevye-teploobmenniki/${textId}/index.html`,
          templateParameters: {
            ...baseTemplateParameters,
            ...ptoCategory, 
            foodCardsInCategory: ptoFoodCards.filter(i=> i.categoryTextId===textId),
            oprosFiles,
            galleryCards,
          },
          chunks: ["index", "category", "routerfilter"],
        }
      }

    return ptoCategories.map(c => generatePtoCategory(c))
}

//страница "Пластины ТИ077"
function platesCatsBySizeGen(baseTemplateParameters, {platesData, platesSubcategories, dictPlate, sequencePlate}, paths)
{
    function plateSubcategory( plateCatItem) {
        paths.push({path: `/${plateCatItem.linkPath}/`, lastmod: baseTemplateParameters.dateNow, priority: 0.8, changefreq: 'monthly' });
        const { categoryTextId } = plateCatItem;

        return {
            template: "./src/templates-pages/kompls/plates/_kompl_plates_item.html", // шаблон
            filename: `${plateCatItem.linkPath}/index.html`,
            templateParameters: {
                ...baseTemplateParameters,
                ...plateCatItem, 
                platesDataForSubcat: platesData.filter(i => i.textId===categoryTextId),
                dictDataObj: {
                    dict: dictPlate,
                    sequence: sequencePlate
                }
            },
            chunks: ["index"],
        }
    }
    return platesSubcategories.map(p => plateSubcategory(p));
}

//страница "Уплотнения ТИ077"
function uplotsCatsBySizeGen(baseTemplateParameters, {uplotsData, uplotsSubcategories, dictUplot, sequenceUplot}, paths) {

  function uplotSubcategory(uplotsSubItem) {
    paths.push({path: `/${uplotsSubItem.linkPath}/`, lastmod: baseTemplateParameters.dateNow, priority: 0.8, changefreq: 'monthly' });
    const { categoryTextId } = uplotsSubItem;

    return {
      template: "./src/templates-pages/kompls/uplots/_kompl_uplots_itemsubcat.html", // шаблон
      filename: `${uplotsSubItem.linkPath}/index.html`,
      templateParameters: {
        ...baseTemplateParameters,
        ...uplotsSubItem, 
        uplotsDataForSubcat: uplotsData.filter(i => i.textId===categoryTextId),
        dictDataObj: {
          dict: dictUplot,
          sequence: sequenceUplot
        }
      },
      chunks: ["index"],
    }
  }

  return uplotsSubcategories.map(u =>uplotSubcategory(u));
}

function platePagesGen(baseTemplateParameters, {platesData, platesSubcategories, dictPlate, sequencePlate}, paths) {
    // platesSubcategories - храним в categories с parentCats
    function generatePlatePage(plateData) {
      paths.push({path: `/${plateData.linkPath}`, lastmod: baseTemplateParameters.dateNow, priority: 0.7, changefreq: 'monthly' });

      const platesWithSameTextId = platesData.filter(p => p.textId===plateData.textId && p.id!==plateData.id);
      // ВНИМАНИЕ: перенесено из webpack-версии как есть — здесь присваивание (=), а не сравнение (===)
      const categoryInfo = platesSubcategories.filter(p=> p.categoryTextId = plateData.textId);
      return {
        template: "./src/templates-pages/kompls/plates/product-page.html", // шаблон
        filename: `${plateData.linkPath}`,
        templateParameters: {
          ...baseTemplateParameters,
          plate_expl: plateData, 
          platesWithSameTextId, // все типоразмеры кроме того что отрисовываем (много, около 40 , на будущее под фильтры по: металлу, толщине, H,L)
          categoryInfo, //там лежит замаппированный массив объектов images plast-ti077-1004-H
          dict: dictPlate,
          dictDataObj: {
            dict: dictPlate,
            sequence: sequencePlate
          }
        },
        chunks: ["index", "cta", "form_base", "product"],
      }
    }

    return platesData.map(p => generatePlatePage(p))
}

function uplotsPageGen(baseTemplateParameters, {uplotsData, dictUplot, sequenceUplot}, paths) {

    function generateUplotPage(uplotData) {
        paths.push({path: `/${uplotData.linkPath}`, lastmod: baseTemplateParameters.dateNow, priority: 0.7, changefreq: 'monthly' });

        const uplotsWithSameTextId = uplotsData.filter(p => p.textId===uplotData.textId && p.id!==uplotData.id);
        return {
          template: "./src/templates-pages/kompls/uplots/product-page.html", // шаблон
          filename: `${uplotData.linkPath}`,
          templateParameters: {
            ...baseTemplateParameters,
            uplots_expl: uplotData, 
            uplotsWithSameTextId, // все типоразмеры кроме того что отрисовываем (много, около 40 , на будущее под фильтры по: металлу, толщине, H,L)
            dict: dictUplot,
            dictDataObj: {
              dict: dictUplot,
              sequence: sequenceUplot
            }
          },
          chunks: ["index", "cta", "form_base"],
        }
    }
    return uplotsData.map(p => generateUplotPage(p))
}

export function dynamicPagesGen(baseTemplateParameters, all_params) {
    const paths = [];
    // порядок как в webpack
    const pagesInfo = [
        ...ptoPagesGen(baseTemplateParameters, all_params, paths),
        ...ptoCatsGen(baseTemplateParameters, all_params, paths),

        ...platesCatsBySizeGen(baseTemplateParameters, all_params, paths),
        ...uplotsCatsBySizeGen(baseTemplateParameters, all_params, paths),

        ...platePagesGen(baseTemplateParameters, all_params, paths),
        ...uplotsPageGen(baseTemplateParameters, all_params, paths),
    ];

    return {
        metadata: pagesInfo.map(i => ({chunks: i.chunks, filename: i.filename || null})),
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove"]})),
        paths,
    }
}
