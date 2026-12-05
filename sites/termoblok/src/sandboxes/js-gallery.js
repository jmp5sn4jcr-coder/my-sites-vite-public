import '@shared/blocks/card-fancy/card-fancy.css'

import PopupWithDynamicObj from "../../../../shared/js/components/PopupWithDynamicObj";

import { tmDataServiceCreate } from "../js/services/tmDataService";
import { configPopupFancy, fancyCardConfig } from "./js-gallery-comfigs";

import Section from "../../../../shared/js/components/Section";
import { createCardWithDynObj } from "../../../../shared/js/pages/card-factory";
import DynamicRenderer from "../../../../shared/js/components/DynamicRenderer";


const dataService = tmDataServiceCreate();


const popupFancy = new PopupWithDynamicObj(configPopupFancy, configPopupFancy.popupSelector, {});
popupFancy.setEventListeners();


function setSectionCardActiveById(id, sectionContainer) {
  const cards = sectionContainer.querySelectorAll('.card-fancy');
  cards.forEach(card => {
    card.classList.remove('fancy-card-active');
  });
  const targetCard = sectionContainer.querySelector(`.card-fancy[data-id="${id}"]`);
  if (targetCard) {
      targetCard.classList.add('fancy-card-active');
  }
}

const  fancyList  = new Section({
  data: null,
  renderer: (cardData) => {
    const card = createCardWithDynObj({
        config: fancyCardConfig,  // ← весь конфиг одним объектом
        cardObj: cardData,
        handleCardClick: (card) => {
          popupFancy.renderData(card);
          setSectionCardActiveById(card.id, fancyList._container);
          console.log(card.id, fancyList._container);
        },
    });
    fancyList.appendItem(card);
  }
}, '.popup-fancy-section');


let galleriesItems = [];

async function getGall() {
  galleriesItems = await dataService.getGallery();
}

getGall();

function popupOpenWithId(id) {

  if (galleriesItems.length) {
    const card = galleriesItems.find(i => String(i.id) === String(id));

    fancyList.setItems(galleriesItems);
    fancyList.renderItems();

    popupFancy.openWithoutRender();
    setSectionCardActiveById(card.id, fancyList._container);
    popupFancy.renderData(card);
  }
}


const staticItems = document.querySelectorAll('.fan-static-item');

Array.from(staticItems).map((s)=> {
  s.addEventListener('click', (evt)=> {
    const item = evt.target.closest('.fan-static-item');
    if (item) {
      const id = item.dataset.galleryId;
      if (id) {
          popupOpenWithId(id);
      }
    }
  })
});

const testButton = document.querySelector('.fancy-test-button');
testButton.addEventListener('click', () => {
  popupOpenWithId(27)
})

