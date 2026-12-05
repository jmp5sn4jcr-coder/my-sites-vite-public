// Конфигурация Vite-сборки сайта sibtehmash
export default async function siteConfig({ siteData }) {
  return {
    entries: {
      index: './src/pages/index.js',
    },
    pages: [
      {
        filename: 'index.html',
        template: './src/index.html',
        title: 'СИБТЕХМАШ — станки и прессы для строительных материалов',
        chunks: ['index'],
        templateParameters: {
          siteData,
        },
        // Сохраняем пробелы вокруг <br class="hero__break">, т.к. на mobile он скрыт через display: none
        minify: {
          collapseWhitespace: true,
          conservativeCollapse: true,
          keepClosingSlash: true,
          removeComments: true,
          removeRedundantAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          useShortDoctype: true,
        },
      },
    ],
    vite: {
      server: {
        port: 8082,
        open: true,
      },
    },
  };
}
