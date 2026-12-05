#!/usr/bin/env node
// Запуск: node scripts/site.mjs <dev|build|preview> <site|all> [--no-open] [--port N] [--host]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG_FILE = path.join(ROOT, 'vite.config.js');
const sitesConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'shared/config/sites-config.json'), 'utf8'));

const args = process.argv.slice(2);
const [command, site] = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--port');
const flag = (name) => args.includes(`--${name}`);
// --port 8082 или --port=8082
const portRaw = args.find((a) => a.startsWith('--port='))?.slice(7) ?? (args.includes('--port') ? args[args.indexOf('--port') + 1] : undefined);
const portArg = portRaw === undefined ? undefined : Number(portRaw);

// Сайты, у которых уже есть Vite-конфиг
const viteSites = Object.keys(sitesConfig).filter((s) => fs.existsSync(path.join(ROOT, 'sites', s, `vite.${s}.config.js`)));

function usage(msg) {
  if (msg) console.error(`❌ ${msg}`);
  console.error(`Использование: node scripts/site.mjs <dev|build|preview> <site|all> [--no-open] [--port N] [--host]`);
  console.error(`Сайты в sites-config.json: ${Object.keys(sitesConfig).join(', ')}`);
  console.error(`С Vite-конфигом: ${viteSites.join(', ') || '—'}`);
  process.exit(1);
}

if (!['dev', 'build', 'preview'].includes(command)) usage(`неизвестная команда "${command ?? ''}"`);
if (!site) usage('не указан сайт');

if (site === 'all') {
  if (command !== 'build') usage('"all" поддерживается только для build');
  // каждый сайт — отдельный процесс (чистое состояние, свой fetch данных)
  for (const s of viteSites) {
    console.log(`\n▶ build ${s}`);
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), 'build', s], { stdio: 'inherit' });
    if (r.status !== 0) process.exit(r.status ?? 1);
  }
  process.exit(0);
}

if (portArg !== undefined && !(Number.isInteger(portArg) && portArg > 0 && portArg < 65536)) usage(`некорректный порт "${portRaw}"`);
if (!sitesConfig[site]) usage(`сайт "${site}" не найден в shared/config/sites-config.json`);

process.env.SITE = site;
if (flag('no-open')) process.env.NO_OPEN = '1';

const vite = await import('vite');
const inline = { configFile: CONFIG_FILE };
if (command !== 'build') {
  const server = {};
  if (portArg) server.port = portArg;
  if (flag('host')) server.host = true;
  if (flag('no-open')) server.open = false;
  inline[command === 'dev' ? 'server' : 'preview'] = server;
}

try {
  if (command === 'build') {
    process.env.NODE_ENV ??= 'production';
    await vite.build({ ...inline, mode: 'production' });
  } else if (command === 'dev') {
    const server = await vite.createServer({ ...inline, mode: 'development' });
    await server.listen();
    server.printUrls();
    server.bindCLIShortcuts({ print: true });
  } else {
    const server = await vite.preview(inline);
    server.printUrls();
    server.bindCLIShortcuts({ print: true });
  }
} catch (e) {
  console.error(e?.stack || e);
  process.exit(1);
}
