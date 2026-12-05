// Vite-плагин для генерации chunk-map.json (порт PageChunkMapper)

/**
 * Собирает карту соответствия страниц, их чанков и реально сгенерированных файлов бандла.
 * @param {Array<{ filename: string, chunks?: string[] }> | (() => Array<{ filename: string, chunks?: string[] }>)} metadata
 * @param {{ filename?: string }} [options]
 */
export function pageChunkMapperPlugin(metadata = [], options = {}) {
  const mapFilename = (options.filename || 'chunk-map.json').replace(/^\/+/, '');
  let base = '/';

  return {
    name: 'page-chunk-mapper',

    configResolved(config) {
      base = config.base || '/';
      if (!base.endsWith('/')) {
        base = `${base}/`;
      }
    },

    generateBundle(_outputOptions, bundle) {
      // Индексируем файлы бандла по имени чанка (JS + связанные CSS)
      const filesByChunkName = new Map();

      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk') continue;
        const name = item.name;
        if (!name) continue;

        if (!filesByChunkName.has(name)) {
          filesByChunkName.set(name, new Set());
        }
        const fileSet = filesByChunkName.get(name);
        fileSet.add(item.fileName);

        const importedCss = item.viteMetadata?.importedCss;
        if (importedCss) {
          for (const cssFile of importedCss) {
            fileSet.add(cssFile);
          }
        }
      }

      const pages = typeof metadata === 'function' ? metadata() : metadata || [];
      const finalPageMap = pages.map((page) => {
        const chunks = page.chunks || [];
        const chunkPaths = [];

        for (const chunkName of chunks) {
          const fileSet = filesByChunkName.get(chunkName);
          if (fileSet && fileSet.size > 0) {
            const files = [...fileSet];
            chunkPaths.push({
              name: chunkName,
              files,
              fullPaths: files.map((file) => `${base}${file}`),
            });
          }
        }

        return {
          filename: page.filename,
          chunks,
          chunkPaths,
        };
      });

      this.emitFile({
        type: 'asset',
        fileName: mapFilename,
        source: JSON.stringify(finalPageMap, null, 2),
      });
    },
  };
}

export default pageChunkMapperPlugin;
