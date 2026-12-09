// Конфиг сайта viking (Викинг) для Vite.
// Контракт: export default async ({ site, siteData, isDev, command, GLOBAL_ROUTES }) => ({ entries, pages, pagesOptions, vite })
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import markdownPkg from 'markdown'; // CommonJS-пакет: именованного экспорта нет

// shared: загрузка данных, мапперы, обязательные страницы, плагины
import { fetchJson } from '../../shared/build/fetch.js';
import { contactsMapper } from '../../shared/build/mappers.js';
import { legalPages } from '../../shared/build/legal-pages.js';
import { xmlGeneratorPlugin } from '../../shared/vite/xml-generator.js';
import { sitemapPlugin } from '../../shared/vite/sitemap.js';

// оставшиеся константы
import { paths as staticSitemapPaths } from './sitemap.js';
import { ROUTES } from './constants.js';
import { static_params } from './static-data.js';

// мапперы викинга
import {
  categoriesMapper, productsMapper, drawingsMapperAndReducer, objectsMapper,
  uslugiMapper, reviewsMapper, generateProductDesc, vikGalleryMapper,
} from './utils.js';
/*
// генераторы страниц — статические и динамические
import { generateStaticPages } from './pages-static.js';
import { dynamicPagesGen } from './pages-dynamic.js';
*/
const { markdown } = markdownPkg;

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const dateNowUtc = (new Date()).toISOString().slice(0, 19) + '+07:00';

const ifIncidentJsonPostfix = false;
const postfix = ifIncidentJsonPostfix ? '.json' : '';
const API_URL = ifIncidentJsonPostfix ? 'www.rezervuar22.ru/api' : 'api.rezervuar22.ru';

// Был в shared/js/utils/mappers.js. Тот файл импортирует "./utils-hexie" без расширения,
// поэтому из Node (конфиг сборки) его подключить нельзя — маппер продублирован здесь.
function asideMapper(resultSets) {
  return {
    info: resultSets[0][0],
    items: resultSets[1],
  };
}

// Данные API. SITE_DATA_OFFLINE=1 — взять уже смапленные данные из debug-params.json (без сети);
// SITE_DATA_OFFLINE=<путь к json> — из указанного файла того же формата.
// DEBUG_PARAMS=1 — записать смапленные данные в debug-params.json (раньше webpack-конфиг писал его при каждой сборке).
async function loadData() {
  const debugFile = path.resolve(siteDir, 'debug-params.json');
  const offline = process.env.SITE_DATA_OFFLINE;
  if (offline) {
    const file = offline === '1' || offline === 'true' ? debugFile : path.resolve(offline);
    const d = JSON.parse(fs.readFileSync(file, 'utf-8'));
    console.log(`[viking] данные API взяты из ${file} (SITE_DATA_OFFLINE)`);
    // берём только данные API; isDevServer/siteData/GLOBAL_ROUTES — из текущего запуска
    const { categories, products, objects, popular, uslugi, gallery, drawings, contactsData, priceItems, reviews, aside1, galleryVikingSpecified } = d;
    return { categories, products, objects, popular, uslugi, gallery, drawings, contactsData, priceItems, reviews, aside1, galleryVikingSpecified };
  }
  const resultSets = await Promise.all([
    fetchJson(`https://${API_URL}/custom/static-data${postfix}`),

    fetchJson(`https://api.rezervuar22.ru/gallery`),                            // [1] - gallery
    fetchJson(`https://${API_URL}/drawings${postfix}`),                     // [2] - drawings
    fetchJson(`https://${API_URL}/contacts${postfix}`),                     // [3] - contacts

    fetchJson(`https://${API_URL}/reviews/pozharnye-rezervuary${postfix}`), // [4]
    fetchJson(`https://${API_URL}/data/price-items${postfix}`),             // [5]
    fetchJson(`https://${API_URL}/asides/1${postfix}`).then(asideMapper),   // [6]
    fetchJson(`https://${API_URL}/data/images${postfix}`),                  // [7]
  ]);
  return {
    categories: categoriesMapper(resultSets[0][0]),
    products: productsMapper(resultSets[0][1]),
    objects: objectsMapper(resultSets[0][2]),
    popular: resultSets[0][3],
    uslugi: uslugiMapper(resultSets[0][4]),

    gallery: vikGalleryMapper(resultSets[1]),
    drawings: drawingsMapperAndReducer(resultSets[2]),
    contactsData: contactsMapper(resultSets[3]),

    priceItems: resultSets[5],
    reviews: [
      reviewsMapper(resultSets[4])[0],
    ],
    aside1: resultSets[6],
    galleryVikingSpecified: resultSets[7],
  };
}

// HtmlWebpackPlugin сам вставлял в <head> теги из опции meta; здесь то же делает transformHtml
const escapeAttr = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
function injectMeta(html, page) {
  const tags = Object.entries(page.meta || {})
    .filter(([, content]) => content != null && content !== false && content !== '')
    .map(([name, content]) => `<meta name="${name}" content="${escapeAttr(content)}">`)
    .join('');
  return tags ? html.replace(/<\/head>/i, (m) => tags + m) : html;
}

export default async function siteConfig({ siteData, isDev, GLOBAL_ROUTES }) {

  const v = Date.now();
  const [{ generateStaticPages }, { dynamicPagesGen }] = await Promise.all([
    import(`./pages-static.js?t=${v}`),
    import(`./pages-dynamic.js?t=${v}`),
  ]);

  const apiData = await loadData();
  const params = {
    isDevServer: isDev,
    siteTextId: siteData.textId,
    siteData,
    GLOBAL_ROUTES,
    ...apiData,
  };
  if (process.env.DEBUG_PARAMS) {
    fs.writeFileSync(path.resolve(siteDir, 'debug-params.json'), JSON.stringify(params, null, 2), 'utf-8');
  }

  const { categories, gallery, priceItems, contactsData } = params;

  const baseTemplateParameters = {
    isDevServer: isDev,
    ROUTES: {
      ...GLOBAL_ROUTES,
      ...ROUTES,
    },
    header_params: {
      categories,
      ROUTES,
      contactsData: contactsData.reduce((res, curr) => ({ ...res, [curr.textId]: curr }), {}),
      page: 'main',
    },
    canonicalURL: siteData.canonicalSiteUrl,
    contactsData: contactsData.reduce((res, curr) => ({ ...res, [curr.textId]: curr }), {}),
  };

  // манипуляция с данными из params
  const categoriesByTextId = categories.reduce((result, cat) => ({ ...result, [cat.textId]: cat }), {});
  const dModels = gallery.filter(i => i.consumersIds.includes('3d')).reduce((result, dobj) => ({ ...result, [dobj.id]: dobj }), {});
  const sizesArrForCats = categories.reduce((result, cat) => ({ ...result, [cat.textId]: cat.sizesArr?.sort((a, b) => a - b) || null }), {});
  const staffArrForCats = categories.reduce((result, cat) => ({ ...result, [cat.textId]: cat.staffArr }), {});

  const all_params = {
    ...static_params,
    ...params,

    // манипуляции с params
    categoriesByTextId,
    dModels,
    sizesArrForCats,
    staffArrForCats,
    // функции
    markdown,
    generateProductDesc,
  };

  const staticPages = generateStaticPages(baseTemplateParameters, all_params);
  const dynamic = dynamicPagesGen(baseTemplateParameters, all_params);
  // юридические страницы + 404 (как sonsentPluginsGen: без cookieApprove)
  const legal = legalPages({
    siteData,
    templateParameters: { ...baseTemplateParameters },
    chunks: ['all'],
  });

  const pages = [
    ...staticPages.pages,
    ...dynamic.pages,
    ...legal,
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: 'Корзина',
      meta: {
        keywords: 'корзина покупок пластин',
        description: `Соберите заказ на пластины, уплотнения и другие комплектующие для теплообменника`,
      },
      filename: 'cart/index.html',
      template: './src/cart.html',
      chunks: ['all', 'cart'],
    },
  ];
  const sitemapPaths = staticSitemapPaths.concat(dynamic.paths).sort((a, b) => b.priority - a.priority);
  console.log(`[viking] страниц: ${pages.length}, путей в sitemap: ${sitemapPaths.length}`);

  return {
    entries: {
      all: './src/pages/all.js',
      index: './src/pages/index.js', // all не подключаем к index

      // razrez: './src/pages/gsap-razrez.js',
      smoother: './src/pages/smoother.js',
      cart: './src/pages/cart.js',
      category: './src/pages/category.js',
      product: './src/pages/product.js',
      productCart: './src/pages/product-cart.js',
      productPopups: './src/pages/popupProduct.js',
      formBigVik: './src/pages/big-form-vik.js',
      reviews: './src/pages/review.js',
      about: './src/pages/about.js',
      // threed: './src/pages/3d.js',
      popupImage: './src/pages/popupImg.js',
    },
    pages,
    pagesOptions: {
      transformHtml: injectMeta,
    },
    vite: {
      plugins: [
        xmlGeneratorPlugin({
          site: siteData.textId,
          filename: 'price.xml',
          template: 'yml-vik-new.xml',
          data: {
            priceItems,
            dateNowUtc,
          },
        }),
        sitemapPlugin({ base: siteData.canonicalSiteUrl, paths: sitemapPaths }),
      ],
      server: { port: 8081, open: true },
    },
  };
}
