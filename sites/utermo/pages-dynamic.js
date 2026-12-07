import { genSitemapObj } from '../../shared/build/mappers.js';

function tisGen(baseTemplateParameters, {tis}, paths) {  
    return tis.map((item) => {
      paths.push(
        genSitemapObj(item.pagePath, 0.7, 'monthly')
      );
      return {
        title: item.title ? item.title:  `Теплообменник пластинчатый разборный ${item.name}`,
        template: "./src/abstract-ti-page.html", // шаблон
        filename: item.fileName,
        templateParameters: {
          ...baseTemplateParameters,
          du: item.du,
          tialias: item.tiBaseImage,
          drawalias: item.tiDrawImage,
          heading: item.name,
          headingAlias: item.nameAlias,
          description: item.description ? item.description : "",
          link3d: item.link3d,
        },
        chunks: ["ti", "aside"],
      }
    })
  };

  function specpagesGen(baseTemplateParameters, {blogcards}, paths) {
    const blogspeccards = blogcards.filter(i=> i.isSpecPage);
  
    return blogspeccards.map(blogspeccard => {
      paths.push(
        genSitemapObj(blogspeccard.isStaticPage, 0.7, 'monthly')
      );
      return {
        templateParameters: {
          ...baseTemplateParameters,
          intro: blogspeccard.description,
          nameId: blogspeccard.textId
        },
        title: blogspeccard.seoTitle,
        heading: blogspeccard.h1,
        meta: {
          keywords: blogspeccard.seoKeywords,
          description: blogspeccard.seoDescription,
        },
        template: "./src/abstract-spec-razdel-page.html",
        filename: blogspeccard.isStaticPage,
        chunks: ["spec", "aside"],
      }
    })
  }
  
  function raschetsGen(baseTemplateParameters, {rawData, razbegPoMoshnosti}) {
    return rawData.map(ptoData => {
      return {
        templateParameters: {
          ...ptoData, 
          ...baseTemplateParameters
        },
        title: ptoData.title ? ptoData.title:  `Какой то расчёт`,
        template: "./src/abstract-raschet-page.html", // шаблон
        filename: `plastinchatye-teploobmenniki/raschets/${ptoData.path}.html`,
        razbegPoMoshnosti,
        chunks: ["docs", "aside", "raschetitem"],
      }
    })
  };
  
  function baseblogGen(baseTemplateParameters, {blogcards}, paths) {
    const blogcards_nospec = blogcards.filter(i=> !i.isSpecPage);
    return blogcards_nospec.map(articleData => {
      paths.push(
        genSitemapObj(articleData.isStaticPage, 0.7, 'monthly')
      );
      return {
        templateParameters: {
          ...baseTemplateParameters,
          isPto: articleData?.tags?.includes("pto"),
          folder: articleData.mainType,
          articleId: articleData.textId,
          intro: articleData.description,
          asideImages: articleData.asideImages,
        },
        title: articleData.seoTitle,
        heading: articleData.h1,
        meta: {
          keywords: articleData.seoKeywords,
          description: articleData.seoDescription,
        },
        template: "./src/abstract-info-page.html",
        filename: articleData.isStaticPage,
        chunks: ["infopage", "aside"],
      }
    })
  };

export function dynamicPagesGen(baseTemplateParameters, all_params) {
  const paths = [];
  const pagesInfo = [
    ...tisGen(baseTemplateParameters, all_params, paths),
    ...specpagesGen(baseTemplateParameters, all_params, paths),
    ...raschetsGen(baseTemplateParameters, all_params),
    ...baseblogGen(baseTemplateParameters, all_params, paths),
  ];
  return {
    metadata: pagesInfo.map(({ chunks, filename }) => ({ chunks, filename: filename || null })),
    pages: pagesInfo.map(page => ({ ...page, chunks: [...page.chunks, 'cookieApprove'] })),
    paths,
  };
}
