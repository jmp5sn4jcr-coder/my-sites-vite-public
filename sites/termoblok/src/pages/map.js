import './map.css'

import { groupNameByIdToArr } from '../js/utils/utils';
import { mapPopupConfig, partnerButtonCardConfig } from '../js/configs/cards-configs.js';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';
import { tmDataServiceCreate } from '../js/services/tmDataService';

// const popupParners = new PopupWithDynamicObj(mapPopupConfig, mapPopupConfig.popupSelector,{ openedClass: 'map__popup_opened' });
// popupParners.setEventListeners({overlay: false, esc: false, bodyfix: false});
// popupParners.open(mapPopupConfig.dataobj_test);

const dataService = tmDataServiceCreate();

const mapSection = document.querySelector('.map');

const  { section: partnerList, popup: popupParners } = createSectionWithPopup({
  popupConfig: mapPopupConfig, // добавили новый пакетик аддитиональ
  cardConfig: partnerButtonCardConfig,
  sectionSelector: '.map__list',
  type: 'base',
  handleItemClick: (card, el)=> { // дополнительные действия при клике на карточку
    if (popupParners._isOpened) {
      popupParners._temporaryCloseHandler();
      popupParners.setTemporaryHandleClose(null);
    }
    popupParners.setTemporaryHandleClose(()=> {
      el.classList.remove('map__list-item_active');
    })
    el.classList.add('map__list-item_active');
  }
});

async function getInitialPartners() {
  mapSection.classList.add('section-loading');
  const partners = await dataService.getPartners();
  const initialPartners = partners.reduce(groupNameByIdToArr, []);
  initialPartners.sort((a, b) => a.name.localeCompare(b.name));
  partnerList.setItems(initialPartners);
  partnerList.renderItems();
  mapSection.classList.remove('section-loading')
}

mapSection && getInitialPartners();