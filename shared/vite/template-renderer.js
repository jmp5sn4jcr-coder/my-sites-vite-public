// Рендер шаблонов через lodash.template. Своё здесь только include() для партиалов.
import fs from 'node:fs';
import path from 'node:path';
import _ from 'lodash';

// Только <%= %>: отключает ${...}-интерполяцию lodash, чтобы инлайн-JS в шаблонах не ломался
const INTERPOLATE = /<%=([\s\S]+?)%>/g;

export function createTemplateRenderer({ alias = {} } = {}) {
  const cache = new Map(); // абсолютный путь -> скомпилированный шаблон

  function resolve(request, fromFile) {
    for (const [key, target] of Object.entries(alias)) {
      if (request === key || request.startsWith(key + '/')) return path.join(target, request.slice(key.length));
    }
    return path.resolve(path.dirname(fromFile), request);
  }

  function compile(file) {
    let fn = cache.get(file);
    if (!fn) {
      const include = (request, data = {}) => renderFile(resolve(request, file), data);
      fn = _.template(fs.readFileSync(file, 'utf8'), { interpolate: INTERPOLATE, imports: { include } });
      cache.set(file, fn);
    }
    return fn;
  }

  function renderFile(file, data = {}) {
    try {
      return compile(file)(data);
    } catch (e) {
      if (!e.templateFile) {
        e.templateFile = file;
        e.message = `[pages] ${path.relative(process.cwd(), file)}: ${e.message}`;
      }
      throw e;
    }
  }

  function renderPage(page) {
    const params = page.templateParameters || {};
    const data = { ...params, page };
    if (page.templateInTemplate) {
      data.content = renderFile(page.templateInTemplate, { ...page.templateInTemplateParams, ...params });
    }
    return renderFile(page.template, data);
  }

  return { renderPage, clearCache: () => cache.clear(), files: () => [...cache.keys()] };
}
