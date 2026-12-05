// Динамические страницы (из данных API и статических справочников): расчёты, теплообменники,
// блог, новости, спецстраницы, галерея.
// Генераторы с записью в sitemap возвращают { pages, paths } — paths идут в sitemap (вместо global.generatedPaths).
import { genSitemapObj } from '../../shared/build/mappers.js';

const GALL_PAGE_SIZE = 9;
const dateNow = (new Date()).toString();

/* -------------------------ГАЛЕРЕЯ: СТРАНИЦЫ ПАГИНАЦИИ---------------------*/
function linkPathForGalleryPage(pageNumber) {
  return `/about/gallery/${pageNumber !== 1 ? `${pageNumber}/` : ''}`;
}

// страница пагинации, на которой количество картинок GALL_PAGE_SIZE
function galleryPagesPagGen(baseTemplateParameters, { gallery }) {
  const paths = [];
  const pages = [];
  const totalPage = Math.ceil(gallery.length / GALL_PAGE_SIZE);

  for (let currentPage = 1; currentPage <= totalPage; currentPage++) {
    const indexStart = (currentPage - 1) * GALL_PAGE_SIZE;
    const indexEnd = currentPage * GALL_PAGE_SIZE;
    const pagePath = `about/gallery/${currentPage !== 1 ? `${currentPage}/` : ''}`;

    paths.push(genSitemapObj(pagePath, 0.8, 'monthly'));
    pages.push({
      templateParameters: {
        ...baseTemplateParameters,
        galleryData: gallery.slice(indexStart, indexEnd),
        currentPage,
        totalPage,
        linkPathFunc: linkPathForGalleryPage,
        GALL_PAGE_SIZE,
      },
      title: "Галерея произвзводства пластинчатых теплообменников и комплектующих к ним",
      meta: {
        keywords: "фото производства пластинчатых теплообменников",
        description: "Вы можете увидеть как производятся пластинчатые теплообменники и теплообменные пластины полностью Российского производства. От размотки ленты нержавеющей стали до формовки и сборки готового теплообменного аппарата.",
      },
      template: "./src/_gallery.html",
      filename: `${pagePath}index.html`,
      chunks: ["all", "gallery"],
    });
  }

  return { pages, paths };
}

/* -------------------------ГАЛЕРЕЯ: СТРАНИЦА ОДНОГО ФОТО---------------------*/
function galleryMonoPhotoPageGen(baseTemplateParameters, { gallery }) {
  const paths = [];
  const pages = gallery.map((photo) => {
    // запиливаем страничку в карту сайта
    paths.push(genSitemapObj(`about/gallery/${photo.textId}.html`, 0.7, 'monthly'));
    return {
      templateParameters: {
        ...baseTemplateParameters,
        photo,
      },
      title: photo.title,
      meta: {
        keywords: "фото производства пластинчатых теплообменников",
        description: photo.desc,
      },
      template: "./src/_gallery_photo_item.html",
      filename: `about/gallery/${photo.textId}.html`,
      chunks: ["all", "gallery"],
    };
  });
  return { pages, paths };
}

/* -------------------------ПРИМЕРЫ РАСЧЁТОВ---------------------*/
function raschetsGen(baseTemplateParameters, { priceItems, rawData, razbegPoMoshnosti }) {
  return rawData.map((ptoData) => {
    return {
      title: ptoData.title ? ptoData.title : `Какой то расчёт`,
      template: "./src/abstract-raschet-page.html", // шаблон
      filename: `plastinchatye-teploobmenniki/${ptoData.naznach === 'гвс' ? 'goryachee-vodosnabzhenie-gvs' : ptoData.naznach === 'отопление' ? 'otoplenie' : 'raschets'}/${ptoData.path}.html`,
      templateParameters: {
        ...ptoData,
        priceItem: priceItems.filter((pi) => pi.tiNumberFromTm === ptoData.tiNumberFromTm)[0],
        ...baseTemplateParameters,
      },
      razbegPoMoshnosti, // в шаблоне: page.razbegPoMoshnosti
      chunks: ["blogSpecPage", "all", "map"],
    };
  });
}

/* -------------------------ТЕПЛООБМЕННИКИ (ОБЩИЕ И ПИЩЕВЫЕ)---------------------*/
function tisGen(baseTemplateParameters, { tis, foodtis }) {
  return tis.concat(foodtis).map((ptoData) => {
    return {
      ...ptoData,
      templateParameters: {
        ...ptoData.templateParameters,
        ...baseTemplateParameters,
      },
    };
  });
}

/* -------------------------СПЕЦСТРАНИЦЫ---------------------*/
function specPagesGen(baseTemplateParameters, { specPages, specPagesTypes }) {
  return specPages.map((articleData) => {
    return {
      ...articleData,
      templateParameters: {
        ...baseTemplateParameters,
        ...articleData.templateParameters,
        specPages,
        upsubtitle: specPagesTypes[articleData.type],
      },
    };
  });
}

/* -------------------------СТАТЬИ БЛОГА---------------------*/
function blogPagesGen(baseTemplateParameters, { blogCards, blogThemesDict }) {
  const paths = [];
  const pages = blogCards.map((article) => {
    paths.push({
      path: `/blog-proizvodstva/${article.staticPage}`,
      lastmod: dateNow,
      priority: 0.7,
      changefreq: 'monthly',
    });
    return {
      templateParameters: {
        ...baseTemplateParameters,
        upsubtitle: article.type.includes('news') ? blogThemesDict['news'] : blogThemesDict[article.type[0]],
        isGkh: article.type.includes('gkh'),
        articleFile: `${article.articleInnerFile}.html`,
        customPoster: article.type.includes('news') ? `${article.articleInnerFile}.png` : '',
      },
      title: article.seoTitle,
      heading: article.h1,
      meta: {
        keywords: article.seoKeywords,
        description: article.seoDesc,
      },
      template: "./src/blog-page-abstract.html",
      filename: `blog-proizvodstva/${article.staticPage}`,
      chunks: ["blogPage", "all", "map"],
    };
  });
  return { pages, paths };
}

/* -------------------------НОВОСТИ СО СТАТИЧЕСКОЙ СТРАНИЦЕЙ---------------------*/
function newsToBlogGen(baseTemplateParameters, { news }) {
  const paths = [];
  const pages = news.filter((a) => a.isStaticPage).map((article) => {
    paths.push({
      path: `/blog-proizvodstva/${article.isStaticPage}`,
      lastmod: dateNow,
      priority: 0.7,
      changefreq: 'monthly',
    });
    return {
      templateParameters: {
        ...baseTemplateParameters,
        upsubtitle: 'новости',
        isGkh: true,
        articleFile: `${article.textId}.html`,
      },
      title: article.title,
      heading: article.title,
      meta: {
        keywords: article.title,
        description: article.intro,
      },
      template: "./src/blog-page-abstract.html",
      filename: `blog-proizvodstva/${article.isStaticPage}`,
      chunks: ["blogPage", "all", "map"],
    };
  });
  return { pages, paths };
}

export function dynamicPagesGen(baseTemplateParameters, all_params) {
  const blog = blogPagesGen(baseTemplateParameters, all_params);
  const newsToBlog = newsToBlogGen(baseTemplateParameters, all_params);
  // подумать о том, чтобы вынести в shared
  const galleryPag = galleryPagesPagGen(baseTemplateParameters, all_params);
  const galleryMono = galleryMonoPhotoPageGen(baseTemplateParameters, all_params);

  // порядок как в webpack: расчёты, теплообменники, блог, новости, спецстраницы, галерея
  const pagesInfo = [
    ...raschetsGen(baseTemplateParameters, all_params),
    ...tisGen(baseTemplateParameters, all_params),
    ...blog.pages,
    ...newsToBlog.pages,
    ...specPagesGen(baseTemplateParameters, all_params),
    ...galleryPag.pages,
    ...galleryMono.pages,
  ];

  return {
    metadata: pagesInfo.map((i) => ({ chunks: i.chunks, filename: i.filename || null })),
    pages: pagesInfo.map((i) => ({ ...i, chunks: [...i.chunks, "cookieApprove"] })),
    // порядок как в global.generatedPaths: блог, новости, пагинация галереи, фото галереи
    paths: [...blog.paths, ...newsToBlog.paths, ...galleryPag.paths, ...galleryMono.paths],
  };
}
