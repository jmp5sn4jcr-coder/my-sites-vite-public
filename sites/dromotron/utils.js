const { parseMaybeJsonOffline } = require("../../utils-hexie");

function parseImageFiles(images) {
    const regex = /^plast-(?<category>ti\d+(?:\.\d+)?)-(?<holes>\d{4})-(?<pattern>[A-Z])\.png$/i;
  
    return images.map(filename => {
      const match = filename.match(regex);
      
      if (!match) {
        return null;
      }
  
      return {
        filename,
        pattern: match.groups.pattern,
        holes: match.groups.holes,
        // Дополнительно можно извлечь категорию, если нужно:
        // category: match.groups.category // например, "ti18"
      };
    }).filter(Boolean);
}

function plateSubcategoriesMapper(plates) {
    return plates.map(c=> ({
        ...c,
        images: parseImageFiles(c.images), // parseMaybeJsonOffline отрабатывает images в первоначальной проходке после забора с сервера
        pattern_array: parseMaybeJsonOffline(c.pattern_array),
        thinkness_array: parseMaybeJsonOffline(c.thinkness_array),
        steel_mark_array: parseMaybeJsonOffline(c.steel_mark_array),
    }))
}

function imagesFieldMapper(cats) {
  return cats.map(c => ({...c, images: parseMaybeJsonOffline(c.images)}));
}

function refsMapper(items) {
  return items.map(i => ({
    ...i, 
    tags: parseMaybeJsonOffline(i.tags),
  }))
}

function ptoFoodItemMapper(cards) {
  return cards.map(c=> ({
    ...c,
    poster: `${c.n_sect}sect13.png` //-----------------------------------------КОСТЫЛЬ!!!!!!!!!-----------------------------------------------
  }))
}

function temporaryUplotsMapper(uplots) {
  return uplots.map(u=> ({
    ...u,
    linkPath: null
  }))
}


module.exports ={
    parseImageFiles,
    plateSubcategoriesMapper,
    imagesFieldMapper,
    refsMapper,
    ptoFoodItemMapper,
    temporaryUplotsMapper
}