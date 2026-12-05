// Конфиг сайта termoblok (Термоблок) для Vite.
// Контракт: export default async ({ site, siteData, isDev, command, GLOBAL_ROUTES }) => ({ entries, pages, pagesOptions, vite })
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// shared: загрузка данных, мапперы, обязательные страницы, плагины
import { fetchJson } from '../../shared/build/fetch.js';
import { newsDateMapper, quizStepsMapper } from '../../shared/build/mappers.js';
import { legalPages } from '../../shared/build/legal-pages.js';
import { xmlGeneratorPlugin } from '../../shared/vite/xml-generator.js';
import { sitemapPlugin } from '../../shared/vite/sitemap.js';
import { pageChunkMapperPlugin } from '../../shared/vite/page-chunk-mapper.js';

// оставшаяся статика
import { paths as staticSitemapPaths } from './sitemap.js';
import { ROUTES } from './constants.js';
import { static_params } from './static-data.js';

// уникальные мапперы под проект
import { articleDateMapper, priceItemsMapper } from './mappers.js';

// генераторы страниц — статические и динамические
import { generateStaticPages } from './pages-static.js';
import { dynamicPagesGen } from './pages-dynamic.js';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const dateNowUtc = (new Date()).toISOString().slice(0, 19) + '+07:00';

const ifIncidentJsonPostfix = true;
const postfix = ifIncidentJsonPostfix ? '.json' : '';
const API_URL = ifIncidentJsonPostfix ? 'www.termoblok.ru/api' : 'api.termoblok.ru';

// Данные API. SITE_DATA_OFFLINE=1 — взять уже смапленные данные из debug-params.json (без сети);
// SITE_DATA_OFFLINE=<путь к json> — из указанного файла того же формата.
// DEBUG_PARAMS=1 — записать смапленные данные в debug-params.json (как раньше делал webpack-конфиг при каждой сборке).
async function loadData() {
  const debugFile = path.resolve(siteDir, 'debug-params.json');
  const offline = process.env.SITE_DATA_OFFLINE;
  if (offline) {
    const file = offline === '1' || offline === 'true' ? debugFile : path.resolve(offline);
    const d = JSON.parse(fs.readFileSync(file, 'utf-8'));
    console.log(`[termoblok] данные API взяты из ${file} (SITE_DATA_OFFLINE)`);
    // берём только данные API; isDevServer/siteData/GLOBAL_ROUTES — из текущего запуска
    const { blogCards, news, gallery, quizSteps, priceItems } = d;
    return { blogCards, news, gallery, quizSteps, priceItems };
  }
  // quiz-transitions раньше тоже загружался, но нигде не использовался — запрос убран
  const data = await Promise.all([
    fetchJson(`https://${API_URL}/data/blogCards${postfix}`),
    fetchJson(`https://${API_URL}/news${postfix}`),
    fetchJson(`https://${API_URL}/gallery${postfix}`),
    fetchJson(`https://${API_URL}/quiz-steps${postfix}`),            // data[3]
    fetchJson(`https://${API_URL}/data/price-items-2026${postfix}`), // data[4] — расчёты теплообменников для прайса
  ]);
  return {
    blogCards: articleDateMapper(data[0]), // infoBlogData
    news: newsDateMapper(data[1]),         // newsData
    gallery: data[2],                      // galleryData
    quizSteps: quizStepsMapper(data[3]),
    priceItems: priceItemsMapper(data[4]),
  };
}

// Песочницы — только в dev
function sandboxPages(baseTemplateParameters, quizSteps, gallery) {
  
  return [

    {
      templateParameters: {
        ...baseTemplateParameters,
      },
      title: 'Песочница c модалками',
      heading: 'Песочница с модалками',
      template: './src/sandbox-popups.html',
      filename: 'sandbox-popups.html',
      chunks: ['all', 'sandboxpopups'],
    },
    {
      templateParameters: {
        ...baseTemplateParameters,
        gallery,
      },
      title: 'Галлерея типо фансибокса',
      heading: 'Галлерея типо фансибокса',
      template: './src/sandboxes/js-gallery.html',
      filename: 'sandbox-js-gallery.html',
      chunks: ['all', 'sandboxFancyBox'],
    },
  ];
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

  const { gallery, quizSteps, priceItems } = params;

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
  // юридические страницы + 404 (как sonsentPluginsGen: без cookieApprove)
  const legal = legalPages({
    siteData,
    templateParameters: { ...baseTemplateParameters },
    chunks: ['blogSpecPage', 'all'],
  });

  const pages = [
    ...(isDev ? sandboxPages(baseTemplateParameters, quizSteps, gallery) : []),
    ...staticPages.pages,
    ...dynamic.pages,
    ...legal,
  ];
  const sitemapPaths = staticSitemapPaths.concat(dynamic.paths).sort((a, b) => b.priority - a.priority);
  console.log(`[termoblok] страниц: ${pages.length}, путей в sitemap: ${sitemapPaths.length}`);

  const baseEntries = {
    index: './src/pages/index.js',
    all: './src/pages/all.js',
    map: './src/pages/map.js',
    pto: './src/pages/pto.js',
    ti: './src/pages/ti.js',
    catalog: './src/pages/catalog.js',
    btp: './src/pages/btp.js',
    ptoFood: './src/pages/pto-food.js',
    production: './src/pages/production.js',
    service: './src/pages/service.js',
    about: './src/pages/about.js',
    gallery: './src/pages/gallery.js',
    contacts: './src/pages/contacts.js',
    blogSection: './src/pages/blog-section.js',
    blogPage: './src/pages/blog-page.js',
    blogSpecPage: './src/pages/blog-spec-page.js',
    equipment: './src/pages/equipment1.js',
    pou: './src/pages/pou.js',
    vakansii: './src/pages/vakansii.js',
    /* Компоненты */
    freq: './src/pages/components/freq.js',
  };

  return {
    entries: !isDev ? baseEntries : {
      ...baseEntries,
      sandbox: './src/pages/_sandbox.js',
      sandboxr: './src/pages/_sandboxr.js',
      sandboxpopups: './src/pages/_sandbox_popups.js',
      sandboxFancyBox: './src/sandboxes/js-gallery.js',
    },
    pages,
    pagesOptions: {
      transformHtml: injectMeta,
    },
    vite: {
      plugins: [
        xmlGeneratorPlugin({
          site: siteData.textId,
          filename: 'config.xml',
          template: 'yml-price-termoblok.xml',
          data: {
            priceItems,
            dateNowUtc,
          },
        }),
        xmlGeneratorPlugin({
          site: siteData.textId,
          filename: 'sitemap-images.xml',
          template: 'sitemap-images.xml',
          data: {
            galleryItems: gallery,
          },
        }),
        sitemapPlugin({ base: siteData.canonicalSiteUrl, paths: sitemapPaths }),
        // chunk-map.json: какие чанки и файлы у каждой страницы (как PageChunkMapper)
        pageChunkMapperPlugin([...staticPages.metadata, ...dynamic.metadata]),
      ],
      server: { port: 8081, open: true },
    },
  };
}
