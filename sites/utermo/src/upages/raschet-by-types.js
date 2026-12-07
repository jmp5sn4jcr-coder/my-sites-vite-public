import {createSectionWithPopup}  from "../../../../shared/js/pages/section-factory.js";

import { configCardRecommendation } from "../js/utils/dyn-configs.js";

const loc = window.location.pathname.split('/')[3];
console.log(loc);

const allRaschets = JSON.parse(document.getElementById('jsraschets').textContent);

const raschetsForPage = allRaschets.filter(function(raschet) {
  return raschet.typeId === loc;
});

Array.from(document.querySelectorAll('.listchoices__link')).forEach((item) => {
  if (item.href.split('/')[ item.href.split('/').length - 2] === loc) {
    item.closest('.listchoices__list-item').classList.add('listchoices__list-item_active');
  }
})

const { section } = createSectionWithPopup({
  cardConfig: configCardRecommendation,
  initialData: raschetsForPage,
  sectionSelector: '.recomendations__list',
  dataTransformCallback: (item) => ({
    name: `Теплообменник пластинчатый разборный ${item.name.split(':')[1].toUpperCase()}`,
    link: `/plastinchatye-teploobmenniki/raschets/${item.path}.html`,
    desc: `${item.name} ${item.sreda1} ${item.sreda2}`,
  })
});

section.renderItems();