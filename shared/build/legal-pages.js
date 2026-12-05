// Генератор дескрипторов обязательных страниц: согласие, политика конфиденциальности, 404
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedTemplatesDir = path.resolve(__dirname, '../templates');

/**
 * Возвращает массив из 3 дескрипторов страниц (sonsent, privacy-policy, 404),
 * заменяя прежний sonsentPluginsGen на основе TemplateInTemplatePlugin.
 */
export function legalPages({
  siteData,
  templateParameters,
  templateInTemplateParams,
  chunks,
  srcCustomPath,
}) {
  const baseTemplate = `./${srcCustomPath || 'src'}/unif-template.html`;

  return [
    {
      template: baseTemplate,
      templateInTemplate: path.join(sharedTemplatesDir, 'sonsent.html'),
      templateInTemplateParams: {
        __: siteData,
      },
      templateParameters,
      title: 'Соглашение об обработке персональных данных',
      filename: 'sonsent/index.html',
      chunks,
    },
    {
      template: baseTemplate,
      templateInTemplate: path.join(sharedTemplatesDir, 'policy-confidencial.html'),
      templateInTemplateParams: {
        __: siteData,
      },
      templateParameters,
      title: 'Политика в отношении обработки персональных данных',
      filename: 'privacy-policy/index.html',
      chunks,
    },
    {
      template: baseTemplate,
      templateInTemplate: path.join(sharedTemplatesDir, '404.html'),
      templateInTemplateParams: {
        __: siteData,
        ...templateInTemplateParams,
      },
      templateParameters,
      title: 'Такой страницы нет',
      filename: '404.html',
      chunks,
    },
  ];
}
