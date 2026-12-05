import { parseMaybeJson } from "./utils-hexie";

function asideMapper(resultSets) {
  return {
    info: resultSets[0][0],
    items: resultSets[1]
  }
}

function articleDateMapper(newsArr) {
    return newsArr.map((item) => {
      const date = new Date(item.date);
      const month = date.getMonth() + 1;
      return {
        ...item,
        formattedDate: `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`,
        
      }
    })
  }

function newsDateMapper(newsArr) {
    return newsArr
        .map((item) => {
          const date = new Date(item.date);
          const month = date.getMonth() + 1;
          return {
            ...item,
            formattedDate: item.date ? `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}` : '',
            images: parseMaybeJson(item.images)
          }
        })
        .sort((a,b) => new Date(b.date) - new Date(a.date));
  }
  
function dictMapper(dictData) {
    return dictData.map(item => ({
        ...item,
        sequence: parseMaybeJson(item.sequence),
        dict: parseMaybeJson(item.dict)
    }))
}

function galleryMapper(galleryArr) {
    return galleryArr.map(item => ({
        ...item,
        tags: parseMaybeJson(item.tags),
        consumersIds: parseMaybeJson(item.consumersIds)
    }))
}

function faqsMapper(faqsArr) {
  return faqsArr.map(item => ({
    ...item,
    tags: parseMaybeJson(item.tags),
    relevanceIds: parseMaybeJson(item.relevanceIds),
    consumersIds: parseMaybeJson(item.consumersIds),
    imagesFromGalleryIds: parseMaybeJson(item.imagesFromGalleryIds)
  }))
}

function contactsMapper(contactsArr) {
    return contactsArr.map(item => ({
      ...item,
      additional_data: item.additional_data
  })) 
  }

function quizStepsMapper(steps) {
    return steps.map(s=> ({
      ...s,
      fields: parseMaybeJson(s.fields)
    }))
  }

  export {
    articleDateMapper,
    newsDateMapper,
    contactsMapper,
    quizStepsMapper,
    dictMapper,
    galleryMapper,
    faqsMapper,
    asideMapper
  }