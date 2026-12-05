// node fix-bg-opacity.mjs <dir> [--write]
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
const write = process.argv.includes('--write');
if (!dir) { console.error('usage: node fix-bg-opacity.mjs <dir> [--write]'); process.exit(1); }

const EXT = /\.(html|ejs|css|js|mjs)$/;
const SKIP = /^(node_modules|dist|\.git|public)$/;
const TOKEN = /(?<![\w\-:\/\[])((?:[\w\-\[\]=&>~+*.()]+:)*)bg-opacity-(\d+|\[[^\]\s]+\])(?![\w\-\/])/g;
const NOT_COLOR = /^(opacity|cover|contain|auto|fixed|local|scroll|center|top|bottom|left|right|repeat|no-repeat|none|clip|origin|blend|gradient|linear|radial|conic|size|position)(-|$)|^\[(url|image|length|size|position)[(:]/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function findColor(line, variants, allowAlpha = false) {
  const tail = allowAlpha ? '(?:\\/(?:\\d+|\\[[^\\]\\s]+\\]))?(?![\\w\\-\\/\\[])' : '(?![\\w\\-\\/\\[])';
  const re = new RegExp(`(?<![\\w\\-:\\/\\[])${esc(variants)}bg-((?:\\[[^\\]\\s]+\\]|[\\w\\-.]+))${tail}`, 'g');
  for (const m of line.matchAll(re)) if (!NOT_COLOR.test(m[1])) return { index: m.index, text: m[0], color: m[1] };
  return null;
}

function fixLine(line, report) {
  for (let guard = 0; guard < 20; guard++) {
    TOKEN.lastIndex = 0;
    const all = [...line.matchAll(TOKEN)].filter((m) => !report.skipped.has(m[0]));
    if (!all.length) break;
    const m = all[0];
    const [token, variants, value] = m;
    const own = findColor(line, variants);
    if (own) {
      const withAlpha = `${own.text}/${value}`;
      // сначала правим тот токен, что правее, чтобы индексы не съехали
      // токен bg-opacity-* убираем вместе с одним соседним пробелом
      let from = m.index, len = token.length;
      if (line[from - 1] === ' ') { from--; len++; } else if (line[from + len] === ' ') len++;
      const edits = [[own.index, own.text.length, withAlpha], [from, len, '']].sort((a, b) => b[0] - a[0]);
      for (const [i, len, rep] of edits) line = line.slice(0, i) + rep + line.slice(i + len);
      continue;
    }
    const base = variants ? findColor(line, '', true) : null;
    if (base) {
      const color = base.color.replace(/\/.*$/, '');
      line = line.slice(0, m.index) + `${variants}bg-${color}/${value}` + line.slice(m.index + token.length);
      continue;
    }
    report.skipped.add(token);
    report.manual.push(token);
  }
  return line;
}

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (SKIP.test(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out); else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

let changed = 0, manual = 0;
for (const file of walk(dir)) {
  const src = fs.readFileSync(file, 'utf8');
  if (!src.includes('bg-opacity-')) continue;
  const lines = src.split('\n');
  const res = lines.map((line, i) => {
    if (!line.includes('bg-opacity-')) return line;
    const report = { skipped: new Set(), manual: [] };
    const next = fixLine(line, report);
    if (next !== line) { changed++; console.log(`${file}:${i + 1}\n  - ${line.trim()}\n  + ${next.trim()}`); }
    for (const t of report.manual) { manual++; console.log(`${file}:${i + 1}  ВРУЧНУЮ: ${t} (нет цвета фона в этой строке)`); }
    return next;
  });
  if (write) fs.writeFileSync(file, res.join('\n'));
}
console.log(`\nстрок изменено: ${changed}, вручную: ${manual}${write ? '' : '  (пробный прогон, для записи добавьте --write)'}`);
