// Разметка блоков: прямые дочерние теги <main> получают data-block-id, data-site, data-template, data-mcp.
// node scripts/block-ids.mjs <configId>           — показать, что будет размечено
// node scripts/block-ids.mjs <configId> --write   — записать в шаблоны
// node scripts/block-ids.mjs <configId> --get     — вывести уже проставленные значения (JSON)
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const CONFIGS = {
  termoblok: { site: 'termoblok', templates: ['index.html'] },
};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv.slice(2).find((a) => !a.startsWith('--'));
const write = process.argv.includes('--write');
const get = process.argv.includes('--get');
const config = CONFIGS[id];
if (!config) throw new Error(`Нет конфига "${id}". Доступные: ${Object.keys(CONFIGS).join(', ')}`);

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;

// прямые дочерние теги <main>: [{ index, name, attrs, line }]
function mainChildren(html) {
  // <% %> и комментарии закрываем пробелами той же длины, чтобы позиции совпадали
  const masked = html.replace(/<%[\s\S]*?%>|<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  const res = [];
  let depth = -1; // -1: вне <main>, 0: прямо внутри <main>
  for (const m of masked.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const [tag, close, name, attrs] = m;
    if (depth < 0) { if (!close && name.toLowerCase() === 'main') depth = 0; continue; }
    if (close) { if (--depth < 0) break; continue; }
    if (depth === 0) {
      res.push({ index: m.index, name, attrs: html.slice(m.index, m.index + tag.length), line: masked.slice(0, m.index).split('\n').length });
    }
    if (!VOID.test(name) && !attrs.trimEnd().endsWith('/')) depth++;
  }
  return res;
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? null;
const found = [];

for (const template of config.templates) {
  const file = path.join(ROOT, 'sites', config.site, 'src', template);
  let html = fs.readFileSync(file, 'utf8');
  const blocks = mainChildren(html);

  if (get) {
    blocks.forEach((b, i) => {
      if (attr(b.attrs, 'data-block-id') === null) return;
      found.push({
        id: attr(b.attrs, 'data-block-id'),
        id_sort: i + 1,
        site: attr(b.attrs, 'data-site'),
        template: attr(b.attrs, 'data-template'),
        mcp: attr(b.attrs, 'data-mcp'),
        tag: b.name,
        line: b.line,
      });
    });
    continue;
  }

  const todo = blocks.filter((b) => attr(b.attrs, 'data-block-id') === null);
  for (const b of todo.reverse()) {
    const pos = b.index + 1 + b.name.length;
    const text = ` data-block-id="${randomUUID()}" data-site="${config.site}" data-template="${template}" data-mcp=""`;
    html = html.slice(0, pos) + text + html.slice(pos);
  }
  for (const b of todo.reverse()) console.log(`${config.site}/${template}:${b.line}  <${b.name}>`);
  if (write && todo.length) fs.writeFileSync(file, html);
  console.log(`${config.site}/${template}: ${write ? 'размечено' : 'будет размечено'} блоков — ${todo.length}`);
}

if (get) console.log(JSON.stringify(found, null, 2));
else if (!write) console.log('пробный прогон, для записи добавьте --write');
