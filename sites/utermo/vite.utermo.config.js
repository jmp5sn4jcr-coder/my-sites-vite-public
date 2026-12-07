// Конфиг сайта utermo (Ютермо) для Vite.
// Контракт: export default async ({ siteData, isDev, GLOBAL_ROUTES }) => ({ entries, pages, pagesOptions, vite })
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// shared: загрузка данных, мапперы, обязательные страницы, плагины
import { fetchJson } from '../../shared/build/fetch.js';
import { galleryMapper, faqsMapper } from '../../shared/build/mappers.js';
import { legalPages } from '../../shared/build/legal-pages.js';
import { sitemapPlugin } from '../../shared/vite/sitemap.js';
import { pageChunkMapperPlugin } from '../../shared/vite/page-chunk-mapper.js';

// оставшаяся статика
import { paths as staticSitemapPaths } from './sitemap.js';
import { ROUTES } from './constants.js';
import { static_params } from './static-data.js';

// уникальные мапперы под проект (бывший ./utils, перевести на ESM без изменения логики)
import { articleDateMapper, blogCardsMapper, tisMapper } from './utils.js';

// генераторы страниц — статические и динамические
import { generateStaticPages } from './pages-static.js';
import { dynamicPagesGen } from './pages-dynamic.js';

const siteDir = path.dirname(fileURLToPath(import.meta.url));

const ifIncidentJsonPostfix = true;
const postfix = ifIncidentJsonPostfix ? '.json' : '';
const API_URL = ifIncidentJsonPostfix ? 'www.utermo.ru/api' : 'api.utermo.ru';

const API_KEYS = [
  'dataObjects', 'news', 'regionsDb', 'blogcards', 'gallery', 'faqs',
  'proektData', 'tis', 'typicalSchemesData', 'raschetCatsData', 'ptoArray',
];

// SITE_DATA_OFFLINE=1 — взять уже смапленные данные из debug-params.json (без сети);
// SITE_DATA_OFFLINE=<путь к json> — из указанного файла того же формата.
// DEBUG_PARAMS=1 — записать смапленные данные в debug-params.json.
async function loadData() {
  const offline = process.env.SITE_DATA_OFFLINE;
  if (offline) {
    const file = offline === '1' || offline === 'true'
      ? path.resolve(siteDir, 'debug-params.json') : path.resolve(offline);
    const d = JSON.parse(fs.readFileSync(file, 'utf-8'));
    console.log(`[utermo] данные API взяты из ${file} (SITE_DATA_OFFLINE)`);
    return Object.fromEntries(API_KEYS.map((key) => [key, d[key]]));
  }
  const data = await Promise.all([
    fetchJson(`https://${API_URL}/data/objects${postfix}`),
    fetchJson(`https://${API_URL}/news${postfix}`),
    fetchJson(`https://${API_URL}/data/regions_db${postfix}`),
    fetchJson(`https://${API_URL}/data/blogcards${postfix}`),          // data[3] карточки блога
    fetchJson(`https://${API_URL}/gallery${postfix}`),
    fetchJson(`https://${API_URL}/faqs${postfix}`),                    // data[5] частые вопросы
    fetchJson(`https://${API_URL}/data/proektirovshchikam${postfix}`), // data[6]
    fetchJson(`https://${API_URL}/data/tis${postfix}`),                // data[7]
    fetchJson(`https://${API_URL}/data/typical-schemes${postfix}`),    // data[8]
    fetchJson(`https://${API_URL}/data/raschets-cats${postfix}`),      // data[9]
    fetchJson(`https://${API_URL}/custom/static-blocks${postfix}`),    // data[10]
  ]);
  return {
    dataObjects: data[0],
    news: articleDateMapper(data[1]),
    regionsDb: data[2],
    blogcards: blogCardsMapper(data[3]),
    gallery: galleryMapper(data[4]),
    faqs: faqsMapper(data[5]),
    proektData: data[6],
    tis: tisMapper(data[7]),
    typicalSchemesData: data[8],
    raschetCatsData: data[9],
    ptoArray: tisMapper(data[10]),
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

  const baseTemplateParameters = {
    isDevServer: isDev,
    ROUTES: {
      ...GLOBAL_ROUTES,
      ...ROUTES,
    },
    canonicalURL: siteData.canonicalSiteUrl,
  };

  const all_params = { ...static_params, ...params };

  const staticPages = generateStaticPages(baseTemplateParameters, params, static_params);
  const dynamic = dynamicPagesGen(baseTemplateParameters, all_params);
  // юридические страницы + 404 (как sonsentPluginsGen)
  const legal = legalPages({
    siteData,
    templateParameters: { ...baseTemplateParameters },
    chunks: ['contacts', 'aside'],
  });

  // Песочница — только в dev (как genTestPage)
  const sandbox = {
    templateParameters: {
      additional: { isDevServer: isDev },
      canonicalURL: siteData.canonicalSiteUrl,
      ROUTES,
    },
    title: 'Песочница',
    heading: 'Песочница',
    template: './src/sandbox.html',
    filename: 'sandbox.html',
    chunks: ['aside'],
  };

  const pages = [
    ...(isDev ? [sandbox] : []),
    ...staticPages.pages,
    ...dynamic.pages,
    ...legal,
  ];
  // порядок как в global.generatedPaths: категории расчётов (статика), затем динамические
  const sitemapPaths = staticSitemapPaths.concat(staticPages.paths, dynamic.paths);
  console.log(`[utermo] страниц: ${pages.length}, путей в sitemap: ${sitemapPaths.length}`);

  const baseEntries = {
    index: "./src/upages/index.js",
    gsapIndex: "./src/upages/_gsap-index.js",

    lppto: "./src/upages/lppto.js",
    lpbtp: "./src/upages/lpbtp.js",
    inforazdel: "./src/upages/info-razdel.js",

    equip: "./src/upages/uequipment.js",

    docs: "./src/upages/docs.js",
    spec: "./src/upages/special-article.js",
    raschetbytypes: "./src/upages/raschet-by-types.js",
    raschetitem: "./src/upages/raschet-item.js",
    ti: "./src/upages/ti.js",
    scheme: "./src/upages/scheme.js",
    infopage: "./src/upages/info-page.js",
    about: "./src/upages/info-about.js",
    contacts: "./src/upages/contacts.js",
    
    mapsvg: "./src/upages/amap.js",
    searchdataform: "./src/upages/asearchdataform.js",
    //popupImage: "./src/upages/popupImage.js",
    aside: "./src/upages/aside.js",
    aboutLoop: "./src/upages/about-loop.js"
  };

  return {
    entries: !isDev ? baseEntries : {
      ...baseEntries,
      sandbox: './src/upages/_sandbox.js',
    },
    pages,
    pagesOptions: {
      transformHtml: injectMeta,
    },
    vite: {
      plugins: [
        sitemapPlugin({ base: siteData.canonicalSiteUrl, paths: sitemapPaths }),
        pageChunkMapperPlugin([...staticPages.metadata, ...dynamic.metadata]),
      ],
      server: { port: 8080, open: true },
    },
  };
}
