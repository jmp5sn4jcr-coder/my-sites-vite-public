import './tw.css';
import './index.css';
/*
import '../userfiles/katalog-blochnyh-teplovyh-punktov.pdf';
import '../userfiles/list-podbora-teploobmennikov-i-nasosov.pdf';
import '../userfiles/oprosnyy-list-dlya-btp-teplovogo-punkta.docx';
import '../userfiles/oprosnyy-list-dlya-podbora-teploobmennika-basseyn.doc';
import '../userfiles/oprosnyy-list-dlya-podbora-teploobmennika-moloko.doc';
import '../userfiles/oprosnyy-list-dlya-podbora-teploobmennika-pasterizaciya-ohlazhdenie.doc';
import '../userfiles/oprosnyy-list-dlya-podbora-teploobmennika-pivnoe-suslo.doc';
import '../userfiles/oprosnyy-list-dlya-podbora-teploobmennika.doc';
import '../userfiles/poyasnitelnaya-zapiska-k-proektu-teplovogo-punkta.pdf';
import '../userfiles/primer-podbora-teplovogo-punkta.pdf';
import '../userfiles/primer-principialnoy-skhemy-teplovogo-punkta.pdf';
import '../userfiles/primer-rasstanovki-blokov-teplovogo-punkta.pdf';
import '../userfiles/sp-510-teplovye-punkty-i-sistemy-vnutrennego-teplosnabzheniya.pdf';
import '../userfiles/specifikaciya-oborudovaniya-teplovogo-punkta.pdf';
import '../userfiles/utermo-catalog-to.pdf';
*/
import { gsap } from "gsap/all";

// админский патч
import { patchRegionXY } from '../js/utils/utermo-api';

import { configCardNews, configMiniCard, configPopupNews, configPopupPTOObject } from '../js/utils/dyn-configs';
import { uDataServiceCreate } from '../js/services/uDataService';
import ModalXY from '../js/components/ModalXY';
import {createSectionWithPopup}  from '../../../../shared/js/pages/section-factory';

const dataService = uDataServiceCreate();

let newsCards;
let objectsCards;
let regionsDb;


const  {section: sectionNewsList , popup: popupWithNewsItem} = createSectionWithPopup({
  popupConfig: configPopupNews,
  cardConfig: configCardNews,
  sectionSelector: '.news-cards',
  type: 'slider'
});

const  {section: sectionObjecsList , popup: popupWithObject} = createSectionWithPopup({
  popupConfig: configPopupPTOObject,
  cardConfig: configMiniCard,
  sectionSelector: '.section-mini-objects',
  type: 'base'
})

async function initNews() {
  newsCards = await dataService.getNews();
  objectsCards = await dataService.getObjects();
  let regions1 = await dataService.getRegions();

  regionsDb = regions1.reduce((result, a)=> ({...result, [a.regionNumber]: {id: a.id, isEnable: a.isEnable, name: a.regionName}}), {});
  console.log('Рельюс регионов', regionsDb);

  sectionNewsList.setItems(newsCards);
  sectionObjecsList.setItems(objectsCards);

  sectionNewsList.clear();
  sectionNewsList.renderInitialSlide();

  document.querySelector('.prev-button').addEventListener('click', () => {
    sectionNewsList.prevSlide();
  });

  document.querySelector('.next-button').addEventListener('click', () => {
    sectionNewsList.nextSlide();
  });

  const modalMap = new ModalXY({
    modalSelector: '.modal-map',
    modalOverlaySelector: '.modal-map-overlay',
    modalContainerSelector: '.modal-map-cont',
    callBackRender: (regonNumber) => {
      sectionObjecsList.renderItemsFilteredByKey('regionNumber', regonNumber);
      window.removeEventListener("mousemove", listenerCurs);
      //smoother.paused(true); почему то ошибка не знает что такое смуфер
    },
    callBackSectClear: ()=> {
      sectionObjecsList.clear();
      window.addEventListener("mousemove", listenerCurs);
      //smoother.paused(false);
    }
  });
  modalMap.setEventListeners();

  const mapEl = document.querySelector('.map-svg');

  Array.from(mapEl.querySelectorAll('path')).forEach((i)=> {
      if (Object.keys(regionsDb).includes(i.dataset.region)) {
        //i.classList.add('mapelactive')
      }
      i.addEventListener('click', (evt)=> {
        const rectMap = document.querySelector('.map-sectrect').getBoundingClientRect();
        //админский патч
        //patchRegionXY( (evt.pageX - window.scrollX - rectMap.left)/rectMap.width*100, (evt.pageY - window.scrollY - rectMap.top)/rectMap.height*100, evt.target.dataset.region);
        //console.log(` evt.pageY - ${evt.pageY} ; window.scrollY ${window.scrollY} ; rect.y ${rectMap.y}, rect.top ${rectMap.top}`)

        if (regionsDb[evt.target.dataset.region]?.isEnable) {

          //sectionObjecsList.clear();
          //sectionObjecsList.renderItemsFilteredByKey('regionNumber', evt.target.dataset.region)
          //const rectMap = document.querySelector('.map-sectrect').getBoundingClientRect();
          //console.log(rectMap);
          modalMap.open(evt.target.dataset.region, evt.pageX - window.scrollX - rectMap.left - 30, evt.pageY - window.scrollY - rectMap.top - 30);


        }
      })
  });

  Array.from(document.querySelectorAll('.map-flag')).forEach((i)=> {
    i.addEventListener('click', (evt)=> {
      console.log("evt.target.dataset.region", evt.target.dataset.region)
      const rectMap = document.querySelector('.map-sectrect').getBoundingClientRect();
      if (regionsDb[evt.target.dataset.region]?.isEnable) {
        modalMap.open(evt.target.dataset.region, evt.pageX - window.scrollX - rectMap.left - 30, evt.pageY - window.scrollY - rectMap.top - 30);
      }
    })
});


}

initNews();

const listenerCurs = (e)=> {
  updateCursor(e)
}

const cursorOuter = document.querySelector(".cursor");
//const cursorInner = document.querySelector(".cursor--small");

//cursorInner.classList.add('hidden');
cursorOuter.classList.add('hidden');

const regionTarget = document.querySelector(".cursor--region");
function updateCursor(evt) {
  const rectMap = document.querySelector('.map-sectrect').getBoundingClientRect();
	gsap.set([cursorOuter], {
		x:  evt.pageX - window.scrollX - rectMap.left - 24,
		y:  evt.pageY - window.scrollY - rectMap.top - 28,
	});
  regionTarget.textContent = Object.keys(regionsDb || {}).includes(evt.target.dataset.region) ? regionsDb[evt.target.dataset.region].name : '';
  // Object.keys(regionsDb) ВЫСКАКИВАЕТ ОШИБКА ТАК КАК У НАС РЕГИОНЫЕ НЕ УСПЕЛИ ПРОГРУЗИТЬСЯ!!!
}

const rectMap = document.querySelector('.map-sectrect');

rectMap.addEventListener("mouseenter", (evt)=> {
  //cursorInner.classList.remove('hidden');
  cursorOuter.classList.remove('hidden');
  window.addEventListener("mousemove", listenerCurs)
});

rectMap.addEventListener("mouseleave", (evt)=> {
  //cursorInner.classList.add('hidden');
  cursorOuter.classList.add('hidden');
  window.removeEventListener("mousemove", listenerCurs)
})
