// Статические (не из API) данные сайта, доступные генераторам страниц
import { rawData, razbegPoMoshnosti } from './raschets.js';
import { btpexamples } from './btpexamples.js';
import { tis, foodtis } from './tis.js';
import { specPages, specPagesTypes } from './specPages.js';
import { cycleData, blogThemesDict } from './consts.js';

export const static_params = {
    btpexamples,
    tis,
    foodtis,
    specPages,
    specPagesTypes,
    cycleData,
    blogThemesDict,
    rawData,
    razbegPoMoshnosti
};
