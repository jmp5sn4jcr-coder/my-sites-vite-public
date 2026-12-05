import './blog-section.css';


import { articleCardConfig } from '../js/configs/cards-configs';
import { tmDataServiceCreate } from '../js/services/tmDataService';
import { articlesMapper } from '../../../../shared/js/utils/utils-hexie';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';
import { parseMaybeJson } from '../js/utils/utils';

const dataService = tmDataServiceCreate();

const formFilter = document.forms.filterForm;

let initialCards;

function tagsMapper(carr) {
  return carr.map(i=> ({
    name: i
  }))
}

function checkIncludesInKey(arr, value) { // arr = [{name: 'gkh'}, {name: 'food}]
   return arr.map(i=> i.name).includes(value);
}

const { section: cardsList } = createSectionWithPopup({
  cardConfig: articleCardConfig,
  dataTransformCallback: (item) => ({
    ...item,
    linkPath: `/blog-proizvodstva/${item.staticPage}`
  }),
  sectionSelector: '.cards-js-rendered',
  paginatorConfig: {
    moreButtonClass: 'infocards__more-button',
    moreButtonHiddenClass: 'infocards__more-button_hidden'
  },
  type: 'paginator',
})

async function getInitialNews() {
  const newsCards = await dataService.getBlogCards();
  initialCards = newsCards.map(i=> ({...i, tags: tagsMapper(parseMaybeJson(i.tags))})).filter(i => checkIncludesInKey(i.tags, 'gkh'));
  cardsList.setItems(initialCards);
  cardsList.renderItems();

  formFilter.addEventListener("change", () => {
    const checkedFromForm = Array.from(formFilter.elements.filterbox).filter((item)=>{
      return item.checked;
    }).map((item)=> {
      return item.value;
    });
    console.log(checkedFromForm);
    if (checkedFromForm.length > 0) {
      cardsList.renderFiltered(articlesMapper(checkedFromForm, initialCards));
    } else {
      cardsList.renderFiltered(initialCards);
    };
  });
}

getInitialNews();