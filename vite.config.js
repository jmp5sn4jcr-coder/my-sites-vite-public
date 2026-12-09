// Корневой конфиг Vite: выбор сайта (SITE=<site>), базовые настройки, слияние с sites/<site>/vite.<site>.config.js
import legacy from '@vitejs/plugin-legacy';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig, mergeConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import autoprefixer from 'autoprefixer';
import postcssCalc from 'postcss-calc';
import { pagesPlugin } from './shared/vite/pages.js';
import { GLOBAL_ROUTES } from './constants.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const sitesConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared/config/sites-config.json'), 'utf8'));

// Общие entry для всех сайтов (идут первыми — порядок важен для каскада CSS)
const SHARED_ENTRIES = {
  analytics: path.join(ROOT, 'shared/js/pages/analytics.js'),
  asidePanel: path.join(ROOT, 'shared/js/pages/aside-panels.js'),
  cookieApprove: path.join(ROOT, 'shared/js/pages/cookie-policy.js'),
};

const IMAGE_EXT = /\.(png|jpe?g|gif|svg|webp|avif|ico|bmp)$/i;
const FONT_EXT = /\.(woff2?|eot|ttf|otf)$/i;
const MEDIA_EXT = /\.(mp4|webm|ogg|mp3|wav)$/i;

function resolveSite() {
  const site = process.env.SITE;
  const known = Object.keys(sitesConfig);
  if (!site || !sitesConfig[site]) {
    throw new Error(
      `${site ? `Сайт "${site}" не найден в shared/config/sites-config.json` : 'Не задан сайт (переменная SITE)'}.\n` +
      `Доступные сайты: ${known.join(', ')}. Пример: SITE=${known[0]} vite build  или  node scripts/site.mjs build ${known[0]}`,
    );
  }
  return site;
}

function restartOnChange(files) {
  const targets = new Set(files.map((f) => path.resolve(f)));
  return {
    name: 'restart-on-change',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add([...targets]);
      server.watcher.on('change', (file) => {
        if (!targets.has(path.resolve(file))) return;
        server.config.logger.info(`[restart] изменён ${path.basename(file)}`, { timestamp: true });
        server.restart();
      });
    },
  };
}
const strictLegacy = () => ({
  name: 'tm:strict-legacy',
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === 'chunk' && /-legacy-/.test(chunk.fileName) && !/polyfills/.test(chunk.fileName)) {
        chunk.code = '"use strict";' + chunk.code;
      }
    }
  },
});

export default defineConfig(async ({ command, isPreview }) => {
  const site = resolveSite();
  const siteData = sitesConfig[site];
  const siteDir = path.join(ROOT, 'sites', site);
  const outDir = path.join(ROOT, 'dist', site);
  const isDev = command === 'serve' && !isPreview;
  if (isDev) process.env.SITE_DEV = '1'; // аналог WEBPACK_SERVE для модулей сайта

  // Tailwind 4: CSS-настройки сайта (тема, @source) — tailwind/<site>.css
  const siteTailwind = path.join(siteDir, `tailwind`, `${site}.css`);
  if (!fs.existsSync(siteTailwind)) throw new Error(`Не найден ${path.relative(ROOT, siteTailwind)} (настройки Tailwind сайта)`);

  const base = {
    root: siteDir,
    base: '/',
    publicDir: path.join(siteDir, 'public'), // файлы с фиксированными именами: favicon.svg, documents/*.pdf, robots.txt
    cacheDir: path.join(ROOT, 'node_modules/.vite', site),
    clearScreen: false,
    resolve: {
      alias: {
        '@shared': path.join(ROOT, 'shared'),
        '@src': path.join(siteDir, 'src'),
        // для общих CSS с @apply: @reference "@site-tailwind";
        '@site-tailwind': siteTailwind,
      },
    },
    define: {
      __SITE_CONFIG__: JSON.stringify(siteData),
      __METRICA_NUMBER__: JSON.stringify(siteData.metrikaCounter),
      __COMPANY_NAME__: JSON.stringify(siteData.companyName),
      __CANONICAL_URL__: JSON.stringify(siteData.canonicalSiteUrl),
      __GATEWAY_URL__: JSON.stringify(siteData.incident_gateway || siteData.gateway),
      __FORMS_URL__: JSON.stringify(siteData.gateway),
      __INCIDENT_API_POSTFIX__: JSON.stringify(siteData.incident_api_postfix || ''),
    },
    css: {
      postcss: {
        // Tailwind подключён плагином @tailwindcss/vite (см. plugins), здесь — только постобработка.
        // postcss-calc — как в cssnano webpack-сборки: чинит calc(100%-80px) → calc(100% - 80px)
        // (без него браузер отбрасывает такие объявления) и сворачивает calc
        plugins: [autoprefixer(), postcssCalc()],
      },
    },
    server: {
      fs: { allow: [ROOT] },
    },
    preview: {
      port: 4173,
    },
    build: {
      outDir,
      emptyOutDir: true,
      assetsDir: '',
      assetsInlineLimit: 0, // как asset/resource в webpack: всегда отдельный файл
      modulePreload: { polyfill: false },
      reportCompressedSize: false,
      chunkSizeWarningLimit: 1024,
      rolldownOptions: {
        checks: { pluginTimings: false }, // без отчёта о времени плагинов в логе сборки
        output: {
          entryFileNames: 'js/[name]-[hash].js',
          chunkFileNames: 'js/[name]-[hash].js',
          assetFileNames(info) {
            const name = info.names?.[0] || info.originalFileNames?.[0] || '';
            if (name.endsWith('.css')) return 'css/[name]-[hash][extname]';
            if (IMAGE_EXT.test(name)) return 'images/[name]-[hash][extname]';
            if (FONT_EXT.test(name)) return 'fonts/[name]-[hash][extname]';
            if (MEDIA_EXT.test(name)) return 'media/[name]-[hash][extname]';
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
    },
  };

  // preview отдаёт готовый dist — данные API и конфиг сайта не нужны
  if (isPreview) return mergeConfig(base, { appType: 'mpa' });

  /* было
    const siteConfigFile = path.join(siteDir, `vite.${site}.config.js`);
    if (!fs.existsSync(siteConfigFile)) throw new Error(`Не найден конфиг сайта: ${path.relative(ROOT, siteConfigFile)}`);
    const { default: siteConfigFn } = await import(pathToFileURL(siteConfigFile).href);
    const siteConfig = await siteConfigFn({ site, siteData, isDev, command, GLOBAL_ROUTES, siteDir, rootDir: ROOT });
  */

  const siteConfigFile = path.join(siteDir, `vite.${site}.config.js`);
  if (!fs.existsSync(siteConfigFile)) throw new Error(`Не найден конфиг сайта: ${path.relative(ROOT, siteConfigFile)}`);
  const { default: siteConfigFn } = await import(
    `${pathToFileURL(siteConfigFile).href}?t=${Date.now()}`
  );
  const siteConfig = await siteConfigFn({ site, siteData, isDev, command, GLOBAL_ROUTES, siteDir, rootDir: ROOT });

  // pagesOptions — доп. опции pagesPlugin от сайта (transformHtml, minify, ...)
  const { entries = {}, includeSharedEntries = true, pages = [], pagesOptions = {}, vite: siteVite = {} } = siteConfig || {};

  const merged = mergeConfig(
    {
      ...base,
      plugins: [
        tailwindcss(),
        pagesPlugin({
          siteDir,
          entries: includeSharedEntries ? { ...SHARED_ENTRIES, ...entries } : entries,
          pages,
          minify: !isDev,
          ...pagesOptions,
        }),
        restartOnChange([
          path.join(siteDir, 'pages-static.js'),
          path.join(siteDir, 'pages-dynamic.js'),
        ]),
        !isDev && legacy({ renderModernChunks: false, targets: ['defaults'], polyfills: false }),
        !isDev && strictLegacy(),
      ],
     
    },
    siteVite,
  );

  // NO_OPEN=1 / CI — не открывать браузер (QA, headless)
  if (process.env.NO_OPEN || process.env.CI) merged.server = { ...merged.server, open: false };
  return merged;
});
