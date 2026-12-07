import './tw.css';
import './lppto.css';

import { initialHeatEx } from '../js/utils/constants.js';
import { gsap } from "gsap/all";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

import { uDataServiceCreate } from '../js/services/uDataService.js';
import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj.js';
import { configCardOblast, configKinopoiskHeatExchanger, configPopupPTOObject } from '../js/utils/dyn-configs';
import {createSectionWithPopup}  from '../../../../shared/js/pages/section-factory';

const dataService = uDataServiceCreate();

//import { articlesMapperForPtoPage } from '../js/utils/utils.js'; // функция которая проверяет пересечение выбранных тегов и тегов карточек

const activatedSection = document.querySelector('.uplates__content');

const kps = new PopupWithDynamicObj(
  configKinopoiskHeatExchanger,
  configKinopoiskHeatExchanger.popupSelector,
  {
    openedClass: 'to-info-secret_active',
    handleOpen: () => {
      kps._modal.scrollIntoView({
        behavior: 'smooth'
      });
    },
    handleClose: () => {
      activatedSection.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }
);
kps.setEventListeners({overlay: false, esc: false, bodyfix: false});

let initialHeatExMapped = {};
Object.keys(initialHeatEx).map((i)=> {
  initialHeatExMapped[i] = {
    ...initialHeatEx[i],
    baseUrlText: `Перейти на страницу теплообменника ${initialHeatEx[i].name} -->`
  }
});

Array.from(document.querySelectorAll('.uplates__plast')).forEach(item => {
  item.addEventListener('click', (evt) => {
    kps.open(initialHeatExMapped[evt.target.closest('.uplates__plast').dataset.pto]);
  });
});

const {section: sectionList, popup: popupWithObject } = createSectionWithPopup({
  popupConfig: configPopupPTOObject,
  cardConfig: configCardOblast,
  sectionSelector: '.apps__dynamic-section',
  paginatorConfig: {
    moreButtonClass: 'apps__more-button',
    moreButtonHiddenClass: 'apps__more-button_hidden',
    callbackmore: ()=>{
      ScrollTrigger.refresh();
      console.log('МЫ ТУТ')
    }
  },
  type: 'paginator'
})


document.querySelector('.apps__more-button').addEventListener('click', async()=> {
  console.log('update');
  await new Promise(resolve => setTimeout(resolve, 0));
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  ScrollTrigger.refresh();
  ScrollTrigger.update();

})

async function initSections() {
  const ptoObjects = await dataService.getPtoObjects();
  sectionList.setItems(ptoObjects);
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