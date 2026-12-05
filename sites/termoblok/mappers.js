// Мапперы данных API, уникальные для termoblok (общие — в shared/build/mappers.js)

export function articleDateMapper(newsArr) {
    return newsArr
        .map((item) => {
          const date = new Date(item.date);
          const month = date.getMonth() + 1;
          return {
            ...item,
            type: typeof item.tags === "string" ? JSON.parse(item.tags) : item.tags,
            formattedDate: item.date ? `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}` : ''
          }
        })
}


export function priceItemsMapper(items) {
    return items.map(pto => ({
        ...pto,
        //grSredaParameters: JSON.parse(pto.grSredaParameters),
        //nagrSredaParameters: JSON.parse(pto.nagrSredaParameters),
        //grSredaConnection: JSON.parse(pto.grSredaConnection),
        //nagrSredaConnection: JSON.parse(pto.nagrSredaConnection),
    }))
};
