import { parseMaybeJsonOffline as parseMaybeJson } from "../../shared/build/mappers.js";



function articleDateMapper(newsArr) {
    return newsArr.map((item) => {
      const date = new Date(item.date);
      const month = date.getMonth() + 1;
      return {
        ...item,
        formattedDate: `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`
      }
    })
  }
  
function blogCardsMapper(blogcardsArr) {
  return blogcardsArr.map(item => ({
      ...item,
      tags:  parseMaybeJson(item.tags),
      asideImages: parseMaybeJson(item.asideImages)
  }))
}

function tisMapper(tisArr) {
  return tisArr.map(item => ({
      ...item,
      du:  parseMaybeJson(item.du),
  }))
}


export {
    articleDateMapper,
    blogCardsMapper,
    tisMapper,
};