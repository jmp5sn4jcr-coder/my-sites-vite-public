// Конфиг сайта dromotron (Дромотрон) для Vite.
// Контракт: export default async ({ site, siteData, isDev, command, GLOBAL_ROUTES }) => ({ entries, pages, pagesOptions, vite })
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugify } from 'transliteration';

// shared: загрузка данных, мапперы, обязательные страницы, плагины
import { fetchJson } from '../../shared/build/fetch.js';
import { galleryMapper } from '../../shared/build/mappers.js';
import { legalPages } from '../../shared/build/legal-pages.js';
import { xmlGeneratorPlugin } from '../../shared/vite/xml-generator.js';
import { sitemapPlugin } from '../../shared/vite/sitemap.js';

// оставшаяся статика
import { paths as staticSitemapPaths } from './sitemap.js';
import { ROUTES } from './constants.js';
import { static_params } from './static-data.js';

// местные мапперы
import { plateSubcategoriesMapper, imagesFieldMapper, refsMapper, ptoFoodItemMapper } from './utils.js';

// генераторы страниц — статические и динамические
import { generateStaticPages } from './pages-static.js';
import { dynamicPagesGen } from './pages-dynamic.js';

const siteDir = path.dirname(fileURLToPath(import.meta.url));

//конфиг для генератора url-адресов страниц (надо избавиться)
slugify.config({
  unknown: '',
  replace: [['.', '-', '№']],
});

const dateNow = (new Date()).toString();
const dateNowUtc = (new Date()).toISOString().slice(0, 19) + '+07:00';

const ifIncidentJsonPostfix = true;
const postfix = ifIncidentJsonPostfix ? '.json' : '';
const API_URL = ifIncidentJsonPostfix ? 'www.dromotron.ru/api' : 'api.dromotron.ru';

// Данные API. SITE_DATA_OFFLINE=1 — взять уже смапленные данные из debug-params.json (без сети);
// SITE_DATA_OFFLINE=<путь к json> — из указанного файла того же формата.
// DEBUG_PARAMS=1 — записать смапленные данные в debug-params.json.
async function loadData() {
  const debugFile = path.resolve(siteDir, 'debug-params.json');
  const offline = process.env.SITE_DATA_OFFLINE;
  if (offline) {
    const file = offline === '1' || offline === 'true' ? debugFile : path.resolve(offline);
    const d = JSON.parse(fs.readFileSync(file, 'utf-8'));
    console.log(`[dromotron] данные API взяты из ${file} (SITE_DATA_OFFLINE)`);
    // берём только данные API; isDevServer/siteData/GLOBAL_ROUTES — из текущего запуска
    const { categories, uslugiList, refs, oprosFiles, ptoFoodProducts, galleryCards, ptoCategories, platesData, uplotsData, mainpagecats } = d;
    return { categories, uslugiList, refs, oprosFiles, ptoFoodProducts, galleryCards, ptoCategories, platesData, uplotsData, mainpagecats };
  }
  const data = await Promise.all([
    fetchJson(`https://${API_URL}/data/categories${postfix}`),           // data[0] - categories
    fetchJson(`https://${API_URL}/data/uslugi${postfix}`),               // data[1] - uslugi
    fetchJson(`https://${API_URL}/data/refs${postfix}`),                 // data[2] - refs
    fetchJson(`https://${API_URL}/data/oprosnye-listy${postfix}`),       // data[3] - опросные листы
    fetchJson(`https://${API_URL}/data/pto_products${postfix}`),         // data[4] - пищевые теплообменники, карточки
    fetchJson(`https://${API_URL}/gallery${postfix}`),                   // data[5] - gallery
    fetchJson(`https://${API_URL}/data/pto_categories${postfix}`),       // data[6] - категории пищевых теплообменников
    fetchJson(`https://${API_URL}/data/price_catalog${postfix}`),        // data[7] - пластины
    fetchJson(`https://${API_URL}/data/price_catalog_uplots${postfix}`), // data[8] - уплотнения
    fetchJson(`https://${API_URL}/data/mainpagecats${postfix}`),         // data[9] - категории на главной
  ]);
  return {
    categories: imagesFieldMapper(data[0]),
    uslugiList: imagesFieldMapper(data[1]),
    refs: refsMapper(data[2]),
    oprosFiles: data[3],
    ptoFoodProducts: ptoFoodItemMapper(data[4]),
    galleryCards: galleryMapper(data[5]),
    ptoCategories: data[6],
    platesData: data[7].filter(i => i.textId !== 'ti116' && i.textId !== 'ti95'),
    uplotsData: data[8],
    mainpagecats: data[9],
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

  const { categories, ptoFoodProducts, platesData } = params;

  const baseTemplateParameters = {
    isDevServer: isDev,
    ROUTES: {
      ...GLOBAL_ROUTES,
      ...ROUTES,
    },
    canonicalURL: siteData.canonicalSiteUrl,
    dateNow,
    contactsData: null,
    additionalData: {
      gateway_config: {
        gateway: 'api.dromotron.ru',
        cdnPopups: 'https://cdn.kupcov.com',
      },
    },
  };

  // модификации
  const ptoFoodCards = ptoFoodProducts.map(i => ({ ...i, textId: slugify(i.title) }));
  const platesSubcategories = plateSubcategoriesMapper(categories.filter(i => i.parentCategory === 1));
  const uplotsSubcategories = plateSubcategoriesMapper(categories.filter(i => i.parentCategory === 2));

  const modif_params = {
    ptoFoodCards,
    platesSubcategories,
    uplotsSubcategories,
  };

  const all_params = {
    ...static_params,
    ...params,
    ...modif_params,
  };

  const staticPages = generateStaticPages(baseTemplateParameters, params, static_params, modif_params);
  const dynamic = dynamicPagesGen(baseTemplateParameters, all_params);
  // юридические страницы + 404 (как sonsentPluginsGen: без cookieApprove)
  const legal = legalPages({
    siteData,
    templateParameters: { ...baseTemplateParameters },
    srcCustomPath: 'src/templates-pages',
    chunks: ['index'],
  });

  // Песочница — только в dev
  const sandboxPages = [
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: 'Песочница',
      heading: 'Песочница',
      template: './src/templates-pages/sandbox.html',
      filename: 'sandbox.html',
      chunks: ['index', 'sandbox'],
    },
  ];

  const pages = [
    ...(isDev ? sandboxPages : []),
    ...staticPages.pages,
    ...dynamic.pages,
    ...legal,
    {
      templateParameters: {
        ...baseTemplateParameters,
        platesData,
      },
      title: 'Корзина',
      meta: {
        keywords: 'корзина покупок пластин',
        description: `Соберите заказ на пластины, уплотнения и другие комплектующие для теплообменника`,
      },
      filename: `${ROUTES.cart.split('/')[1]}/index.html`,
      template: './src/templates-pages/cart.html',
      chunks: ['index', 'cart'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: 'Политика возврата и обмена',
      meta: {
        keywords: '',
        description: ``,
      },
      filename: 'return-policy.html',
      template: './src/templates-pages/return-policy.html',
      chunks: ['index'],
    },
  ];
  const sitemapPaths = staticSitemapPaths.concat(dynamic.paths).sort((a, b) => b.priority - a.priority);
  console.log(`[dromotron] страниц: ${pages.length}, путей в sitemap: ${sitemapPaths.length}`);

  const baseEntries = {
    index: './src/pages/index.js',
    //form: './src/pages/form.js',
    cta: './src/pages/cta-reaction.js',
    category: './src/pages/category.js',
    product: './src/pages/product-page.js',
    routerfilter: './src/pages/router-filter.js',
    cart: './src/pages/cart.js',
    form_base: './src/pages/form-base.js',
  };

  return {
    entries: {
      ...baseEntries,
      ...(isDev ? { sandbox: './src/pages/_sandbox.js' } : {}),
    },
    pages,
    pagesOptions: {
      transformHtml: injectMeta,
    },
    vite: {
      define: {
        __FORM_TEXT_LOADING__: JSON.stringify('Отправляем в Дромотрон...'),
      },
      plugins: [
        xmlGeneratorPlugin({
          site: siteData.textId,
          filename: 'price-yml.xml',
          template: 'yml-price.xml',
          data: {
            platesData,
            dateNowUtc,
          },
        }),
        sitemapPlugin({ base: siteData.canonicalSiteUrl, paths: sitemapPaths }),
      ],
      // в webpack оверлей ошибок dev-сервера был выключен (devServer.client.overlay)
      server: { port: 8081, open: true, hmr: { overlay: false } },
    },
  };
}
