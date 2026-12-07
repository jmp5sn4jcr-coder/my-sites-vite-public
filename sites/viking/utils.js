const parseMaybeJson = (v) => {
  if (v == null) return null;
  if (typeof v !== 'string') return v; // уже массив/объект
  try {
    return JSON.parse(v);
  } catch {
    return v; // если это просто строка, не JSON
  }
};

function categoriesMapper(cats) {
    console.log(cats);
    return cats.filter(i => i.isPublished === true)
      .map(c => ({
        ...c, 
        sizesArr: parseMaybeJson(c.sizesArr),
        staffArr: parseMaybeJson(c.staffArr),
        tags_mainpage: parseMaybeJson(c.tags_mainpage),
      }));
  }
  
  function reviewsMapper(cats) {
    return cats.map(c => ({
      ...c,
      collections: parseMaybeJson(c.collections)
    }))
  }

  function drawingsMapperAndReducer(draws) {
    return draws.map(d=>d).reduce((res, i)=> ({...res, [i.id]: i}), {})
  }
   
  function productsMapper(prods) {
    return prods.filter(i => i.isPublished === true).map(c => ({
      ...c, 
      drawingsGalleryIds: parseMaybeJson(c.drawingsGalleryIds),
      product_steel: parseMaybeJson(c.product_steel)
    }));
  }
  
  function objectsMapper(objs) {
    return objs.map(i=> ({
      ...i,
      tags_list_json: parseMaybeJson(i.tags_list_json)
    }))
  }
  
  function uslugiMapper(ulist) {
    return ulist.map(i=> ({
      ...i,
      images: parseMaybeJson(i.images)
    }))
  }

 function vikGalleryMapper(galleryArr) {
  return galleryArr.map(item => ({
      ...item,
      tags: parseMaybeJson(item.tags),
      fileName: `https://www.rezervuar22.ru/api-images/gallery/${item.fileName}`,
      consumersIds: parseMaybeJson(item.consumersIds)
  }))
}
  
  function generateProductDesc(categoryInfo, productData) {
    switch (productData.categoryTextId) {
      case 'gorizontalnye-rezervuary-rgs': {
        return `
          ${productData.h1_sm} — ${productData.acronym_exp}, надёжное решение для хранения различных жидкостей. Изготовлен из
          высококачественной стали, что обеспечивает долговечность и устойчивость к коррозии. 
          Металлический резервуар (ёмкость) ${productData.sizeUtf} м³ для хранения таких сред как: ${categoryInfo.staffArr.slice(0, -1).map(i=> ` ${i}`.toLowerCase())}. 
          Изготавливается из стали марок ${productData.product_steel.map(i=> ` ${i}`)}. С толщиной стенки ${productData.thinAll} мм.
        `
      }
      case 'gorizontalnye-rezervuary-rgsd': {
        return `
          ${productData.h1_sm} — это надёжное решение для хранения различных жидкостей. Изготовлен из
          высококачественной стали, что обеспечивает долговечность и устойчивость к коррозии. 
          Металлический резервуар (ёмкость) ${productData.sizeUtf} м³ для хранения таких сред как: ${categoryInfo.staffArr.slice(0, -1).map(i=> ` ${i}`.toLowerCase())}. 
          Изготавливается из стали марок ${productData.product_steel.map(i=> ` ${i}`)}. С толщиной стенки ${productData.thinAll} мм.
        `
      }
      case 'gorizontalnye-rezervuary-rgsp': {
        return `
          ${productData.h1_sm} — это надёжное решение для хранения различных жидкостей. Изготовлен из
          высококачественной стали, что обеспечивает долговечность и устойчивость к коррозии. 
          Металлический резервуар (ёмкость) ${productData.sizeUtf} м³ для хранения таких сред как: ${categoryInfo.staffArr.slice(0, -1).map(i=> ` ${i}`.toLowerCase())}. 
          Изготавливается из стали марок ${productData.product_steel.map(i=> ` ${i}`)}. С толщиной стенки ${productData.thinAll} мм.    
        `
      }
      case 'vertikalnye-rezervuary': {
        return `
          ${productData.h1_sm} — это надёжное решение для хранения различных жидкостей. Изготовлен из
          высококачественной стали, что обеспечивает долговечность и устойчивость к коррозии. 
          Металлический вертикальный резервуар (ёмкость) ${productData.sizeUtf} м³ для хранения таких сред как: ${categoryInfo.staffArr.slice(0, -1).map(i=> ` ${i}`.toLowerCase())}. 
          Изготавливается из стали марок ${productData.product_steel.map(i=> ` ${i}`)}. С толщиной стенки ${productData.thinAll} мм.
        `
      }
      case 'silosy': {
        return `
          ${productData.h1_sm} — это вертикальный резервуар для хранения сыпучих рабочих сред, 
          таких как: ${categoryInfo.staffArr.slice(0, -1).map(i=> ` ${i}`.toLowerCase())}. 
          Изготавливается из стали марок ${productData.product_steel.map(i=> ` ${i}`)}. 
          С толщиной стенки ${productData.thinAll} мм.
        `
      }
      default: {
        return `
          Ёмкость стальная объемом  ${productData.sizeUtf} м³.
        `
      }
    }
  }

  module.exports = {
    categoriesMapper,
    reviewsMapper,
    drawingsMapperAndReducer,
    productsMapper,
    objectsMapper,
    uslugiMapper,
    generateProductDesc,
    vikGalleryMapper
  }