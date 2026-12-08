// Статические страницы сайта: дескрипторы страниц (бывшие опции HtmlWebpackPlugin).
// Возвращает { pages, metadata }: metadata — чанки без cookieApprove.
import { formatDate } from '../../shared/build/mappers.js';

export function generateStaticPages(baseTemplateParameters, all_params) {

    const {isDevServer, categories, products, gallery, popular ,aside1, drawings, reviews, objects, uslugi, contactsData, siteData, siteTextId, categoriesByTextId,
        dModels,
        sizesArrForCats,
        staffArrForCats,
        markdown,
        aboutItems,
        aboutCats,
        charsSequence,  charsTitleDict,  charsMeasureDict ,
        lettersArr
    } = all_params;

    const pagesInfo = [
        {
            templateParameters: { 
              ...baseTemplateParameters,
              categories,
              products,
              gallery, 
              reviews,
              popular,
              dModels,
              sizesArrForCats,
              staffArrForCats,
              categoriesByTextId,
              aside1,
              lettersArr,
              uslugiForMainPage: uslugi.filter(u => u.isForMainPage),
            },
            title: "Производство стальных резервуаров и ёмкостей",
            meta: {
              keywords: "",
              description: ``,
            },
            template: "./src/index.html", // путь к файлу index.html
            chunks: ["index", "asidePanel", "formBigVik"],
          },
          {
            templateParameters: { 
              ...baseTemplateParameters,
              categories,
              dModels,
              sizesArrForCats,
              staffArrForCats,
              categoriesByTextId,
              aside1,
              lettersArr
            },
            title: "Каталог стальных резервуаров и ёмкостей",
            meta: {
              keywords: "",
              description: ``,
            },
            template: "./src/catalog.html", // путь к файлу index.html
            filename: `catalog/index.html`,
            chunks: ["all"],
          },
          {
            templateParameters: { 
              ...baseTemplateParameters,
              objects,
              formatDate,
              galleryById: gallery.reduce((res, i)=> ({...res, [i.id]: i}), {}),
            },
            title: "Наши отгрузки",
            meta: {
              keywords: "",
              description: ``,
            },
            filename: `nashi-otgruzki/index.html`,
            template: "./src/_objects.html", // путь к файлу index.html
            chunks: ["all"],
          },
          {
            templateParameters: { 
              ...baseTemplateParameters,
              uslugi,
              markdown,
              gallery
            },
            title: "Услуги по металлообработке",
            meta: {
              keywords: "",
              description: ``,
            },
            filename: `uslugi/index.html`,
            template: "./src/_uslugi.html", // путь к файлу index.html
            chunks: ["all", "popupImage"],
          },
          {
            templateParameters: { 
              ...baseTemplateParameters,
              aboutItems,
              aboutCats
            },
            title: "О производстве",
            meta: {
              keywords: "",
              description: ``,
            },
            filename: `${baseTemplateParameters.ROUTES.about.split('/')[1]}/index.html`,
            template: "./src/_about.html", // путь к файлу index.html
            chunks: ["threed", "all", "about"],
          },
          {
            templateParameters: { 
              ...baseTemplateParameters,
            },
            title: "Контакты ООО Викинг",
            meta: {
              keywords: "контакты",
              description: `Контакты ООО Викинг, адрес производства и режим работы завода`,
            },
            filename: `${baseTemplateParameters.ROUTES.contacts.split('/')[1]}/index.html`,
            template: "./src/contacts.html", // путь к файлу index.html
            chunks: ["smoother", "all"],
          },
    ] 

    return {
        metadata: pagesInfo.map(i=> ({chunks: i.chunks, filename: i.filename || null})),
        pages: pagesInfo.map(i => ({...i, chunks: [...i.chunks, "cookieApprove"]}))
    }
}
