import './tw.css';
import './lpbtp.css';
import { gsap } from "gsap/all";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);


import { popupImage } from './popup-image';

import { schemesDg } from '../js/utils/constants.js';
import { uDataServiceCreate } from '../js/services/uDataService.js';
import { getItemByUniqueId } from '../js/utils/utils.js';

import { configCardOblast, configDgPopup, configPopupPTOObject } from '../js/utils/dyn-configs';
import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj.js';
import {createSectionWithPopup}  from '../../../../shared/js/pages/section-factory';

const { getBtpObjects } = uDataServiceCreate();

const schemesDgMapped = schemesDg.map(s => ({...s, list: s.list.map(l=>({text: l}))}))

/*const dgPopup = new PopupWithDynamicObj(
  configDgPopup,
  configDgPopup.popupSelector,
  {
    openedClass: 'dg__popup_opened',
    closeButtonSelector: '.dg__popup-close-button'
  }
);

dgPopup.setEventListeners({overlay: false, esc: false, bodyfix: false}); //инициализируем с отключением базовых настроек

Array.from(document.querySelectorAll('.dg__list-item')).forEach(item => {
  item.addEventListener('click', (evt) => {
    dgPopup.open(getItemByUniqueId(evt.target.closest('.dg__list-item').dataset.scheme, schemesDgMapped))
  });
});
*/
/* попап с картинками */
document.querySelectorAll('.popup-image-item').forEach((item) => {
  item.addEventListener("mousedown", (evt) => {
    evt.stopPropagation();
    console.log(evt.target);
    popupImage.open({
      link: evt.target.querySelector('img').src,
      name: evt.target.querySelector('img').alt,
    });
  });
});


/* объекты БТП */
const configCardBtp = {
  ...configCardOblast,
  cardTemplateSelector: '#btpobject-item-template',
  cardSelector: '.apps__card',
}

const {section: sectionList, popup: popupWithObject } = createSectionWithPopup({
  popupConfig: configPopupPTOObject,
  cardConfig: configCardBtp,
  sectionSelector: '.apps__dynamic-section',
  paginatorConfig: {
    moreButtonClass: 'apps__more-button',
    moreButtonHiddenClass: 'apps__more-button_hidden',
  },
  type: 'paginator'
})

async function initSections() {
  const btpObjects = await getBtpObjects();
  sectionList.setItems(btpObjects);
  sectionList.renderItems();

  // Ждем следующего цикла рендера, чтобы DOM обновился
  await new Promise(resolve => setTimeout(resolve, 0));

  // Отключаем старые ScrollTrigger (если были)
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  var panels1 = gsap.utils.toArray(".large-logo-img");

  panels1.pop(); // get rid of the last one (don't need it in the loop)
  panels1.forEach((panel, i) => {
    let tl = gsap.timeline({
      scrollTrigger:{
        trigger: panel,
        start: "center +=35%",
        pinSpacing: false,
        pin: false,
        scrub: 0.3,
      }
    });

    tl.fromTo(panel,
      1, {
      y: 0,
      yPercent: 0,
      rotate:0,

      opacity:1
    }, {

      rotateX:0,

      yPercent: 100,
      opacity:0.5
    }, 0)
    .to(panel, 0.1, {opacity:0})

  });
  ScrollTrigger.refresh();
}

initSections();



