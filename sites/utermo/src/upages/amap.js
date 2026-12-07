
const activeRegions = [
  '91', //крым
  '20', //чеченская респ
  '16', //татарстан
  '93', //краснодар
  '01', //адыгея
  '56', //оренбург
  '26', //ставрополь
  '87', //чукотка, анадырь
  '14', //саха якутия
  '25', //приморский край

  '15', //Северная Осетия-Алания
  '24', //Красноярский край
  '61', //Ростовская область
  '69', //Тверская область
  '13', //Республика Мордовия
  '63', //Самарская область
  '59', //Пермский край
  '50', //Московская область
  '66', //Свердловская область
  '70', //Томская область
  '07', //Кабардино-Балкария
  '34', //Волгоградская область
  '32', //Брянская область
  '64', //Саратовская область
];

/*
  Кабардино-Балкария (07)
  Волгоградская область (34)
  Брянская область (32)
  Саратовская область (64)
*/

const mapEl = document.querySelector('.map-svg');


const activeRegionsSvg = Array.from(mapEl.querySelectorAll('path')).filter(function(item) {
  return activeRegions.includes(item.dataset.region);
});

function filterArticlesByRegion (regionNumber) {
  return initialArticles.filter(function (item) {
    return item.images.regionNumber === regionNumber;
  })
}

