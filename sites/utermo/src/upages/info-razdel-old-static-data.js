
import './info-razdel.css';


import {
  initialArticles,
} from '../js/utils/articles.js';

import {articlesMapper} from '../js/utils/utils.js';

import BlogCard from '../js/ucomponents/BlogCard.js';
import SectionPaginatorHybrid from '../js/ucomponents/SectionPaginatorHybrid';

const moreButton = document.querySelector('.blog-grid__more-button');

const blogSection = new SectionPaginatorHybrid(
  {
    data: initialArticles,
    renderer: (item) => {
      const card = new BlogCard({
        cardSize: item.size,
        isColorInverse: item.isColorInverse,
        path: item.linkPath,
        name: item.heading,
        description: item.description,

        //базовые
        cardSelector: '.blog-grid__list-item',
        cardTemplateSelector: '#blog-card',
        animateClass: '',
      });

      const cardElement = card.generateCard();
      blogSection.appendItem(cardElement);
    }
  },
  '.blog-grid__list', //контейнер
  moreButton,         //"показать еще"
);

blogSection.renderItems();

const formFilter = document.forms.filterForm;


formFilter.addEventListener("change", () => {
  const checkedFromForm = Array.from(formFilter.elements.filterbox).filter((item)=>{
    return item.checked;
  }).map((item)=> {
    return item.value;
  });
  console.log(checkedFromForm);
  if (checkedFromForm.length > 0) {
    blogSection.renderFiltered(articlesMapper(checkedFromForm, initialArticles));
  } else {
    blogSection.renderFiltered(initialArticles);
  };
});