// Vite-плагин для генерации XML-файлов по lodash-шаблонам (порт XmlGeneratorPlugin)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import _ from 'lodash';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

/**
 * Определяет путь к файлу шаблона (если template указывает на существующий файл).
 */
function resolveTemplateFile(site, template) {
  if (!template) return null;

  if (path.isAbsolute(template) && fs.existsSync(template)) {
    return template;
  }

  if (site) {
    const siteTemplatePath = path.resolve(repoRoot, 'sites', site, 'templates-xml', template);
    if (fs.existsSync(siteTemplatePath)) {
      return siteTemplatePath;
    }
  }

  return null;
}

/**
 * Рендерит XML-строку по заданным параметрам плагина.
 */
export function renderXmlTemplate({ site, template = null, data = {} }) {
  const resolvedData = typeof data === 'function' ? data() : data || {};

  if (template) {
    const templateFilePath = resolveTemplateFile(site, template);
    if (templateFilePath) {
      const raw = fs.readFileSync(templateFilePath, 'utf-8');
      // Удаляем HTML/XML-комментарии из файлового шаблона, как делал XmlGeneratorPlugin
      const withoutComments = raw.replace(/<!--[\s\S]*?-->/g, '');
      return _.template(withoutComments)(resolvedData);
    }

    // Шаблон передан строкой
    return _.template(template)(resolvedData);
  }

  // Простой вариант без шаблона
  return `<?xml version="1.0" encoding="UTF-8"?>
        <root>
        <title>${resolvedData.title || 'Default'}</title>
        ${(resolvedData.items || []).map((item) => `<item>${item}</item>`).join('\n')}
        </root>`;
}

/**
 * Vite-плагин генерации XML:
 * - в build эмитит файл через emitFile;
 * - в dev отдаёт /<filename> через middleware и отслеживает изменения шаблона.
 */
export function xmlGeneratorPlugin(options = {}) {
  const {
    site,
    filename = 'output.xml',
    template = null,
    data = {},
  } = options;

  const cleanFilename = filename.replace(/^\/+/, '');
  const servePath = `/${cleanFilename}`;

  return {
    name: `xml-generator:${cleanFilename}`,

    configureServer(server) {
      const templateFilePath = resolveTemplateFile(site, template);
      if (templateFilePath) {
        server.watcher.add(templateFilePath);
        const onTemplateChange = (changedPath) => {
          if (path.resolve(changedPath) === path.resolve(templateFilePath)) {
            server.ws.send({ type: 'full-reload' });
          }
        };
        server.watcher.on('change', onTemplateChange);
      }

      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname !== servePath) {
          next();
          return;
        }

        try {
          const xmlContent = renderXmlTemplate({ site, template, data });
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(xmlContent);
        } catch (err) {
          next(err);
        }
      });
    },

    generateBundle() {
      const xmlContent = renderXmlTemplate({ site, template, data });
      this.emitFile({
        type: 'asset',
        fileName: cleanFilename,
        source: xmlContent,
      });
    },
  };
}

export default xmlGeneratorPlugin;
