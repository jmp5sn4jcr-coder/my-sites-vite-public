import './info-razdel.css';

//Функция фильтрации по тегам
//import {articlesMapper,} from '../js/utils/utils.js';

import { configCardBlog } from '../js/utils/dyn-configs';
import { uDataServiceCreate } from '../js/services/uDataService.js';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';

const { getBlogCards } = uDataServiceCreate();

let initialArticles;

function addStyles(element, dynamicRenderer, item) {
  const  cardSize = item.size_card_in_feed;
  const isColorInverse = item.isColorInverse;

  if (isColorInverse) {
    element.classList.add(`blog-grid__list-item_white`);
    dynamicRenderer._elementsMap.get("_titleElem").element.classList.add('blog-grid__title_black');
  }

  if (cardSize === 'small') {
    element.classList.add('blog-grid__list-item_m');
    dynamicRenderer._elementsMap.get("_titleElem").element.classList.add('blog-grid__title_m');
  }
  if (cardSize === 'medium') {
    element.classList.add('blog-grid__list-item_l');
    dynamicRenderer._elementsMap.get("_titleElem").element.classList.add('blog-grid__title_l');
  }
  if (cardSize === 'big') {
    element.classList.add('blog-grid__list-item_xl');
    dynamicRenderer._elementsMap.get("_titleElem").element.classList.add('blog-grid__title_xl');
    //titleElem.classList.add('blog-grid__title_xl');
  }
}

const  { section: blogSection } = createSectionWithPopup({
  cardConfig: configCardBlog,
  addStylesFunc: addStyles,
  sectionSelector: '.blog-grid__list',
  type: 'base',
  dataTransformCallback: (item) => ({
    ...item,
    isStaticPage: `/${item.isStaticPage}`,
  })
});

async function loadCardsAndRender() {
  const initialArticles = await getBlogCards();
  blogSection.clear(); // для 'base' секции надо очищать секцию
  blogSection.setItems(initialArticles);
  blogSection.renderItems();
}

loadCardsAndRender();

const formFilter = document.forms.filterForm;
formFilter.addEventListener("change", () => {
  const checkedFromForm = Array.from(formFilter.elements.filterbox).filter((item)=>{
    return item.checked;
  }).map((item)=> {
    return item.value;
  });
  console.log(checkedFromForm);
  if (checkedFromForm.length > 0) {
    const filtered = initialArticles.filter((i)=> {
      // если пользователь выбрал "полезную информацию"
      if (checkedFromForm[0]=== 'article') {
        return i.tags.includes('info')
      } else {
        return !i.tags.includes('info')
      }
    });
    console.log(filtered);
    blogSection.renderFiltered(filtered);
  } else {
    blogSection.renderFiltered(initialArticles);
  };
});
