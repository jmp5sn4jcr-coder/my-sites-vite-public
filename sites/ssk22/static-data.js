// Статические (не из API) данные сайта, доступные генераторам страниц
import { techNames, featuresForCats } from './constants.js';
import { categories, categoriesPageOpory, categoriesPageMain } from './categories.js';

export const static_params = {
  techNames,
  featuresForCats,
  staticCategories: categories,
  categoriesPageOpory,
  categoriesPageMain
};
