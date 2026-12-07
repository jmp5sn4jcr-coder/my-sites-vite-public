import { parseMaybeJson } from "../../../../../shared/js/utils/utils-hexie";

export function getItemByUniqueId(id , arrayOfObjects) {
  return arrayOfObjects.filter(v => v.id===id)[0];
}

/* Фильтры статей в блоге */
export function blogCardsMapper(blogcardsArr) {
  return blogcardsArr.map(item => ({
      ...item,
      tags:  parseMaybeJson(item.tags),
      asideImages: parseMaybeJson(item.asideImages)
  }))
}



