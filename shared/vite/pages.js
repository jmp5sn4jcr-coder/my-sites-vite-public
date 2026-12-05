// MPA-плагин: build — каждая страница это виртуальный HTML-вход Vite; dev — рендер по запросу.
// Картинки, CSS и JS в готовом HTML обрабатывает сам Vite.
import fs from 'node:fs';
import path from 'node:path';
import { minify as minifyHtml } from 'html-minifier-terser';
import { createTemplateRenderer } from './template-renderer.js';

const MINIFY_OPTIONS = {
  collapseWhitespace: true,
  keepClosingSlash: true,
  removeComments: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype: true,
};
const CSS_RE = /\.(css|pcss|postcss|scss|sass|less|styl|stylus)$/i;
const toPosix = (p) => p.replace(/\\/g, '/');

export function pagesPlugin({ siteDir, entries = {}, pages = [], minify = true, transformHtml } = {}) {
  if (!siteDir) throw new Error('[pages] не задан siteDir');
  siteDir = path.resolve(siteDir);

  const entryFiles = Object.fromEntries(Object.entries(entries).map(([name, p]) => [name, path.resolve(siteDir, p)]));
  const entryByFile = new Map(Object.entries(entryFiles).map(([name, f]) => [f, name]));

  const pageMap = new Map(); // filename -> page
  for (const raw of pages) {
    if (!raw?.template) throw new Error(`[pages] у страницы ${raw?.filename} не задан template`);
    const filename = toPosix(raw.filename || 'index.html').replace(/^\/+/, '');
    if (pageMap.has(filename)) throw new Error(`[pages] страница ${filename} объявлена дважды`);
    pageMap.set(filename, {
      ...raw,
      filename,
      template: path.resolve(siteDir, raw.template),
      templateInTemplate: raw.templateInTemplate && path.resolve(siteDir, raw.templateInTemplate),
    });
  }

  let config;
  let isBuild = false;
  let root = siteDir;
  let renderer;
  const idToPage = new Map();
  const pageId = (page) => toPosix(path.join(root, page.filename));

  function scriptUrl(file, page) {
    if (isBuild) {
      const rel = toPosix(path.relative(path.dirname(pageId(page)), file));
      return rel.startsWith('.') ? rel : './' + rel;
    }
    const rel = toPosix(path.relative(root, file));
    return rel.startsWith('..') ? '/@fs/' + toPosix(file).replace(/^\//, '') : '/' + rel;
  }

  // порядок подключения — как в entries (общие entry идут первыми)
  function selectChunks(page) {
    if (page.inject === false) return [];
    const all = Object.keys(entryFiles);
    const wanted = new Set(!page.chunks || page.chunks === 'all' ? all : page.chunks);
    const exclude = new Set(page.excludeChunks || []);
    for (const c of wanted) {
      if (!entryFiles[c]) config?.logger.warnOnce(`[pages] ${page.filename}: chunk "${c}" не найден среди entries`);
    }
    return all.filter((name) => wanted.has(name) && !exclude.has(name));
  }

  async function render(page) {
    let html = renderer.renderPage(page);
    if (transformHtml) html = await transformHtml(html, page);
    const tags = selectChunks(page)
      .map((name) => `<script type="module" src="${scriptUrl(entryFiles[name], page)}"></script>`)
      .join('');
    return /<\/head>/i.test(html) ? html.replace(/<\/head>/i, (m) => tags + m) : tags + html;
  }

  return {
    name: 'tm:pages',
    enforce: 'pre',

    api: {
      siteDir,
      entries: entryFiles,
      get pages() { return [...pageMap.values()]; },
      selectChunks,
    },

    config(userConfig, { command }) {
      const r = path.resolve(userConfig.root || siteDir);
      const input = {};
      for (const page of pageMap.values()) {
        const baseKey = page.filename.replace(/\.html$/, '').replace(/\//g, '-');
        let key = baseKey;
        for (let n = 2; key in input; n++) key = `${baseKey}~${n}`;
        input[key] = toPosix(path.join(r, page.filename));
      }
      return {
        appType: 'custom',
        build: command === 'build' ? { rolldownOptions: { input } } : undefined,
      };
    },

    configResolved(resolved) {
      config = resolved;
      isBuild = resolved.command === 'build';
      root = resolved.root;
      for (const page of pageMap.values()) idToPage.set(pageId(page), page);
      const alias = Object.fromEntries(
        (resolved.resolve.alias || [])
          .filter((a) => typeof a.find === 'string' && typeof a.replacement === 'string')
          .map((a) => [a.find, a.replacement]),
      );
      renderer = createTemplateRenderer({ alias });
    },

    buildStart() {
      if (!isBuild) return;
      for (const [name, file] of Object.entries(entryFiles)) {
        if (!fs.existsSync(file)) this.error(`[pages] entry "${name}" не найден: ${file}`);
        this.emitFile({ type: 'chunk', id: file, name }); // js/<name>-<hash>.js, css/<name>-<hash>.css
      }
    },

    async resolveId(id, importer, opts) {
      const n = toPosix(id);
      if (idToPage.has(n)) return n;
      // CSS, импортированный прямо из entry, делаем уникальным для этого entry.
      // Иначе общий CSS уезжает в отдельный чанк и подключается ПОСЛЕ CSS entry — ломается каскад.
      if (isBuild && importer && CSS_RE.test(id) && !id.includes('?')) {
        const entryName = entryByFile.get(path.resolve(importer.replace(/[?#].*$/, '')));
        if (entryName) {
          const r = await this.resolve(id, importer, { ...opts, skipSelf: true });
          if (r && !r.external && !r.id.includes('?')) return { ...r, id: `${r.id}?tm-entry=${entryName}` };
        }
      }
      return null;
    },

    async load(id) {
      const page = idToPage.get(toPosix(id));
      if (!page) return null;
      try {
        return await render(page);
      } catch (e) {
        this.error(e.message);
      }
    },

    generateBundle: {
      order: 'post',
      async handler(_opts, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type !== 'asset' || !file.fileName.endsWith('.html')) continue;
          const page = pageMap.get(file.fileName);
          const m = page?.minify ?? minify;
          if (!page || m === false) continue;
          file.source = await minifyHtml(String(file.source), m === true ? MINIFY_OPTIONS : m);
        }
      },
    },

    configureServer(server) {
      const onChange = (file) => {
        if (!renderer.files().includes(path.resolve(file))) return;
        renderer.clearCache();
        server.ws.send({ type: 'full-reload', path: '*' });
      };
      server.watcher.on('change', onChange);
      server.watcher.on('unlink', onChange);

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        let pathname;
        try {
          pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        } catch {
          return next();
        }
        if (pathname.startsWith('/@') || pathname.startsWith('/node_modules/')) return next();
        const ext = path.posix.extname(pathname);
        if (ext && ext !== '.html') return next();

        let filename = pathname.slice(1);
        if (pathname.endsWith('/')) {
          filename += 'index.html';
        } else if (!ext && !pageMap.has(filename)) {
          if (pageMap.has(`${filename}/index.html`)) {
            res.statusCode = 301;
            res.setHeader('Location', `${pathname}/`);
            return res.end();
          }
          if (!(req.headers.accept || '').includes('text/html')) return next();
        }

        let page = pageMap.get(filename);
        let status = 200;
        if (!page) {
          page = pageMap.get('404.html');
          status = 404;
          if (!page) return next();
        }
        try {
          let html = await render(page);
          server.watcher.add(renderer.files()); // шаблоны вне root (shared/) тоже отслеживаем
          html = await server.transformIndexHtml('/' + page.filename, html, req.originalUrl);
          res.statusCode = status;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(html);
        } catch (e) {
          next(e); // покажет штатный оверлей ошибок Vite
        }
      });
    },
  };
}

export default pagesPlugin;
