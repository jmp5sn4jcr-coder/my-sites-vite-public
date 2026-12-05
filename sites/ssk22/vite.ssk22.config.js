// Конфиг сайта ssk22 (Станкостальконструкция) для Vite.
// Контракт: export default async ({ site, siteData, isDev, command, GLOBAL_ROUTES }) => ({ entries, pages, vite })
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { fetchJson } from '../../shared/build/fetch.js';
import { contactsMapper, newsDateMapper, dictMapper, galleryMapper } from '../../shared/build/mappers.js';
import { legalPages } from '../../shared/build/legal-pages.js';
import { xmlGeneratorPlugin } from '../../shared/vite/xml-generator.js';
import { sitemapPlugin } from '../../shared/vite/sitemap.js';

import { ROUTES } from './constants.js';
import { paths as staticSitemapPaths } from './sitemap.js';
import { static_params } from './static-data.js';
import { generateStaticPages } from './pages-static.js';
import { dynamicPagesGen } from './pages-dynamic.js';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const dateNow = (new Date()).toString();

const ifIncidentJsonPostfix = true;
const postfix = ifIncidentJsonPostfix ? '.json' : '';
const API_URL = ifIncidentJsonPostfix ? 'xn--80aaygbafnegdzdefffgu5dvg6c.xn--p1ai/api' : 'api.ssk22.ru';

// Данные API. SITE_DATA_OFFLINE=1 — взять уже смапленные данные из debug-params.json (без сети);
// SITE_DATA_OFFLINE=<путь к json> — из указанного файла того же формата.
// DEBUG_PARAMS=1 — записать смапленные данные в debug-params.json (как раньше делал webpack-конфиг при каждой сборке).
async function loadData() {
  const debugFile = path.resolve(siteDir, 'debug-params.json');
  const offline = process.env.SITE_DATA_OFFLINE;
  if (offline) {
    const file = offline === '1' || offline === 'true' ? debugFile : path.resolve(offline);
    const d = JSON.parse(fs.readFileSync(file, 'utf-8'));
    console.log(`[ssk22] данные API взяты из ${file} (SITE_DATA_OFFLINE)`);
    // берём только данные API; isDevServer/siteData/GLOBAL_ROUTES — из текущего запуска
    const { oporyData, newsData, objectsData, machtyData, dictData, galleryData, contacts, priceItems } = d;
    return { oporyData, newsData, objectsData, machtyData, dictData, galleryData, contacts, priceItems };
  }
  const data = await Promise.all([
    fetchJson(`https://${API_URL}/data/techdata${postfix}`),
    fetchJson(`https://${API_URL}/news${postfix}`),
    fetchJson(`https://${API_URL}/data/objects${postfix}`),
    fetchJson(`https://${API_URL}/data/machty${postfix}`),
    fetchJson(`https://${API_URL}/data/dict${postfix}`),
    fetchJson(`https://${API_URL}/gallery${postfix}`),
    fetchJson(`https://${API_URL}/contacts${postfix}`),     // data[6]
    fetchJson(`https://${API_URL}/data/price-items${postfix}`), // data[7]
  ]);
  return {
    oporyData: data[0],
    newsData: newsDateMapper(data[1]),
    objectsData: data[2],
    machtyData: data[3],
    dictData: dictMapper(data[4]),
    galleryData: galleryMapper(data[5]),
    contacts: contactsMapper(data[6]),
    priceItems: data[7],
  };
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

  const { priceItems, contacts } = params;
  const contactsData = contacts.reduce((res, curr) => ({ ...res, [curr.id]: curr }), {});

  const baseTemplateParameters = {
    isDevServer: isDev,
    ROUTES: {
      ...GLOBAL_ROUTES,
      ...ROUTES,
    },
    canonicalURL: siteData.canonicalSiteUrl,
    dateNow,
    contactsData,
    // классы: контейнер, при клике на который открывается попап с картинкой
    popupImageClass: 'popup-image-item',
    ctaButtonClass: 'cta-button',
  };

  const all_params = { ...params, ...static_params };

  const staticPages = generateStaticPages(baseTemplateParameters, params, static_params);
  const dynamic = dynamicPagesGen(baseTemplateParameters, all_params);
  // юридические страницы + 404 (как sonsentPluginsGen: без cookieApprove)
  const legal = legalPages({
    siteData,
    templateParameters: { ...baseTemplateParameters },
    chunks: ['index', 'form', 'ctaReactions'],
  });

  const pages = [...staticPages, ...dynamic.pages, ...legal];
  const sitemapPaths = staticSitemapPaths.concat(dynamic.paths);
  console.log(`[ssk22] страниц: ${pages.length}, путей в sitemap: ${sitemapPaths.length}`);

  return {
    entries: {
      index: './src/pages/index.js',
      about: './src/pages/about.js',
      form: './src/pages/form.js',
      blogpage: './src/pages/blog-page.js',
      lpopory: './src/pages/lpopory.js',
      popupWithImage: './src/pages/popupImage.js',
      ctaReactions: './src/pages/cta-reaction.js',
      hoverToImage: './src/pages/hover-to-main.js',
      accordeon: './src/pages/accord.js',
      gsIndex: './src/pages/gs-trigger-index.js',
      gsAll: './src/pages/gs-all.js',
      threed: './src/pages/3d.js',
    },
    pages,
    vite: {
      plugins: [
        xmlGeneratorPlugin({
          site: siteData.textId,
          filename: 'price.xml',
          template: 'yml-price-ssk.xml',
          data: {
            priceItems,
            dateNowUtc: dateNow,
          },
        }),
        sitemapPlugin({ base: siteData.canonicalSiteUrl, paths: sitemapPaths }),
        // файлы с фиксированными именами (favicon.svg, documents/*.pdf, robots.txt) лежат в public/ — их копирует сам Vite
      ],
      server: { port: 8081, open: true },
    },
  };
}
