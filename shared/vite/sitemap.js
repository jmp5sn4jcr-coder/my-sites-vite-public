// Vite-плагин для генерации sitemap.xml (совместимый по формату с sitemap-webpack-plugin v1)
import { gzipSync } from 'node:zlib';

const XML_HEADER =
  '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ' +
  'xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" ' +
  'xmlns:xhtml="http://www.w3.org/1999/xhtml" ' +
  'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" ' +
  'xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">';

const XML_FOOTER = '</urlset>';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatLastmod(lastmod) {
  if (!lastmod) return null;
  const date = new Date(lastmod);
  if (Number.isNaN(date.getTime())) {
    return String(lastmod);
  }
  return date.toISOString();
}

/**
 * Генерирует XML-строку sitemap в формате sitemap-webpack-plugin v1 (библиотека sitemap).
 * IDN-домены в base автоматически приводятся к punycode через URL API.
 */
export async function generateSitemapXml({ base, paths }) {
  if (!base) {
    throw new Error('sitemapPlugin: не указан обязательный параметр "base"');
  }

  const normalizedBase = base.replace(/\/+$/, '');
  const rawPaths = typeof paths === 'function' ? await paths() : paths || [];

  const urls = rawPaths.map((entry) => {
    const item = typeof entry === 'string' ? { path: entry } : entry;
    const loc = new URL(item.path, normalizedBase).href;

    let xml = `<url><loc>${escapeXml(loc)}</loc>`;

    const lastmod = formatLastmod(item.lastmod);
    if (lastmod) {
      xml += `<lastmod>${escapeXml(lastmod)}</lastmod>`;
    }

    if (item.changefreq) {
      xml += `<changefreq>${escapeXml(item.changefreq)}</changefreq>`;
    }

    if (item.priority != null) {
      xml += `<priority>${Number(item.priority).toFixed(1)}</priority>`;
    }

    xml += '</url>';
    return xml;
  });

  return `${XML_HEADER}${urls.join('')}${XML_FOOTER}`;
}

/**
 * Vite-плагин для генерации sitemap.xml (и sitemap.xml.gz при skipgzip: false).
 */
export function sitemapPlugin({
  base,
  paths = [],
  filename = 'sitemap.xml',
  skipgzip = false,
} = {}) {
  const cleanFilename = filename.replace(/^\/+/, '');
  const servePath = `/${cleanFilename}`;

  return {
    name: `sitemap:${cleanFilename}`,

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname !== servePath) {
          next();
          return;
        }

        try {
          const xml = await generateSitemapXml({ base, paths });
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(xml);
        } catch (err) {
          next(err);
        }
      });
    },

    async generateBundle() {
      const xml = await generateSitemapXml({ base, paths });
      this.emitFile({
        type: 'asset',
        fileName: cleanFilename,
        source: xml,
      });

      if (!skipgzip) {
        this.emitFile({
          type: 'asset',
          fileName: `${cleanFilename}.gz`,
          source: gzipSync(Buffer.from(xml, 'utf-8')),
        });
      }
    },
  };
}

export default sitemapPlugin;
