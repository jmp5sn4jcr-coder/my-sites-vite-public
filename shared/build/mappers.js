// Мапперы данных API и вспомогательные функции для сборки сайтов

/**
 * Пытается распарсить JSON-строку; если это уже объект/массив или обычная строка — возвращает как есть.
 */
export function parseMaybeJsonOffline(v) {
  if (v == null) return null;
  if (typeof v !== 'string') return v;
  try {
    return JSON.parse(v);
  } catch {
    return v;
  }
}

export function reviewsMapper(cats) {
  return cats.map((c) => ({
    ...c,
    collections: parseMaybeJsonOffline(c.collections),
  }));
}

export function articleDateMapper(newsArr) {
  return newsArr.map((item) => {
    const date = new Date(item.date);
    const month = date.getMonth() + 1;
    return {
      ...item,
      formattedDate: `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`,
    };
  });
}

export function newsDateMapper(newsArr) {
  return newsArr.map((item) => {
    const date = new Date(item.date);
    const month = date.getMonth() + 1;
    return {
      ...item,
      formattedDate: item.date
        ? `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`
        : '',
      images: typeof item.images === 'string' ? JSON.parse(item.images) : item.images,
    };
  });
}

export function dictMapper(dictData) {
  return dictData.map((item) => ({
    ...item,
    sequence: parseMaybeJsonOffline(item.sequence),
    dict: parseMaybeJsonOffline(item.dict),
  }));
}

export function galleryMapper(galleryArr) {
  return galleryArr.map((item) => ({
    ...item,
    tags: parseMaybeJsonOffline(item.tags),
    consumersIds: parseMaybeJsonOffline(item.consumersIds),
  }));
}

export function faqsMapper(faqsArr) {
  return faqsArr.map((item) => ({
    ...item,
    tags: parseMaybeJsonOffline(item.tags),
    relevanceIds: parseMaybeJsonOffline(item.relevanceIds),
    consumersIds: parseMaybeJsonOffline(item.consumersIds),
    imagesFromGalleryIds: parseMaybeJsonOffline(item.imagesFromGalleryIds),
  }));
}

export function contactsMapper(contactsArr) {
  return contactsArr.map((item) => ({
    ...item,
    additional_data: item.additional_data,
  }));
}

export function quizStepsMapper(steps) {
  return steps.map((s) => ({
    ...s,
    fields: typeof s.fields === 'string' ? parseMaybeJsonOffline(s.fields) : s.fields,
  }));
}

/**
 * Создаёт элемент для sitemapPlugin.
 */
export function genSitemapObj(fileName, priority, changefreq) {
  return {
    path: `/${fileName}`,
    lastmod: new Date().toString(),
    priority,
    changefreq,
  };
}

/**
 * Форматирует дату в вид D.MM.YYYY.
 */
export function formatDate(date1) {
  const date = new Date(date1);
  const month = date.getMonth() + 1;
  return `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`;
}
